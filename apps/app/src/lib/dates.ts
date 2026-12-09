const pad = (n: number) => String(n).padStart(2, '0');

/** Local calendar date as YYYY-MM-DD. */
export const toDateStr = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => toDateStr(new Date());
const fromStr = (s: string) => new Date(`${s}T00:00:00`);

export function addDays(s: string, n: number) {
  const d = fromStr(s);
  d.setDate(d.getDate() + n);
  return toDateStr(d);
}

/** Training week used on the dashboard: Sunday to Saturday. */
export function weekRange(today = todayStr()) {
  const start = addDays(today, -fromStr(today).getDay());
  return { start, end: addDays(start, 6) };
}

export const daysUntil = (s: string, today = todayStr()) =>
  Math.round((fromStr(s).getTime() - fromStr(today).getTime()) / 86_400_000);

export const formatDay = (s: string, locale: string) =>
  fromStr(s).toLocaleDateString(`${locale}-u-nu-latn`, { weekday: 'short', month: 'short', day: 'numeric' });

/** Seconds per km -> m:ss */
export function formatPace(sPerKm: number | null) {
  if (!sPerKm || !Number.isFinite(sPerKm)) return '–';
  const t = Math.round(sPerKm);
  return `${Math.floor(t / 60)}:${pad(t % 60)}`;
}

export function formatDuration(s: number | null) {
  if (!s) return '–';
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}

export const formatKm = (m: number | null) => (m == null ? '–' : (m / 1000).toFixed(m % 1000 === 0 ? 0 : 1));

export const formatWeekday = (s: string, locale: string) =>
  fromStr(s).toLocaleDateString(`${locale}-u-nu-latn`, { weekday: 'short' });
