-- 04 goals and goal validation (M02, M03, M10)

create table public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  goal_type public.goal_type not null,
  goal_mode public.goal_mode not null default 'completion',
  target_time_s integer check (target_time_s > 0),
  race_date date,
  status public.goal_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  check (goal_mode <> 'time' or target_time_s is not null)
);
create unique index goals_one_active_per_user on public.goals (user_id) where status = 'active';
create index goals_user_id_idx on public.goals (user_id);
create trigger goals_set_updated_at before update on public.goals
  for each row execute function public.set_updated_at();

create table public.goal_validations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  goal_id uuid not null,
  feasibility public.feasibility_status not null,
  reasons jsonb,
  alternatives jsonb,
  recommended_weeks integer check (recommended_weeks > 0),
  engine_version text not null,
  created_at timestamptz not null default now(),
  foreign key (goal_id, user_id) references public.goals (id, user_id) on delete cascade
);
create index goal_validations_goal_id_idx on public.goal_validations (goal_id, created_at desc);
create index goal_validations_user_id_idx on public.goal_validations (user_id);

alter table public.goals enable row level security;
alter table public.goal_validations enable row level security;
revoke all on public.goals, public.goal_validations from anon, authenticated;

-- clients draft and edit goals; activation (draft -> active) is server-side
grant select, insert, update on public.goals to authenticated;
create policy goals_select_own on public.goals for select to authenticated
  using ((select auth.uid()) = user_id);
create policy goals_insert_own_draft on public.goals for insert to authenticated
  with check ((select auth.uid()) = user_id and status = 'draft');
create policy goals_update_own_draft on public.goals for update to authenticated
  using ((select auth.uid()) = user_id and status = 'draft')
  with check ((select auth.uid()) = user_id and status = 'draft');

grant select on public.goal_validations to authenticated;
create policy goal_validations_select_own on public.goal_validations for select to authenticated
  using ((select auth.uid()) = user_id);
