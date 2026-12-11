import { expect, test } from 'bun:test';

import { CONSENTS, initial, toPayload, validate, type Form } from './onboarding-form';

const f = (o: Partial<Form>): Form => ({ ...initial, ...o });

test('consents must all be given before step 0 passes', () => {
  expect(validate(initial, 0)?.key).toBe('err_consent');
  expect(validate(f({ consents: CONSENTS.map(([c]) => c) }), 0)).toBeNull();
});

test('errors name the offending field', () => {
  expect(validate(f({ birthYear: '1800' }), 1)).toEqual({ key: 'err_year', field: 'birthYear' });
  expect(validate(f({ birthYear: '1990', weight: 'x', height: '170' }), 1)).toEqual({ key: 'err_number', field: 'weight' });
});

test('race goal rejects a bad time (empty means completion goal); background skipped for new runners', () => {
  expect(validate(f({ goal: 'race_5k', targetTime: 'x' }), 3)?.field).toBe('targetTime');
  expect(validate(f({ goal: 'general_fitness' }), 3)).toBeNull();
  expect(validate(f({ newRunner: true, resKm: '' }), 2)).toBeNull();
});

test('payload converts km to metres, zeroes new-runner background, drops race fields for non-race goals', () => {
  const p = toPayload(f({ birthYear: '1990', weight: '70', height: '175', newRunner: true, weeklyKm: '30', goal: 'general_fitness', days: [1, 3], longDay: 3 }), 'en');
  expect(p.weekly_distance_m).toBe(0);
  expect(p.performance).toBeNull();
  expect(p.goal).toEqual({ goal_type: 'general_fitness', goal_mode: 'completion', target_time_s: null, race_date: null });
  const q = toPayload(f({ birthYear: '1990', weight: '70', height: '175', weeklyKm: '30.5', months: '12', longestKm: '10' }), 'ar');
  expect(q.weekly_distance_m).toBe(30500);
  expect(q.birth_year).toBe(1990);
});
