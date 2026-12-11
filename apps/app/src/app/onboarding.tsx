import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View, type ScrollViewInstance, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { parseDate, parseDuration, parseNumber, type StringKey } from '@/lib/i18n';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

const GOALS = ['start_running', 'general_fitness', 'race_5k', 'race_10k', 'half_marathon', 'marathon'] as const;
type Goal = (typeof GOALS)[number];
const RACE_GOALS: Goal[] = ['race_5k', 'race_10k', 'half_marathon', 'marathon'];
const DAY_ORDER = [7, 1, 2, 3, 4, 5, 6]; // ISO weekday, week starts Sunday
const QUESTIONS = ['injuries', 'limitations', 'medical', 'symptoms', 'illness', 'fatigue'] as const;
const STEPS = 6;
type ConsentType = 'terms_of_use' | 'privacy_policy' | 'health_data';
const CONSENTS: [ConsentType, StringKey][] = [
  ['terms_of_use', 'consent_terms'],
  ['privacy_policy', 'consent_privacy'],
  ['health_data', 'consent_health'],
];

type Form = {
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
const DRAFT_SKIP = ['answers', 'injuries'] as const;

const initial: Form = {
  consents: [], birthYear: '', gender: '', weight: '', height: '', newRunner: false, months: '',
  weeklyKm: '', longestKm: '', injuries: '', resKm: '', resTime: '', resDate: '', goal: null,
  targetTime: '', raceDate: '', days: [], longDay: null, answers: {},
};

export default function Onboarding() {
  const { t, locale, setLocale, refreshProfile, session } = useSession();
  const draftKey = `onboarding_draft:${session?.user.id}`;
  const [restored, setRestored] = useState(false);
  const theme = useTheme();
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(initial);
  const [error, setError] = useState<StringKey | null>(null);
  const [errorField, setErrorField] = useState<keyof Form | null>(null);
  const [busy, setBusy] = useState(false);
  const scroll = useRef<ScrollViewInstance>(null);
  useEffect(() => {
    posthog?.capture('onboarding_started');
  }, []);
  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false }); // new step starts at the top
  }, [step]);
  useEffect(() => {
    AsyncStorage.getItem(draftKey)
      .then((raw) => {
        if (!raw) return;
        const d = JSON.parse(raw) as { step: number; f: Partial<Form> };
        setF((p) => ({ ...p, ...d.f }));
        setStep(Math.min(Math.max(d.step, 0), STEPS - 1));
        if (d.f.consents?.length === CONSENTS.length) posthog?.optIn();
      })
      .catch(() => AsyncStorage.removeItem(draftKey)) // corrupt draft: start clean
      .finally(() => setRestored(true));
  }, [draftKey]);
  useEffect(() => {
    if (!restored) return; // don't overwrite a saved draft with the empty form
    const kept = Object.fromEntries(Object.entries(f).filter(([k]) => !(DRAFT_SKIP as readonly string[]).includes(k)));
    AsyncStorage.setItem(draftKey, JSON.stringify({ step, f: kept })).catch(() => {});
  }, [f, step, restored, draftKey]);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    if (k === errorField) setErrorField(null); // editing the flagged field clears its mark
  };

  const isRace = !!f.goal && RACE_GOALS.includes(f.goal);
  const bad = (n: number | null) => Number.isNaN(n);

  type Problem = { key: StringKey; field?: keyof Form };
  function validate(s: number): Problem | null {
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

  async function next() {
    const problem = validate(step);
    setError(problem?.key ?? null);
    setErrorField(problem?.field ?? null);
    if (problem) return;
    if (step < STEPS - 1) {
      posthog?.capture('onboarding_step_completed', { step: step + 1, total_steps: STEPS });
      return setStep(step + 1);
    }
    await submit();
  }

  async function submit() {
    setBusy(true);
    const km = (v: string) => {
      const n = parseNumber(v);
      return n === null ? null : Math.round(n * 1000);
    };
    const num = (v: string) => parseNumber(v);
    const targetTime = isRace ? parseDuration(f.targetTime) : null;
    const hasResult = f.resKm.trim() !== '';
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
      performance: hasResult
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
    const { error: e } = await supabase.rpc('complete_onboarding', { p: payload });
    setBusy(false);
    if (e) {
      posthog?.capture('onboarding_failed', { error_code: e.code ?? null });
      posthog?.logger.error('onboarding save failed', { error_code: e.code ?? null });
      return setError('err_save');
    }
    posthog?.capture('onboarding_completed', {
      goal_type: f.goal,
      goal_mode: payload.goal.goal_mode,
      is_new_runner: f.newRunner,
      has_recent_result: hasResult,
      available_days_count: f.days.length,
      locale,
    });
    posthog?.logger.info('onboarding saved', { goal_type: f.goal, goal_mode: payload.goal.goal_mode });
    AsyncStorage.removeItem(draftKey).catch(() => {});
    await refreshProfile(); // route guard moves the user into the app
  }

  const field = (label: StringKey, key: keyof Form, props?: TextInputProps) => (
    <View style={styles.field}>
      <ThemedText type="small">{t(label)}</ThemedText>
      <TextInput
        style={[styles.input, { fontFamily: 'Cairo_500Medium', color: theme.text, borderColor: errorField === key ? theme.danger : theme.backgroundSelected, textAlign: 'auto' }]}
        accessibilityLabel={t(label)}
        aria-invalid={errorField === key}
        value={f[key] as string}
        onChangeText={(v) => set(key, v as never)}
        placeholderTextColor={theme.textSecondary}
        {...props}
      />
      {errorField === key && error && <ThemedText type="small" themeColor="danger">{t(error)}</ThemedText>}
    </View>
  );

  const chip = (label: string, selected: boolean, onPress: () => void, key?: string | number) => (
    <Chip key={key ?? label} label={label} selected={selected} onPress={onPress} />
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView ref={scroll} contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <View style={styles.top}>
            <ThemedText type="small" themeColor="textSecondary">{t('step_of', { n: step + 1, total: STEPS })}</ThemedText>
            <Pressable style={styles.link} onPress={() => AsyncStorage.removeItem(draftKey).finally(() => supabase.auth.signOut())} accessibilityRole="button">
              <ThemedText type="small" themeColor="textSecondary">{t('sign_out')}</ThemedText>
            </Pressable>
          </View>
          <View style={styles.bar}>
            {Array.from({ length: STEPS }, (_, i) => (
              <ThemedView key={i} type={i <= step ? 'accent' : 'backgroundElement'} style={styles.seg} />
            ))}
          </View>

          {step === 0 && (
            <>
              <ThemedText type="subtitle">{t('welcome')}</ThemedText>
              <ThemedText type="small">{t('language')}</ThemedText>
              <View style={styles.row}>
                {chip('English', locale === 'en', () => setLocale('en'))}
                {chip('العربية', locale === 'ar', () => setLocale('ar'))}
              </View>
              {CONSENTS.map(([type, key]) => {
                const on = f.consents.includes(type);
                return (
                  <Pressable
                    key={type}
                    style={[styles.row, styles.link]}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: on }}
                    onPress={() => {
                      const next = on ? f.consents.filter((c) => c !== type) : [...f.consents, type];
                      set('consents', next);
                      if (next.length === CONSENTS.length) posthog?.optIn();
                      else posthog?.optOut();
                    }}>
                    <ThemedText>{on ? '☑' : '☐'}</ThemedText>
                    <ThemedText type="small" style={styles.flex}>{t(key)}</ThemedText>
                  </Pressable>
                );
              })}
              <ThemedText type="small" themeColor="textSecondary">{t('not_medical')}</ThemedText>
            </>
          )}

          {step === 1 && (
            <>
              <ThemedText type="subtitle">{t('about')}</ThemedText>
              {field('birth_year', 'birthYear', { keyboardType: 'number-pad', maxLength: 4 })}
              <ThemedText type="small">{t('gender')}</ThemedText>
              <View style={styles.row}>
                {chip(t('male'), f.gender === 'male', () => set('gender', f.gender === 'male' ? '' : 'male'))}
                {chip(t('female'), f.gender === 'female', () => set('gender', f.gender === 'female' ? '' : 'female'))}
              </View>
              {field('weight', 'weight', { keyboardType: 'decimal-pad' })}
              {field('height', 'height', { keyboardType: 'decimal-pad' })}
            </>
          )}

          {step === 2 && (
            <>
              <ThemedText type="subtitle">{t('background')}</ThemedText>
              {chip(t('new_runner'), f.newRunner, () => set('newRunner', !f.newRunner))}
              {!f.newRunner && (
                <>
                  {field('months', 'months', { keyboardType: 'number-pad' })}
                  {field('weekly_km', 'weeklyKm', { keyboardType: 'decimal-pad' })}
                  {field('longest_km', 'longestKm', { keyboardType: 'decimal-pad' })}
                </>
              )}
              {field('injuries', 'injuries', { multiline: true })}
              <ThemedText type="smallBold">{t('recent_result')}</ThemedText>
              {field('result_km', 'resKm', { keyboardType: 'decimal-pad' })}
              {field('result_time', 'resTime', { placeholder: '25:30' })}
              {field('result_date', 'resDate', { placeholder: '2026-11-20' })}
            </>
          )}

          {step === 3 && (
            <>
              <ThemedText type="subtitle">{t('goal')}</ThemedText>
              <View style={styles.wrap}>
                {GOALS.map((g) => chip(t(g), f.goal === g, () => set('goal', g)))}
              </View>
              {isRace && (
                <>
                  {field('target_time', 'targetTime', { placeholder: '50:00' })}
                  {field('race_date', 'raceDate', { placeholder: '2027-02-20' })}
                </>
              )}
            </>
          )}

          {step === 4 && (
            <>
              <ThemedText type="subtitle">{t('availability')}</ThemedText>
              <ThemedText type="small">{t('pick_days')}</ThemedText>
              <View style={styles.wrap}>
                {DAY_ORDER.map((d) =>
                  chip(t(`day_${d}` as StringKey), f.days.includes(d), () => {
                    const days = f.days.includes(d) ? f.days.filter((x) => x !== d) : [...f.days, d];
                    setF((p) => ({ ...p, days, longDay: days.includes(p.longDay ?? -1) ? p.longDay : null }));
                  }),
                )}
              </View>
              {f.days.length > 0 && (
                <>
                  <ThemedText type="small">{t('long_day')}</ThemedText>
                  <View style={styles.wrap}>
                    {DAY_ORDER.filter((d) => f.days.includes(d)).map((d) =>
                      chip(t(`day_${d}` as StringKey), f.longDay === d, () => set('longDay', f.longDay === d ? null : d)),
                    )}
                  </View>
                </>
              )}
            </>
          )}

          {step === 5 && (
            <>
              <ThemedText type="subtitle">{t('health')}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">{t('disclaimer')}</ThemedText>
              {QUESTIONS.map((q) => (
                <View key={q} style={styles.field}>
                  <ThemedText type="small">{t(`q_${q}` as StringKey)}</ThemedText>
                  <View style={styles.row}>
                    {chip(t('yes'), f.answers[q] === true, () => set('answers', { ...f.answers, [q]: true }))}
                    {chip(t('no'), f.answers[q] === false, () => set('answers', { ...f.answers, [q]: false }))}
                  </View>
                </View>
              ))}
            </>
          )}

          {error && <ThemedText type="small" themeColor="danger" accessibilityRole="alert">{t(error)}</ThemedText>}
          {error === 'err_save' && chip(t('retry'), false, next)}

          <View style={styles.row}>
            {step > 0 && chip(t('back'), false, () => { setError(null); setErrorField(null); setStep(step - 1); })}
            <Pressable style={[styles.primary, { backgroundColor: theme.accent, opacity: busy ? 0.5 : 1 }]} onPress={next} disabled={busy} accessibilityRole="button">
              <ThemedText themeColor="accentText">
                {busy ? '…' : step === STEPS - 1 ? t('finish') : t('next')}
              </ThemedText>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safe: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  form: { padding: Spacing.four, gap: Spacing.three },
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  bar: { flexDirection: 'row', gap: Spacing.one },
  seg: { flex: 1, height: 6, borderRadius: 3 },
  field: { gap: Spacing.one },
  input: { borderWidth: 1, borderRadius: 8, padding: Spacing.three, fontSize: 16 },
  row: { flexDirection: 'row', gap: Spacing.two, alignItems: 'center', flexWrap: 'wrap' },
  wrap: { flexDirection: 'row', gap: Spacing.two, flexWrap: 'wrap' },
  flex: { flex: 1 },
  link: { minHeight: 44, justifyContent: 'center' },
  primary: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: Spacing.three, borderRadius: Spacing.three },
});
