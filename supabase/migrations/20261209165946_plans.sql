-- 05 training plans, revisions, planned workouts (M04, M10). All engine-owned: clients read only.

create table public.training_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  goal_id uuid not null,
  status public.plan_status not null default 'active',
  start_date date not null,
  end_date date,
  current_revision_id uuid,
  paused_at timestamptz,
  suspended_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (goal_id, user_id) references public.goals (id, user_id),
  check (end_date is null or end_date >= start_date)
);
-- M10: max one live plan per user
create unique index training_plans_one_live_per_user on public.training_plans (user_id)
  where status in ('active', 'paused', 'suspended');
create index training_plans_user_id_idx on public.training_plans (user_id);
create index training_plans_goal_id_idx on public.training_plans (goal_id);
create trigger training_plans_set_updated_at before update on public.training_plans
  for each row execute function public.set_updated_at();

create table public.plan_revisions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id uuid not null,
  revision_no integer not null check (revision_no > 0),
  reason public.plan_revision_reason not null,
  engine_version text not null,
  rules_version text not null, -- M13 rule version tracking
  phases jsonb,
  created_at timestamptz not null default now(),
  unique (plan_id, revision_no),
  unique (id, plan_id),
  unique (id, user_id),
  foreign key (plan_id, user_id) references public.training_plans (id, user_id) on delete cascade
);
create index plan_revisions_user_id_idx on public.plan_revisions (user_id);

alter table public.training_plans
  add constraint training_plans_current_revision_fk
  foreign key (current_revision_id, id) references public.plan_revisions (id, plan_id);

create table public.planned_workouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id uuid not null,
  revision_id uuid not null,
  scheduled_date date not null,
  week_no integer not null check (week_no > 0),
  phase public.training_phase,
  workout_type public.workout_type not null,
  target_distance_m integer check (target_distance_m >= 0),
  target_duration_s integer check (target_duration_s >= 0),
  target_pace_min_s_per_km integer check (target_pace_min_s_per_km > 0),
  target_pace_max_s_per_km integer check (target_pace_max_s_per_km > 0),
  target_rpe_min smallint check (target_rpe_min between 1 and 10),
  target_rpe_max smallint check (target_rpe_max between 1 and 10),
  structure jsonb,
  explanation_key text, -- M08: localized text lives in app i18n
  status public.planned_workout_status not null default 'scheduled',
  rescheduled_from date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (revision_id, plan_id) references public.plan_revisions (id, plan_id) on delete cascade,
  foreign key (plan_id, user_id) references public.training_plans (id, user_id) on delete cascade,
  check (target_pace_min_s_per_km is null or target_pace_max_s_per_km is null
         or target_pace_min_s_per_km <= target_pace_max_s_per_km),
  check (target_rpe_min is null or target_rpe_max is null or target_rpe_min <= target_rpe_max)
);
create index planned_workouts_user_date_idx on public.planned_workouts (user_id, scheduled_date);
create index planned_workouts_revision_id_idx on public.planned_workouts (revision_id);
create index planned_workouts_plan_id_idx on public.planned_workouts (plan_id);
create trigger planned_workouts_set_updated_at before update on public.planned_workouts
  for each row execute function public.set_updated_at();

-- revisions are immutable once written
create function public.plan_revisions_immutable()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'plan_revisions rows are immutable';
end;
$$;
create trigger plan_revisions_no_update before update on public.plan_revisions
  for each row execute function public.plan_revisions_immutable();

alter table public.training_plans enable row level security;
alter table public.plan_revisions enable row level security;
alter table public.planned_workouts enable row level security;
revoke all on public.training_plans, public.plan_revisions, public.planned_workouts from anon, authenticated;
grant select on public.training_plans, public.plan_revisions, public.planned_workouts to authenticated;

create policy training_plans_select_own on public.training_plans for select to authenticated
  using ((select auth.uid()) = user_id);
create policy plan_revisions_select_own on public.plan_revisions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy planned_workouts_select_own on public.planned_workouts for select to authenticated
  using ((select auth.uid()) = user_id);
