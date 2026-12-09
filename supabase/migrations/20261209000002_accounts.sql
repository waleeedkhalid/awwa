-- 02 accounts (M01)

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  locale public.locale_code not null default 'en',
  birth_year smallint check (birth_year between 1900 and 2100), -- required at onboarding; no min-age rule (TBD-39)
  gender text,
  weight_kg numeric(5,2) check (weight_kg > 0),
  height_cm numeric(5,1) check (height_cm > 0),
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, locale, birth_year, gender, weight_kg, height_cm, onboarding_completed_at)
  on public.profiles to authenticated;
create policy profiles_select_own on public.profiles for select to authenticated
  using ((select auth.uid()) = id);
create policy profiles_update_own on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- profile row is created with the auth user; clients never insert
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- append-only consent ledger: revoke = new row semantics handled by server; clients can only add
create table public.user_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  consent_type public.consent_type not null,
  document_version text not null,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
create index user_consents_user_id_idx on public.user_consents (user_id);

alter table public.user_consents enable row level security;
revoke all on public.user_consents from anon, authenticated;
grant select, insert on public.user_consents to authenticated;
create policy user_consents_select_own on public.user_consents for select to authenticated
  using ((select auth.uid()) = user_id);
create policy user_consents_insert_own on public.user_consents for insert to authenticated
  with check ((select auth.uid()) = user_id and revoked_at is null);
