import type { Database } from '@awwa/shared';

import { posthog } from '@/lib/posthog';
import { supabase } from '@/lib/supabase';

type Fns = Database['public']['Functions'];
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

  /** M01: deletes the auth user (all data cascades), then clears the local session. */
  async deleteAccount() {
    const { error } = await supabase.functions.invoke('delete-account', { method: 'POST' });
    if (error) return { error };
    posthog?.capture('account_deleted');
    await supabase.auth.signOut({ scope: 'local' });
    return { error: null };
  },
};
