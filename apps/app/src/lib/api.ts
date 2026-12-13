import type { Database } from '@awwa/shared';

import { posthog } from '@/lib/posthog';
import { supabase } from '@/lib/supabase';

type Fns = Database['public']['Functions'];
type Tables = Database['public']['Tables'];
type AdjustmentDecision = Extract<Fns['respond_to_adjustment']['Args']['p_decision'], 'accepted' | 'rejected' | 'deferred'>;

/** Run an RPC and report the outcome to PostHog (event names are the funnel steps). */
async function tracked<T extends { error: { code?: string } | null }>(
  event: string,
  props: Record<string, string | number | boolean | null>,
  call: PromiseLike<T>,
): Promise<T> {
  const res = await call;
  if (res.error) posthog?.capture(`${event}_failed`, { ...props, error_code: res.error.code ?? null });
  else posthog?.capture(event, props);
  return res;
}

/** Plan / goal lifecycle. Server enforces ownership and safety holds; errors carry the reason. */
export const api = {
  activateGoal: (goalId: string) =>
    tracked('goal_activated', {}, supabase.rpc('activate_goal', { p_goal_id: goalId })),
  pausePlan: (planId: string) => tracked('plan_paused', {}, supabase.rpc('pause_plan', { p_plan_id: planId })),
  resumePlan: (planId: string) => tracked('plan_resumed', {}, supabase.rpc('resume_plan', { p_plan_id: planId })),
  cancelPlan: (planId: string) => tracked('plan_cancelled', {}, supabase.rpc('cancel_plan', { p_plan_id: planId })),
  rescheduleWorkout: (workoutId: string, newDate: string) =>
    tracked('workout_rescheduled', {}, supabase.rpc('reschedule_workout', { p_workout_id: workoutId, p_new_date: newDate })),
  respondToAdjustment: (id: string, decision: AdjustmentDecision) =>
    tracked(
      'adjustment_responded',
      { decision },
      supabase.rpc('respond_to_adjustment', { p_adjustment_id: id, p_decision: decision }),
    ),

  /** Idempotent on `log.id`: a retry that hits the unique key counts as success. */
  async logWorkout(log: Tables['workout_logs']['Insert']) {
    const { error } = await supabase.from('workout_logs').insert(log);
    if (error && error.code !== '23505') {
      posthog?.capture('workout_log_failed', { error_code: error.code ?? null });
      return { error };
    }
    posthog?.capture('workout_logged', {
      completion_status: log.completion_status ?? null,
      has_rpe: (log.rpe ?? null) !== null,
      linked_to_plan: (log.planned_workout_id ?? null) !== null,
    });
    return { error: null };
  },

  async completeOnboarding(payload: Fns['complete_onboarding']['Args']['p'], props: Record<string, string | number | boolean | null>) {
    const { error } = await supabase.rpc('complete_onboarding', { p: payload });
    if (error) {
      posthog?.capture('onboarding_failed', { error_code: error.code ?? null });
      posthog?.logger.error('onboarding save failed', { error_code: error.code ?? null });
    } else {
      posthog?.capture('onboarding_completed', props);
      posthog?.logger.info('onboarding saved', { goal_type: props.goal_type, goal_mode: props.goal_mode });
    }
    return { error };
  },

  saveBody: (uid: string, weightKg: number | null, heightCm: number | null) =>
    tracked('profile_updated', {}, supabase.from('profiles').update({ weight_kg: weightKg, height_cm: heightCm }).eq('id', uid)),

  saveAvailability: (uid: string, days: number[], longDay: number | null) =>
    tracked(
      'availability_changed',
      { days_count: days.length },
      supabase.from('training_availability').upsert({ user_id: uid, available_days: days, preferred_long_run_day: longDay }),
    ),

  markNotificationRead: (id: string) => supabase.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', id),

  /** M01: deletes the auth user (all data cascades), then clears the local session. */
  async deleteAccount() {
    const { error } = await supabase.functions.invoke('delete-account', { method: 'POST' });
    if (error) return { error };
    posthog?.capture('account_deleted');
    await supabase.auth.signOut({ scope: 'local' });
    return { error: null };
  },
};
