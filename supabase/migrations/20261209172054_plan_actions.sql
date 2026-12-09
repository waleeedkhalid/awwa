-- Server-side write path for user actions on engine-owned tables (M10, M05, M09).
-- SECURITY DEFINER because clients have no write grants on these tables; every function
-- scopes to auth.uid(). No training or safety thresholds live here: plan creation,
-- recalculation and applying accepted adjustments belong to the (not yet built) engine.

create function public._uid() returns uuid
language plpgsql stable set search_path = ''
as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not authenticated' using errcode = '28000'; end if;
  return u;
end;
$$;
revoke execute on function public._uid() from public, anon;
grant execute on function public._uid() to authenticated;

-- draft -> active. Blocked while a live plan exists (replacing a goal then needs engine recalculation).
create function public.activate_goal(p_goal_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare uid uuid := public._uid();
begin
  perform 1 from public.goals where id = p_goal_id and user_id = uid and status = 'draft' for update;
  if not found then raise exception 'goal not found or not a draft' using errcode = 'P0002'; end if;

  if (select feasibility from public.goal_validations
       where goal_id = p_goal_id order by created_at desc limit 1) = 'unsafe' then
    raise exception 'goal blocked by safety validation' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.training_plans
              where user_id = uid and status in ('active', 'paused', 'suspended')) then
    raise exception 'a live plan exists; goal change requires plan recalculation' using errcode = 'P0001';
  end if;

  update public.goals set status = 'replaced' where user_id = uid and status = 'active';
  update public.goals set status = 'active' where id = p_goal_id;
end;
$$;

create function public.pause_plan(p_plan_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare uid uuid := public._uid();
begin
  update public.training_plans set status = 'paused', paused_at = now()
   where id = p_plan_id and user_id = uid and status = 'active';
  if not found then raise exception 'plan not found or not active' using errcode = 'P0002'; end if;
end;
$$;

-- Resume is refused while an unresolved safety hold exists (users can't override safety).
create function public.resume_plan(p_plan_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare uid uuid := public._uid();
begin
  if exists (select 1 from public.safety_events
              where user_id = uid and resolved_at is null and action in ('suspend', 'refer_medical')) then
    raise exception 'blocked by an open safety hold' using errcode = 'P0001';
  end if;
  update public.training_plans set status = 'active', paused_at = null
   where id = p_plan_id and user_id = uid and status = 'paused';
  if not found then raise exception 'plan not found or not paused' using errcode = 'P0002'; end if;
end;
$$;

-- Cancels the plan and its goal. Workout logs and history are preserved.
create function public.cancel_plan(p_plan_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare uid uuid := public._uid(); gid uuid;
begin
  update public.training_plans set status = 'cancelled'
   where id = p_plan_id and user_id = uid and status in ('active', 'paused', 'suspended')
   returning goal_id into gid;
  if not found then raise exception 'plan not found or already closed' using errcode = 'P0002'; end if;
  update public.goals set status = 'cancelled' where id = gid and user_id = uid and status = 'active';
end;
$$;

-- Move one workout to another date inside its own training week (the span of that week's workouts).
create function public.reschedule_workout(p_workout_id uuid, p_new_date date) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  uid uuid := public._uid();
  w public.planned_workouts%rowtype;
  lo date; hi date;
begin
  select pw.* into w from public.planned_workouts pw
    join public.training_plans tp on tp.id = pw.plan_id
   where pw.id = p_workout_id and pw.user_id = uid and tp.status = 'active'
     and pw.status in ('scheduled', 'rescheduled') and pw.revision_id = tp.current_revision_id
   for update of pw;
  if not found then raise exception 'workout not found or plan not active' using errcode = 'P0002'; end if;
  if w.scheduled_date < current_date or p_new_date < current_date then
    raise exception 'cannot reschedule into or out of the past' using errcode = 'P0001';
  end if;

  select min(scheduled_date), max(scheduled_date) into lo, hi from public.planned_workouts
   where plan_id = w.plan_id and revision_id = w.revision_id and week_no = w.week_no;
  if p_new_date < lo or p_new_date > hi then
    raise exception 'new date must stay within the same training week' using errcode = 'P0001';
  end if;

  update public.planned_workouts
     set scheduled_date = p_new_date, status = 'rescheduled',
         rescheduled_from = coalesce(rescheduled_from, w.scheduled_date)
   where id = p_workout_id;
end;
$$;

-- Records the user's decision. Applying accepted changes (new plan revision) is the engine's job.
create function public.respond_to_adjustment(p_adjustment_id uuid, p_decision public.adjustment_status)
returns void
language plpgsql security definer set search_path = ''
as $$
declare uid uuid := public._uid(); mandatory boolean;
begin
  if p_decision not in ('accepted', 'rejected', 'deferred') then
    raise exception 'decision must be accepted, rejected or deferred' using errcode = 'P0001';
  end if;
  select is_mandatory_safety into mandatory from public.plan_adjustments
   where id = p_adjustment_id and user_id = uid and status in ('pending', 'deferred') for update;
  if not found then raise exception 'adjustment not found or already decided' using errcode = 'P0002'; end if;
  if mandatory and p_decision <> 'accepted' then
    raise exception 'mandatory safety restrictions cannot be rejected or deferred' using errcode = 'P0001';
  end if;
  update public.plan_adjustments
     set status = p_decision, decided_at = case when p_decision = 'deferred' then null else now() end
   where id = p_adjustment_id;
end;
$$;

revoke execute on function public.activate_goal(uuid), public.pause_plan(uuid), public.resume_plan(uuid),
  public.cancel_plan(uuid), public.reschedule_workout(uuid, date),
  public.respond_to_adjustment(uuid, public.adjustment_status) from public, anon;
grant execute on function public.activate_goal(uuid), public.pause_plan(uuid), public.resume_plan(uuid),
  public.cancel_plan(uuid), public.reschedule_workout(uuid, date),
  public.respond_to_adjustment(uuid, public.adjustment_status) to authenticated;
