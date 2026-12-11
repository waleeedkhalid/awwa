import { useRouter } from 'expo-router';
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, Metric } from '@/components/card';
import { WeekDots } from '@/components/week-dots';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, TopNavInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { addDays, daysUntil, formatDay, formatDuration, formatKm, formatPace, formatWeekday, todayStr, weekRange } from '@/lib/dates';
import { useDashboard, type Planned, type WorkoutLog } from '@/lib/dashboard';
import type { StringKey } from '@/lib/i18n';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

export default function Dashboard() {
  const { t, locale } = useSession();
  const router = useRouter();
  const { data, failed, refreshing, refresh } = useDashboard();

  const wt = (w: Planned) => t(`wt_${w.workout_type}` as StringKey);
  const logLine = (l: WorkoutLog) =>
    l.completion_status === 'missed'
      ? t('status_missed')
      : `${formatKm(l.distance_m)} ${t('unit_km')} · ${formatDuration(l.duration_s)} · ${formatPace(l.avg_pace_s_per_km)}${t('per_km')}`;

  async function markRead(id: string) {
    await supabase.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', id);
    refresh();
  }

  const goal = data?.goal;
  const lvl = data?.classification;
  const race = goal?.race_date ? daysUntil(goal.race_date) : null;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
          {failed && <ThemedText type="small" accessibilityRole="alert">{t('load_failed')}</ThemedText>}

          {!!data?.alerts.length && (
            <Card title={t('safety_alerts')} tone="danger">
              <ThemedText type="small">{t('safety_alert_text')}</ThemedText>
            </Card>
          )}

          {!!data?.notifications.length && (
            <Card title={t('notifications')}>
              {data.notifications.map((n) => (
                <Pressable key={n.id} onPress={() => markRead(n.id)} style={[styles.line, styles.tap]} accessibilityRole="button">
                  <ThemedText type="small" style={styles.flex}>{t(`notif_${n.type}` as StringKey)}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">{t('mark_read')}</ThemedText>
                </Pressable>
              ))}
            </Card>
          )}

          {!!data?.missed && (
            <Card tone="warning">
              <ThemedText type="small">{t('missed_workouts', { n: data.missed })}</ThemedText>
            </Card>
          )}

          <Card title={t('today')} tone="accent" style={styles.hero}>
            {!data ? (
              <ThemedText type="small">…</ThemedText>
            ) : !data.plan ? (
              <ThemedText type="small">{t('no_plan')}</ThemedText>
            ) : data.plan.status !== 'active' ? (
              <ThemedText type="small">{t(`plan_status_${data.plan.status}` as StringKey)}</ThemedText>
            ) : data.today.length === 0 ? (
              <ThemedText type="subtitle">{t('no_workout_today')}</ThemedText>
            ) : (
              data.today.map((w) => (
                <View key={w.id} style={styles.heroBody}>
                  <ThemedText type="smallBold" themeColor="accentText">{wt(w)}</ThemedText>
                  {w.target_distance_m ? (
                    <View style={styles.bigRow}>
                      <ThemedText style={styles.big} themeColor="accentText">{formatKm(w.target_distance_m)}</ThemedText>
                      <ThemedText type="subtitle" themeColor="accentText">{t('unit_km')}</ThemedText>
                    </View>
                  ) : null}
                  {w.target_duration_s ? <ThemedText themeColor="accentText">{formatDuration(w.target_duration_s)}</ThemedText> : null}
                  <Pressable style={styles.tap} accessibilityRole="button" onPress={() => router.push('/log')}>
                    <ThemedText type="smallBold" themeColor="accentText">{t('log_workout')} ›</ThemedText>
                  </Pressable>
                </View>
              ))
            )}
          </Card>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.three }}>
            <Metric label={t('weekly_distance')} value={formatKm(data?.weekDistanceM ?? 0)} unit={t('unit_km')} />
            {(() => {
              const c = data?.completion ? Math.round((100 * data.completion.done) / data.completion.due) : undefined;
              return <Metric label={t('completion_rate')} value={c === undefined ? '–' : String(c)} unit={c === undefined ? undefined : '%'} progress={c} />;
            })()}
            {(() => {
              const p = data?.progress ? Math.round((100 * data.progress.done) / data.progress.total) : undefined;
              return <Metric label={t('plan_progress')} value={p === undefined ? '–' : String(p)} unit={p === undefined ? undefined : '%'} progress={p} />;
            })()}
          </View>

          <Card title={t('weekly_distance')}>
            <WeekDots
              days={Array.from({ length: 7 }, (_, i) => {
                const d = addDays(weekRange().start, i);
                const m = (data?.history ?? [])
                  .filter((l) => l.workout_date === d && l.completion_status !== 'missed')
                  .reduce((a, l) => a + (l.distance_m ?? 0), 0);
                return { label: formatWeekday(d, locale), km: m / 1000, today: d === todayStr() };
              })}
            />
          </Card>

          {!!data?.week.length && (
            <View style={styles.weekRow}>
              {Array.from({ length: 7 }, (_, i) => addDays(weekRange().start, i)).map((d) => {
                const ws = data.week.filter((w) => w.scheduled_date === d && w.workout_type !== 'rest_day');
                const isToday = d === todayStr();
                const log = data.history.find((l) => l.workout_date === d);
                const mark = log ? (log.completion_status === 'missed' ? '–' : '✓') : ws.length ? '•' : '';
                return (
                  <ThemedView key={d} type={isToday ? 'accent' : 'backgroundElement'} style={styles.day}>
                    <ThemedText type="smallBold" themeColor={isToday ? 'accentText' : 'textSecondary'}>
                      {formatWeekday(d, locale)}
                    </ThemedText>
                    <ThemedText type="small" themeColor={isToday ? 'accentText' : 'text'}>
                      {ws.length ? ws.map(wt).join(' + ') : '–'}
                    </ThemedText>
                    <ThemedText type="smallBold" themeColor={isToday ? 'accentText' : 'textSecondary'}>{mark}</ThemedText>
                  </ThemedView>
                );
              })}
            </View>
          )}

          <Card title={t('current_goal')}>
            <View style={styles.goalRow}>
              <View style={styles.flex}>
                <ThemedText type="subtitle">{goal ? t(goal.goal_type as StringKey) : t('no_goal')}</ThemedText>
                {goal && !data?.plan && <ThemedText type="small" themeColor="textSecondary">{t('goal_pending')}</ThemedText>}
                {goal?.target_time_s ? <ThemedText type="small">{formatDuration(goal.target_time_s)}</ThemedText> : null}
                <ThemedText type="small" themeColor="textSecondary">
                  {t('level')}: {lvl?.overall_level ? t(`lvl_${lvl.overall_level}` as StringKey) : t('not_assessed')}
                  {lvl?.status === 'provisional' ? ` (${t('provisional')})` : ''}
                </ThemedText>
              </View>
              {race !== null && (
                <View style={styles.countdown}>
                  <ThemedText style={styles.big}>{race >= 0 ? race : '–'}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {race >= 0 ? t('race_countdown') : t('race_passed')}
                  </ThemedText>
                </View>
              )}
            </View>
          </Card>

          <Card title={t('history')}>
            {data && data.history.length === 0 && <ThemedText type="small">{t('no_history')}</ThemedText>}
            {data?.history.map((l) => (
              <View key={l.id} style={styles.line}>
                <ThemedText type="small" themeColor="textSecondary">{formatDay(l.workout_date, locale)}</ThemedText>
                <ThemedText type="small">{logLine(l)}</ThemedText>
              </View>
            ))}
          </Card>

        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safe: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: { padding: Spacing.four, paddingTop: Spacing.four + TopNavInset, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.five },
  heroBody: { gap: Spacing.one },
  bigRow: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.two },
  big: { fontSize: 64, lineHeight: 68, fontWeight: 400 },
  hero: { padding: Spacing.four, gap: Spacing.three },
  weekRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  day: { flexGrow: 1, flexBasis: 72, padding: Spacing.two, borderRadius: Spacing.three, gap: Spacing.half, alignItems: 'center' },
  goalRow: { flexDirection: 'row', gap: Spacing.three, alignItems: 'center' },
  countdown: { alignItems: 'center' },
  line: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.three },
  tap: { minHeight: 44, justifyContent: 'center' },
  flex: { flex: 1 },
});
