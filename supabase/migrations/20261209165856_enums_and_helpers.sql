-- 01 enums and helpers
-- Additive-only: new enum values may be appended later; never rename or drop.

create type public.locale_code as enum ('ar', 'en');
create type public.consent_type as enum ('privacy_policy', 'terms_of_use', 'health_data');
create type public.screening_context as enum ('onboarding', 'resumption', 'goal_change');
create type public.screening_outcome as enum (
  'eligible', 'requires_modification', 'not_eligible', 'medical_evaluation_required'
);
create type public.confidence_level as enum ('low', 'medium', 'high');
create type public.classification_status as enum ('assessed', 'provisional', 'not_assessed');
create type public.goal_type as enum (
  'start_running', 'general_fitness', 'race_5k', 'race_10k', 'half_marathon', 'marathon'
);
create type public.goal_mode as enum ('completion', 'time');
create type public.goal_status as enum ('draft', 'active', 'achieved', 'replaced', 'cancelled');
create type public.feasibility_status as enum (
  'achievable', 'challenging', 'unrealistic', 'unsafe', 'insufficient_data'
);
create type public.plan_status as enum ('active', 'paused', 'suspended', 'completed', 'cancelled');
create type public.plan_revision_reason as enum (
  'initial', 'availability_change', 'goal_change', 'weekly_adaptation',
  'safety_intervention', 'resumption', 'reschedule'
);
create type public.training_phase as enum (
  'base', 'build', 'specific_preparation', 'peak', 'taper', 'recovery'
);
-- WT-01 .. WT-12
create type public.workout_type as enum (
  'easy_run', 'long_run', 'recovery_run', 'tempo_run', 'interval_training', 'threshold_run',
  'fartlek', 'hill_repeats', 'strides', 'run_walk', 'progression_run', 'rest_day'
);
create type public.planned_workout_status as enum ('scheduled', 'rescheduled', 'cancelled');
create type public.completion_status as enum ('completed', 'partial', 'missed');
-- AL-01 .. AL-06
create type public.adjustment_scope as enum (
  'individual_workout', 'weekly_schedule', 'multi_week', 'training_phase', 'full_plan', 'running_goal'
);
create type public.adjustment_status as enum (
  'pending', 'accepted', 'rejected', 'modified', 'deferred', 'expired', 'superseded'
);
create type public.safety_source as enum ('screening', 'workout_log', 'weekly_review', 'user_report');
create type public.safety_category as enum (
  'normal_soreness', 'mild_discomfort', 'persistent_pain', 'serious_warning', 'load_restriction'
);
create type public.safety_action as enum ('monitor', 'restrict', 'suspend', 'refer_medical');
create type public.notification_type as enum (
  'safety_alert', 'plan_changed', 'workout_upcoming', 'workout_missed', 'weekly_review_due'
);

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
