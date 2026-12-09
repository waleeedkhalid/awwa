import type { Database } from '@awwa/shared';

import { supabase } from '@/lib/supabase';

type Fns = Database['public']['Functions'];
type AdjustmentDecision = Extract<Fns['respond_to_adjustment']['Args']['p_decision'], 'accepted' | 'rejected' | 'deferred'>;

/** Plan / goal lifecycle. Server enforces ownership and safety holds; errors carry the reason. */
export const api = {
  activateGoal: (goalId: string) => supabase.rpc('activate_goal', { p_goal_id: goalId }),
  pausePlan: (planId: string) => supabase.rpc('pause_plan', { p_plan_id: planId }),
  resumePlan: (planId: string) => supabase.rpc('resume_plan', { p_plan_id: planId }),
  cancelPlan: (planId: string) => supabase.rpc('cancel_plan', { p_plan_id: planId }),
  rescheduleWorkout: (workoutId: string, newDate: string) =>
    supabase.rpc('reschedule_workout', { p_workout_id: workoutId, p_new_date: newDate }),
  respondToAdjustment: (id: string, decision: AdjustmentDecision) =>
    supabase.rpc('respond_to_adjustment', { p_adjustment_id: id, p_decision: decision }),

  /** M01: deletes the auth user (all data cascades), then clears the local session. */
  async deleteAccount() {
    const { error } = await supabase.functions.invoke('delete-account', { method: 'POST' });
    if (error) return { error };
    await supabase.auth.signOut({ scope: 'local' });
    return { error: null };
  },
};
