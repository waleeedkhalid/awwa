-- Atomic onboarding submit (M02). SECURITY INVOKER: every write still goes through RLS as the caller.
-- Stores answers only. Safety screening outcome, classification and goal validation stay server-engine owned.

alter table public.runner_profiles add column running_experience_months integer
  check (running_experience_months >= 0);

create function public.complete_onboarding(p jsonb)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v text := coalesce(p->>'consent_version', '1.0');
  days smallint[];
  g jsonb := p->'goal';
  perf jsonb := p->'performance';
begin
  if uid is null then raise exception 'not authenticated'; end if;
  if exists (select 1 from public.profiles where id = uid and onboarding_completed_at is not null) then
    return; -- idempotent
  end if;
  if coalesce((p->>'consent')::boolean, false) is not true then raise exception 'consent required'; end if;
  if p->>'birth_year' is null then raise exception 'birth_year required'; end if;
  if g is null then raise exception 'goal required'; end if;
  if p->'screening' is null then raise exception 'screening required'; end if;

  days := array(select jsonb_array_elements_text(p->'available_days')::smallint);
  if coalesce(cardinality(days), 0) = 0 then raise exception 'availability required'; end if;

  insert into public.user_consents (user_id, consent_type, document_version)
  select uid, t, v from unnest(enum_range(null::public.consent_type)) as t;

  insert into public.runner_profiles (user_id, running_experience_months, weekly_distance_m,
                                      longest_recent_run_m, injuries_limitations)
  values (uid, (p->>'running_experience_months')::int, (p->>'weekly_distance_m')::int,
          (p->>'longest_recent_run_m')::int, nullif(p->>'injuries_limitations', ''))
  on conflict (user_id) do update set
    running_experience_months = excluded.running_experience_months,
    weekly_distance_m = excluded.weekly_distance_m,
    longest_recent_run_m = excluded.longest_recent_run_m,
    injuries_limitations = excluded.injuries_limitations;

  insert into public.training_availability (user_id, available_days, preferred_long_run_day)
  values (uid, days, (p->>'preferred_long_run_day')::smallint)
  on conflict (user_id) do update set
    available_days = excluded.available_days,
    preferred_long_run_day = excluded.preferred_long_run_day;

  if perf is not null then
    insert into public.performance_results (user_id, distance_m, duration_s, result_date, effort)
    values (uid, (perf->>'distance_m')::int, (perf->>'duration_s')::int,
            (perf->>'result_date')::date, nullif(perf->>'effort', ''));
  end if;

  insert into public.safety_screenings (user_id, context, answers)
  values (uid, 'onboarding', p->'screening');

  insert into public.goals (user_id, goal_type, goal_mode, target_time_s, race_date)
  values (uid, (g->>'goal_type')::public.goal_type, (g->>'goal_mode')::public.goal_mode,
          (g->>'target_time_s')::int, (g->>'race_date')::date);

  update public.profiles set
    locale = coalesce((p->>'locale')::public.locale_code, locale),
    birth_year = (p->>'birth_year')::smallint,
    gender = nullif(p->>'gender', ''),
    weight_kg = (p->>'weight_kg')::numeric,
    height_cm = (p->>'height_cm')::numeric,
    onboarding_completed_at = now()
  where id = uid;
end;
$$;

revoke execute on function public.complete_onboarding(jsonb) from public, anon;
grant execute on function public.complete_onboarding(jsonb) to authenticated;
