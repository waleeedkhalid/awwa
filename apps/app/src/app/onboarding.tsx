import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View, type ScrollViewInstance, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { StringKey } from '@/lib/i18n';
import { CONSENTS, DAY_ORDER, DRAFT_SKIP, GOALS, QUESTIONS, STEPS, hasResult, initial, isRaceGoal, toPayload, validate, type Form } from '@/lib/onboarding-form';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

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

  const isRace = isRaceGoal(f);

  async function next() {
    const problem = validate(f, step);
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
    const payload = toPayload(f, locale);
    const hasRes = hasResult(f);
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
      has_recent_result: hasRes,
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
