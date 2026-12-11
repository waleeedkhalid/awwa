import { expect, test } from 'bun:test';

import type { Planned } from './current-plan';
import { summarize } from './dashboard-summary';

const w = (id: string, scheduled_date: string, workout_type = 'easy_run') => ({ id, scheduled_date, workout_type }) as Planned;
const base = { start: '2026-12-06', end: '2026-12-12', today: '2026-12-09' };
const planned = [w('a', '2026-12-07'), w('b', '2026-12-08'), w('r', '2026-12-08', 'rest_day'), w('c', '2026-12-09'), w('d', '2026-12-11')];

test('counts progress, completion and missed over runs only (rest days ignored)', () => {
  const s = summarize({
    ...base,
    planned,
    linked: [{ planned_workout_id: 'a', completion_status: 'completed' }, { planned_workout_id: 'b', completion_status: 'partial' }],
    weekLogs: [],
  });
  expect(s.progress).toEqual({ done: 1, total: 4 });
  expect(s.completion).toEqual({ done: 1, due: 3 }); // a, b, c are due by today
  expect(s.completionPct).toBe(33);
  expect(s.progressPct).toBe(25);
  expect(s.missed).toBe(0); // a, b logged; c is today, not yet past
  expect(s.today.map((x) => x.id)).toEqual(['c']);
});

test('a past workout with no log is missed; no plan gives nulls', () => {
  expect(summarize({ ...base, planned, linked: [], weekLogs: [] }).missed).toBe(2);
  const empty = summarize({ ...base, planned: [], linked: [], weekLogs: [] });
  expect(empty.progress).toBeNull();
  expect(empty.completionPct).toBeNull();
});

test('weekly distance skips missed logs and null distances', () => {
  const s = summarize({
    ...base,
    planned: [],
    linked: [],
    weekLogs: [
      { distance_m: 5000, completion_status: 'completed' },
      { distance_m: null, completion_status: 'missed' },
      { distance_m: 2000, completion_status: 'partial' },
    ],
  });
  expect(s.weekDistanceM).toBe(7000);
});
