-- 08 covering indexes for the composite (id, user_id) / (id, plan_id) foreign keys
-- Found by the Supabase performance advisor (unindexed_foreign_keys).

create index goal_validations_goal_user_idx on public.goal_validations (goal_id, user_id);
create index training_plans_goal_user_idx on public.training_plans (goal_id, user_id);
create index training_plans_current_revision_idx on public.training_plans (current_revision_id, id);
create index plan_revisions_plan_user_idx on public.plan_revisions (plan_id, user_id);
create index planned_workouts_plan_user_idx on public.planned_workouts (plan_id, user_id);
create index planned_workouts_revision_plan_idx on public.planned_workouts (revision_id, plan_id);
create index workout_logs_planned_workout_user_idx on public.workout_logs (planned_workout_id, user_id);
create index weekly_reviews_plan_user_idx on public.weekly_reviews (plan_id, user_id);
create index plan_adjustments_plan_user_idx on public.plan_adjustments (plan_id, user_id);
create index plan_adjustments_review_user_idx on public.plan_adjustments (weekly_review_id, user_id);
create index plan_adjustments_resulting_revision_idx on public.plan_adjustments (resulting_revision_id, plan_id);
