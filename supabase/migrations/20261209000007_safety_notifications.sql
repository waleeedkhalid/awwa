-- 07 safety events and notifications (M09, M11)

create table public.safety_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  source public.safety_source not null,
  category public.safety_category not null,
  action public.safety_action not null,
  workout_log_id uuid references public.workout_logs (id) on delete set null,
  safety_screening_id uuid references public.safety_screenings (id) on delete set null,
  referral_key text, -- localized medical-referral guidance key
  rules_version text not null,
  resolved_at timestamptz,
  resolution text, -- e.g. validated_resumption
  created_at timestamptz not null default now()
);
create index safety_events_user_id_idx on public.safety_events (user_id, created_at desc);
create index safety_events_open_idx on public.safety_events (user_id) where resolved_at is null;
create index safety_events_workout_log_idx on public.safety_events (workout_log_id);
create index safety_events_screening_idx on public.safety_events (safety_screening_id);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  type public.notification_type not null,
  payload jsonb not null default '{}', -- i18n key + params, no free text
  related_id uuid,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index notifications_user_id_idx on public.notifications (user_id, created_at desc);
create index notifications_unread_idx on public.notifications (user_id) where read_at is null;

alter table public.safety_events enable row level security;
alter table public.notifications enable row level security;
revoke all on public.safety_events, public.notifications from anon, authenticated;

grant select on public.safety_events to authenticated;
create policy safety_events_select_own on public.safety_events for select to authenticated
  using ((select auth.uid()) = user_id);

grant select on public.notifications to authenticated;
grant update (read_at) on public.notifications to authenticated;
create policy notifications_select_own on public.notifications for select to authenticated
  using ((select auth.uid()) = user_id);
create policy notifications_update_own on public.notifications for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
