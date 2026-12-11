import { currentPlan, type Plan, type Planned } from '@/lib/current-plan';

export type Week = { weekNo: number; workouts: Planned[]; start: string; end: string };
export type PlanView = { plan: Plan | null; weeks: Week[] };

/** The user's live plan with its current revision's workouts grouped by training week. */
export async function fetchPlan(): Promise<PlanView> {
  const { plan, workouts } = await currentPlan();
  const byWeek = new Map<number, Planned[]>();
  for (const w of workouts) byWeek.set(w.week_no, [...(byWeek.get(w.week_no) ?? []), w]);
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
