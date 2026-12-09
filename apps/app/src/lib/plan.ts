import type { Database } from '@awwa/shared';

import { supabase } from '@/lib/supabase';

type T = Database['public']['Tables'];
export type Planned = T['planned_workouts']['Row'];
export type PlanRow = Pick<T['training_plans']['Row'], 'id' | 'status' | 'current_revision_id'>;
export type Week = { weekNo: number; workouts: Planned[]; start: string; end: string };
export type PlanView = { plan: PlanRow | null; weeks: Week[] };

/** The user's live plan with its current revision's workouts grouped by training week. */
export async function fetchPlan(): Promise<PlanView> {
  const planRes = await supabase
    .from('training_plans')
    .select('id, status, current_revision_id')
    .in('status', ['active', 'paused', 'suspended'])
    .maybeSingle();
  if (planRes.error) throw planRes.error;
  const plan = planRes.data;
  if (!plan?.current_revision_id) return { plan, weeks: [] };

  const rows = await supabase
    .from('planned_workouts')
    .select('*')
    .eq('plan_id', plan.id)
    .eq('revision_id', plan.current_revision_id)
    .neq('status', 'cancelled')
    .order('scheduled_date');
  if (rows.error) throw rows.error;

  const byWeek = new Map<number, Planned[]>();
  for (const w of rows.data) byWeek.set(w.week_no, [...(byWeek.get(w.week_no) ?? []), w]);
  const weeks = [...byWeek.entries()]
    .sort(([a], [b]) => a - b)
    .map(([weekNo, workouts]) => ({
      weekNo,
      workouts,
      start: workouts[0].scheduled_date,
      end: workouts[workouts.length - 1].scheduled_date,
    }));
  return { plan, weeks };
}
