-- 06 workout logs, weekly reviews, plan adjustments (M05, M06, M07)

create table public.workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  planned_workout_id uuid,
  workout_date date not null,
  completion_status public.completion_status not null,
  distance_m integer check (distance_m > 0),
  duration_s integer check (duration_s > 0),
  rpe smallint check (rpe between 1 and 10), -- null = not provided; never fabricated
  pain_reported boolean not null default false,
  pain_details text,
  created_at timestamptz not null default now(),
  -- CAL-02: minutes per km, expressed in seconds per km
  avg_pace_s_per_km numeric generated always as (
    case when distance_m > 0 and duration_s > 0 then duration_s / (distance_m / 1000.0) end
  ) stored,
  -- CAL-03: duration (min) x session RPE
  session_load numeric generated always as (
    case when duration_s > 0 and rpe is not null then (duration_s / 60.0) * rpe end
  ) stored,
  check (completion_status = 'missed' or (distance_m is not null and duration_s is not null)),
  foreign key (planned_workout_id, user_id) references public.planned_workouts (id, user_id)
    on delete set null (planned_workout_id)
);
create index workout_logs_user_date_idx on public.workout_logs (user_id, workout_date desc);
create index workout_logs_planned_workout_idx on public.workout_logs (planned_workout_id);

create table public.weekly_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id uuid not null,
  week_start date not null,
  planned_count integer not null check (planned_count >= 0),
  completed_count integer not null check (completed_count >= 0),
  completion_rate numeric check (completion_rate between 0 and 1),
  planned_distance_m integer check (planned_distance_m >= 0),
  actual_distance_m integer check (actual_distance_m >= 0),
  weekly_load numeric check (weekly_load >= 0), -- CAL-04: sum of session loads
  difficulty_summary jsonb,
  outcome text,
  engine_version text not null,
  created_at timestamptz not null default now(),
  unique (plan_id, week_start),
  unique (id, user_id),
  foreign key (plan_id, user_id) references public.training_plans (id, user_id) on delete cascade
);
create index weekly_reviews_user_id_idx on public.weekly_reviews (user_id, week_start desc);

create table public.plan_adjustments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id uuid not null,
  weekly_review_id uuid,
  scope public.adjustment_scope not null,
  status public.adjustment_status not null default 'pending',
  is_mandatory_safety boolean not null default false,
  proposed_changes jsonb not null,
  explanation_key text,
  decided_at timestamptz,
  resulting_revision_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (plan_id, user_id) references public.training_plans (id, user_id) on delete cascade,
  foreign key (weekly_review_id, user_id) references public.weekly_reviews (id, user_id)
    on delete set null (weekly_review_id),
  foreign key (resulting_revision_id, plan_id) references public.plan_revisions (id, plan_id),
  -- TE-14.5: mandatory safety restrictions can't be rejected or deferred
  check (not is_mandatory_safety or status not in ('rejected', 'deferred'))
);
create index plan_adjustments_user_id_idx on public.plan_adjustments (user_id, status);
create index plan_adjustments_plan_id_idx on public.plan_adjustments (plan_id);
create index plan_adjustments_review_idx on public.plan_adjustments (weekly_review_id);
create trigger plan_adjustments_set_updated_at before update on public.plan_adjustments
  for each row execute function public.set_updated_at();

alter table public.workout_logs enable row level security;
alter table public.weekly_reviews enable row level security;
alter table public.plan_adjustments enable row level security;
revoke all on public.workout_logs, public.weekly_reviews, public.plan_adjustments from anon, authenticated;

-- logs are client inputs; edit/delete deferred until TBD-25 is decided
grant select, insert on public.workout_logs to authenticated;
create policy workout_logs_select_own on public.workout_logs for select to authenticated
  using ((select auth.uid()) = user_id);
create policy workout_logs_insert_own on public.workout_logs for insert to authenticated
  with check ((select auth.uid()) = user_id);

grant select on public.weekly_reviews, public.plan_adjustments to authenticated;
create policy weekly_reviews_select_own on public.weekly_reviews for select to authenticated
  using ((select auth.uid()) = user_id);
create policy plan_adjustments_select_own on public.plan_adjustments for select to authenticated
  using ((select auth.uid()) = user_id);
