-- 03 onboarding inputs, screening, classification (M02, M09)

-- client-owned inputs ------------------------------------------------------

create table public.runner_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  running_experience text, -- categories pending (TBD-03)
  weekly_distance_m integer check (weekly_distance_m >= 0),
  longest_recent_run_m integer check (longest_recent_run_m >= 0),
  injuries_limitations text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger runner_profiles_set_updated_at before update on public.runner_profiles
  for each row execute function public.set_updated_at();

create table public.training_availability (
  user_id uuid primary key references auth.users (id) on delete cascade,
  available_days smallint[] not null default '{}'
    check (available_days <@ array[1,2,3,4,5,6,7]::smallint[]), -- ISO weekday
  preferred_long_run_day smallint check (preferred_long_run_day between 1 and 7),
  max_session_minutes integer check (max_session_minutes > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (preferred_long_run_day is null or preferred_long_run_day = any (available_days))
);
create trigger training_availability_set_updated_at before update on public.training_availability
  for each row execute function public.set_updated_at();

create table public.performance_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  distance_m integer not null check (distance_m > 0),
  duration_s integer not null check (duration_s > 0),
  result_date date not null,
  effort text,
  validation_status text not null default 'unvalidated', -- server-set
  created_at timestamptz not null default now()
);
create index performance_results_user_id_idx on public.performance_results (user_id, result_date desc);

create table public.safety_screenings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  context public.screening_context not null,
  answers jsonb not null,
  outcome public.screening_outcome, -- server-set; null until evaluated
  rules_version text,
  created_at timestamptz not null default now(),
  evaluated_at timestamptz
);
create index safety_screenings_user_id_idx on public.safety_screenings (user_id, created_at desc);

alter table public.runner_profiles enable row level security;
alter table public.training_availability enable row level security;
alter table public.performance_results enable row level security;
alter table public.safety_screenings enable row level security;
revoke all on public.runner_profiles, public.training_availability,
  public.performance_results, public.safety_screenings from anon, authenticated;

grant select, insert, update on public.runner_profiles, public.training_availability to authenticated;
create policy runner_profiles_select_own on public.runner_profiles for select to authenticated
  using ((select auth.uid()) = user_id);
create policy runner_profiles_insert_own on public.runner_profiles for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy runner_profiles_update_own on public.runner_profiles for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy training_availability_select_own on public.training_availability for select to authenticated
  using ((select auth.uid()) = user_id);
create policy training_availability_insert_own on public.training_availability for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy training_availability_update_own on public.training_availability for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert on public.performance_results, public.safety_screenings to authenticated;
create policy performance_results_select_own on public.performance_results for select to authenticated
  using ((select auth.uid()) = user_id);
create policy performance_results_insert_own on public.performance_results for insert to authenticated
  with check ((select auth.uid()) = user_id and validation_status = 'unvalidated');

create policy safety_screenings_select_own on public.safety_screenings for select to authenticated
  using ((select auth.uid()) = user_id);
create policy safety_screenings_insert_own on public.safety_screenings for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and outcome is null and rules_version is null and evaluated_at is null
  );

-- engine-owned output (read-only for clients) ---------------------------------

create table public.runner_classifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  status public.classification_status not null,
  performance_level smallint check (performance_level between 1 and 5),
  training_capacity smallint check (training_capacity between 1 and 5),
  overall_level smallint check (overall_level between 1 and 5), -- CAL-01: floor((PL+TC)/2)
  performance_confidence public.confidence_level,
  capacity_confidence public.confidence_level,
  inputs_snapshot jsonb,
  reason text,
  engine_version text not null,
  created_at timestamptz not null default now(),
  check (overall_level is null or (performance_level is not null and training_capacity is not null
         and overall_level = (performance_level + training_capacity) / 2)) -- int division floors
);
create index runner_classifications_user_id_idx on public.runner_classifications (user_id, created_at desc);

alter table public.runner_classifications enable row level security;
revoke all on public.runner_classifications from anon, authenticated;
grant select on public.runner_classifications to authenticated;
create policy runner_classifications_select_own on public.runner_classifications for select to authenticated
  using ((select auth.uid()) = user_id);
