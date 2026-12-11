import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '@/components/back-button';
import { Card } from '@/components/card';
import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, TopNavInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { addDays, formatDay, formatDuration, formatKm, todayStr } from '@/lib/dates';
import { api } from '@/lib/api';
import { posthog } from '@/lib/posthog';
import { fetchPlan, type PlanView } from '@/lib/plan';
import type { StringKey } from '@/lib/i18n';
import { useSession } from '@/lib/session';

export default function PlanScreen() {
  const { t, locale } = useSession();
  const [view, setView] = useState<PlanView | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [error, setError] = useState<StringKey | null>(null);
  const [ok, setOk] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(
    () =>
      fetchPlan()
        .then((v) => {
          setView(v);
          setLoaded(true);
          return v;
        })
        .catch(() => {
          setLoaded(true);
          return null;
        }),
    [],
  );
  useFocusEffect(
    useCallback(() => {
      load().then((v) => v && posthog?.capture('plan_viewed', { status: v.plan?.status ?? 'none', weeks: v.weeks.length }));
    }, [load]),
  );

  async function run(call: PromiseLike<{ error: unknown }>) {
    const { error: e } = await call;
    setError(e ? 'err_blocked' : null);
    setOk(!e);
    setOpen(null);
    load();
  }

  function confirmCancel() {
    if (!view?.plan) return;
    const id = view.plan.id;
    if (Platform.OS === 'web') {
      if (window.confirm(t('cancel_confirm'))) run(api.cancelPlan(id));
      return;
    }
    Alert.alert(t('cancel_plan'), t('cancel_confirm'), [
      { text: t('cancel'), style: 'cancel' },
      { text: t('cancel_plan'), style: 'destructive', onPress: () => run(api.cancelPlan(id)) },
    ]);
  }

  const plan = view?.plan;
  const today = todayStr();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.back}><BackButton /></View>
          {loaded && !plan && <ThemedText type="small">{t('no_plan')}</ThemedText>}

          {plan && (
            <>
              <ThemedText type="subtitle">{t(`plan_status_${plan.status}` as StringKey)}</ThemedText>
              <View style={styles.wrap}>
                {plan.status === 'active' && <Chip label={t('pause_plan')} onPress={() => run(api.pausePlan(plan.id))} />}
                {plan.status === 'paused' && <Chip label={t('resume_plan')} onPress={() => run(api.resumePlan(plan.id))} />}
                <Chip label={t('cancel_plan')} onPress={confirmCancel} />
              </View>
              {ok && !error && <ThemedText type="smallBold" accessibilityRole="alert">{t('saved_generic')}</ThemedText>}
              {error && <ThemedText type="small" themeColor="danger" accessibilityRole="alert">{t(error)}</ThemedText>}

              {view.weeks.map((w) => (
                <Card key={w.weekNo} title={t('week_n', { n: w.weekNo })}>
                  {w.workouts.map((x) => {
                    const movable = plan.status === 'active' && x.scheduled_date >= today && x.workout_type !== 'rest_day';
                    return (
                      <View key={x.id} style={[styles.gap, x.scheduled_date < today && styles.past]}>
                        <ThemedView type={x.scheduled_date === today ? 'accent' : 'backgroundElement'} style={styles.rowBox}>
                        <Pressable disabled={!movable} accessibilityRole="button" accessibilityState={{ expanded: open === x.id }} onPress={() => setOpen(open === x.id ? null : x.id)} style={styles.line}>
                          <ThemedText type="small" themeColor={x.scheduled_date === today ? 'accentText' : 'textSecondary'} style={styles.date}>{formatDay(x.scheduled_date, locale)}</ThemedText>
                          <View style={styles.flex}>
                            <ThemedText type="smallBold" themeColor={x.scheduled_date === today ? 'accentText' : 'text'}>
                              {t(`wt_${x.workout_type}` as StringKey)}
                            </ThemedText>
                            {x.target_duration_s ? (
                              <ThemedText type="small" themeColor={x.scheduled_date === today ? 'accentText' : 'textSecondary'}>{formatDuration(x.target_duration_s)}</ThemedText>
                            ) : null}
                          </View>
                          {x.target_distance_m ? (
                            <View style={styles.dist}>
                              <ThemedText style={styles.num} themeColor={x.scheduled_date === today ? 'accentText' : 'text'}>{formatKm(x.target_distance_m)}</ThemedText>
                              <ThemedText type="small" themeColor={x.scheduled_date === today ? 'accentText' : 'textSecondary'}>{t('unit_km')}</ThemedText>
                            </View>
                          ) : null}
                        </Pressable>
                        </ThemedView>
                        {open === x.id && (
                          <View style={styles.wrap}>
                            <ThemedText type="small">{t('move_to')}</ThemedText>
                            {Array.from({ length: Math.round((new Date(w.end).getTime() - new Date(w.start).getTime()) / 86_400_000) + 1 }, (_, i) => addDays(w.start, i))
                              .filter((d) => d >= today && d !== x.scheduled_date)
                              .map((d) => (
                                <Chip key={d} label={formatDay(d, locale)} onPress={() => run(api.rescheduleWorkout(x.id, d))} />
                              ))}
                          </View>
                        )}
                      </View>
                    );
                  })}
                </Card>
              ))}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  back: { alignItems: 'flex-start' },
  container: { flex: 1, alignItems: 'center' },
  safe: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: { padding: Spacing.four, paddingTop: Spacing.four + TopNavInset, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.five },
  wrap: { flexDirection: 'row', gap: Spacing.two, flexWrap: 'wrap', alignItems: 'center' },
  gap: { gap: Spacing.two },
  line: { flexDirection: 'row', gap: Spacing.three, alignItems: 'center' },
  dist: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.one },
  num: { fontSize: 28, lineHeight: 32, fontWeight: 700 },
  rowBox: { padding: Spacing.three, borderRadius: Spacing.three },
  date: { width: 96 },
  past: { opacity: 0.55 },
  flex: { flex: 1 },
});
