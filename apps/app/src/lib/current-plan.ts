import type { Database } from '@awwa/shared';

import { supabase } from '@/lib/supabase';

type T = Database['public']['Tables'];
export type Plan = Pick<T['training_plans']['Row'], 'id' | 'status' | 'start_date' | 'end_date' | 'current_revision_id'>;
export type Planned = T['planned_workouts']['Row'];

const LIVE = ['active', 'paused', 'suspended'] as const;

/**
 * The single rule for "the user's plan": the one live plan, and its current revision's
 * workouts (cancelled ones excluded), ordered by date. Pass `['active']` for active only.
 * Throws on a query error.
 */
export async function currentPlan(statuses: readonly Plan['status'][] = LIVE): Promise<{ plan: Plan | null; workouts: Planned[] }> {
  const p = await supabase
    .from('training_plans')
    .select('id, status, start_date, end_date, current_revision_id')
    .in('status', [...statuses])
    .maybeSingle();
  if (p.error) throw p.error;
  const plan = p.data;
  if (!plan?.current_revision_id) return { plan, workouts: [] };

  const w = await supabase
    .from('planned_workouts')
    .select('*')
    .eq('plan_id', plan.id)
    .eq('revision_id', plan.current_revision_id)
    .neq('status', 'cancelled')
    .order('scheduled_date');
  if (w.error) throw w.error;
  return { plan, workouts: w.data };
}
