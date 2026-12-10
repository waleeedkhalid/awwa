-- A log cannot be dated in the future (one day of slack covers time zones). Logs feed load and completion
-- numbers and cannot be edited or deleted (TBD-25), so a bad date would stay. current_date is not
-- immutable, so this is a trigger rather than a CHECK.
create function public.guard_workout_log_date() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if new.workout_date > current_date + 1 then
    raise exception 'workout date cannot be in the future' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
create trigger workout_logs_guard_date before insert on public.workout_logs
  for each row execute function public.guard_workout_log_date();
