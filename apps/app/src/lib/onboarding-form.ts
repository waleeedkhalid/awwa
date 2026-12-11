import { parseDate, parseDuration, parseNumber, type StringKey } from '@/lib/i18n';

export const GOALS = ['start_running', 'general_fitness', 'race_5k', 'race_10k', 'half_marathon', 'marathon'] as const;
export type Goal = (typeof GOALS)[number];
export const RACE_GOALS: Goal[] = ['race_5k', 'race_10k', 'half_marathon', 'marathon'];
export const DAY_ORDER = [7, 1, 2, 3, 4, 5, 6]; // ISO weekday, week starts Sunday
export const QUESTIONS = ['injuries', 'limitations', 'medical', 'symptoms', 'illness', 'fatigue'] as const;
export const STEPS = 6;
export type ConsentType = 'terms_of_use' | 'privacy_policy' | 'health_data';
export const CONSENTS: [ConsentType, StringKey][] = [
  ['terms_of_use', 'consent_terms'],
  ['privacy_policy', 'consent_privacy'],
  ['health_data', 'consent_health'],
];

export type Form = {
  consents: ConsentType[];
  birthYear: string;
  gender: '' | 'male' | 'female';
  weight: string;
  height: string;
  newRunner: boolean;
  months: string;
  weeklyKm: string;
  longestKm: string;
  injuries: string;
  resKm: string;
  resTime: string;
  resDate: string;
  goal: Goal | null;
  targetTime: string;
  raceDate: string;
  days: number[];
  longDay: number | null;
  answers: Partial<Record<(typeof QUESTIONS)[number], boolean>>;
};

// Health answers and injury notes are never written to device storage.
export const DRAFT_SKIP = ['answers', 'injuries'] as const;

export const initial: Form = {
  consents: [], birthYear: '', gender: '', weight: '', height: '', newRunner: false, months: '',
  weeklyKm: '', longestKm: '', injuries: '', resKm: '', resTime: '', resDate: '', goal: null,
  targetTime: '', raceDate: '', days: [], longDay: null, answers: {},
};


export const isRaceGoal = (f: Form) => !!f.goal && RACE_GOALS.includes(f.goal);
export const hasResult = (f: Form) => f.resKm.trim() !== '';

export type Problem = { key: StringKey; field?: keyof Form };
export function validate(f: Form, s: number): Problem | null {
const isRace = isRaceGoal(f);
const bad = (n: number | null) => Number.isNaN(n);
  if (s === 0 && f.consents.length < CONSENTS.length) return { key: 'err_consent' };
  if (s === 1) {
    const y = Number(f.birthYear.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
    if (!Number.isInteger(y) || y < 1900 || y > new Date().getFullYear()) return { key: 'err_year', field: 'birthYear' };
    if (bad(parseNumber(f.weight))) return { key: 'err_number', field: 'weight' };
    if (bad(parseNumber(f.height))) return { key: 'err_number', field: 'height' };
  }
  if (s === 2) {
    const nums = [['months', f.months], ['weeklyKm', f.weeklyKm], ['longestKm', f.longestKm]] as const;
    const badNum = f.newRunner ? undefined : nums.find(([, v]) => bad(parseNumber(v)));
    if (badNum) return { key: 'err_number', field: badNum[0] };
    if (bad(parseNumber(f.resKm)) || parseNumber(f.resKm) === 0) return { key: 'err_number', field: 'resKm' };
    const res = [f.resKm, f.resTime, f.resDate].filter((v) => v.trim() !== '').length;
    if (res !== 0 && res !== 3) {
      return { key: 'err_result', field: f.resKm.trim() === '' ? 'resKm' : f.resTime.trim() === '' ? 'resTime' : 'resDate' };
    }
    if (bad(parseDuration(f.resTime))) return { key: 'err_time', field: 'resTime' };
    if (bad(parseDate(f.resDate) as number | null)) return { key: 'err_date', field: 'resDate' };
  }
  if (s === 3) {
    if (!f.goal) return { key: 'err_goal' };
    if (isRace && bad(parseDuration(f.targetTime))) return { key: 'err_time', field: 'targetTime' };
    if (isRace && bad(parseDate(f.raceDate) as number | null)) return { key: 'err_date', field: 'raceDate' };
  }
  if (s === 4 && f.days.length === 0) return { key: 'err_days' };
  if (s === 5 && QUESTIONS.some((q) => f.answers[q] === undefined)) return { key: 'err_answers' };
  return null;
}

/** Maps a validated form to the complete_onboarding RPC payload. */
export function toPayload(f: Form, locale: string) {
  const isRace = isRaceGoal(f);
  const km = (v: string) => {
    const n = parseNumber(v);
    return n === null ? null : Math.round(n * 1000);
  };
  const num = (v: string) => parseNumber(v);
  const targetTime = isRace ? parseDuration(f.targetTime) : null;
  const payload = {
    locale,
    consents: f.consents,
    consent_version: '1.0',
    birth_year: Number(f.birthYear.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))),
    gender: f.gender,
    weight_kg: num(f.weight),
    height_cm: num(f.height),
    running_experience_months: f.newRunner ? 0 : num(f.months),
    weekly_distance_m: f.newRunner ? 0 : km(f.weeklyKm),
    longest_recent_run_m: f.newRunner ? 0 : km(f.longestKm),
    injuries_limitations: f.injuries.trim(),
    performance: hasResult(f)
      ? { distance_m: km(f.resKm), duration_s: parseDuration(f.resTime), result_date: parseDate(f.resDate) }
      : null,
    goal: {
      goal_type: f.goal,
      goal_mode: targetTime ? 'time' : 'completion',
      target_time_s: targetTime,
      race_date: isRace ? parseDate(f.raceDate) : null,
    },
    available_days: f.days,
    preferred_long_run_day: f.longDay,
    screening: f.answers,
  };
  return payload;
}
