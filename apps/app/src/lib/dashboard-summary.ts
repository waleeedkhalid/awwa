import type { Planned } from './current-plan';

export type Linked = { planned_workout_id: string | null; completion_status: string };
export type WeekLog = { distance_m: number | null; completion_status: string };

const pct = (done: number, total: number) => (total ? Math.round((100 * done) / total) : null);

/** Pure dashboard maths: no I/O, so it is tested directly. `linked` = logs tied to a planned workout. */
export function summarize(i: { planned: Planned[]; linked: Linked[]; weekLogs: WeekLog[]; today: string; start: string; end: string }) {
  const runs = i.planned.filter((w) => w.workout_type !== 'rest_day');
  const doneIds = new Set(i.linked.filter((l) => l.completion_status === 'completed').map((l) => l.planned_workout_id));
  const loggedIds = new Set(i.linked.map((l) => l.planned_workout_id));
  const due = runs.filter((w) => w.scheduled_date <= i.today);
  const progress = runs.length ? { done: runs.filter((w) => doneIds.has(w.id)).length, total: runs.length } : null;
  const completion = due.length ? { done: due.filter((w) => doneIds.has(w.id)).length, due: due.length } : null;
  return {
    today: i.planned.filter((w) => w.scheduled_date === i.today),
    week: i.planned.filter((w) => w.scheduled_date >= i.start && w.scheduled_date <= i.end),
    progress,
    progressPct: progress ? pct(progress.done, progress.total) : null,
    completion,
    completionPct: completion ? pct(completion.done, completion.due) : null,
    weekDistanceM: i.weekLogs.filter((l) => l.completion_status !== 'missed').reduce((sum, l) => sum + (l.distance_m ?? 0), 0),
    missed: runs.filter((w) => w.scheduled_date < i.today && !loggedIds.has(w.id)).length,
  };
}
