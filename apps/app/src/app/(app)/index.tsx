import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, Stat } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { daysUntil, formatDay, formatDuration, formatKm, formatPace } from '@/lib/dates';
import { useDashboard, type Planned, type WorkoutLog } from '@/lib/dashboard';
import type { StringKey } from '@/lib/i18n';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

export default function Dashboard() {
  const { t, locale } = useSession();
  const { data, failed, refreshing, refresh } = useDashboard();

  const wt = (w: Planned) => t(`wt_${w.workout_type}` as StringKey);
  const target = (w: Planned) =>
    [w.target_distance_m ? `${formatKm(w.target_distance_m)} ${t('unit_km')}` : null, w.target_duration_s ? formatDuration(w.target_duration_s) : null]
      .filter(Boolean)
      .join(' · ');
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
          {failed && <ThemedText type="small">{t('load_failed')}</ThemedText>}

          {!!data?.alerts.length && (
            <Card title={t('safety_alerts')} tone="danger">
              <ThemedText type="small">{t('safety_alert_text')}</ThemedText>
            </Card>
          )}

          {!!data?.notifications.length && (
            <Card title={t('notifications')}>
              {data.notifications.map((n) => (
                <Pressable key={n.id} onPress={() => markRead(n.id)} style={styles.line}>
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

          <Card title={t('today')} tone="accent">
            {!data?.plan ? (
              <ThemedText type="small">{t('no_plan')}</ThemedText>
            ) : data.plan.status !== 'active' ? (
              <ThemedText type="small">{t(`plan_status_${data.plan.status}` as StringKey)}</ThemedText>
            ) : data.today.length === 0 ? (
              <ThemedText type="small">{t('no_workout_today')}</ThemedText>
            ) : (
              data.today.map((w) => (
                <View key={w.id}>
                  <ThemedText type="subtitle">{wt(w)}</ThemedText>
                  <ThemedText type="small">{target(w)}</ThemedText>
                </View>
              ))
            )}
          </Card>

          <Card title={t('current_goal')}>
            <ThemedText type="subtitle">{goal ? t(goal.goal_type as StringKey) : t('no_goal')}</ThemedText>
            {goal && !data?.plan && <ThemedText type="small" themeColor="textSecondary">{t('goal_pending')}</ThemedText>}
            {goal?.target_time_s ? <ThemedText type="small">{formatDuration(goal.target_time_s)}</ThemedText> : null}
            <ThemedText type="small" themeColor="textSecondary">
              {t('level')}: {lvl?.overall_level ? t(`lvl_${lvl.overall_level}` as StringKey) : t('not_assessed')}
              {lvl?.status === 'provisional' ? ` (${t('provisional')})` : ''}
            </ThemedText>
            {race !== null && (
              <ThemedText type="small">
                {t('race_countdown')}: {race > 0 ? t('days_left', { n: race }) : race === 0 ? t('race_today') : t('race_passed')}
              </ThemedText>
            )}
          </Card>

          <View style={styles.stats}>
            <Stat label={t('weekly_distance')} value={`${formatKm(data?.weekDistanceM ?? 0)} ${t('unit_km')}`} />
            <Stat
              label={t('completion_rate')}
              value={data?.completion ? `${Math.round((100 * data.completion.done) / data.completion.due)}%` : '–'}
            />
            <Stat
              label={t('plan_progress')}
              value={data?.progress ? `${Math.round((100 * data.progress.done) / data.progress.total)}%` : '–'}
            />
          </View>

          {!!data?.week.length && (
            <Card title={t('this_week')}>
              {data.week.map((w) => (
                <View key={w.id} style={styles.line}>
                  <ThemedText type="small" themeColor="textSecondary">{formatDay(w.scheduled_date, locale)}</ThemedText>
                  <ThemedText type="small">{wt(w)}{target(w) ? ` · ${target(w)}` : ''}</ThemedText>
                </View>
              ))}
            </Card>
          )}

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
  content: { padding: Spacing.four, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.five },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.three },
  line: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.three },
  flex: { flex: 1 },
});
