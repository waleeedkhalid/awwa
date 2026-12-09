import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatPace, todayStr } from '@/lib/dates';
import { plannedOnDate, type Planned } from '@/lib/dashboard';
import { parseDate, parseDuration, parseNumber, type StringKey } from '@/lib/i18n';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

type Status = 'completed' | 'partial' | 'missed';

export default function LogWorkout() {
  const { t, session } = useSession();
  const theme = useTheme();
  const [date, setDate] = useState(todayStr());
  const [status, setStatus] = useState<Status>('completed');
  const [km, setKm] = useState('');
  const [time, setTime] = useState('');
  const [rpe, setRpe] = useState<number | null>(null);
  const [pain, setPain] = useState(false);
  const [painText, setPainText] = useState('');
  const [planned, setPlanned] = useState<Planned[]>([]);
  const [linked, setLinked] = useState<string | null>(null);
  const [error, setError] = useState<StringKey | null>(null);
  const [notice, setNotice] = useState<StringKey | null>(null);
  const [busy, setBusy] = useState(false);

  const day = parseDate(date);
  const validDay = typeof day === 'string' ? day : null;

  useEffect(() => {
    let alive = true;
    if (validDay) plannedOnDate(validDay).then((p) => alive && setPlanned(p)).catch(() => alive && setPlanned([]));
    else Promise.resolve().then(() => alive && setPlanned([]));
    return () => {
      alive = false;
    };
  }, [validDay]);

  useFocusEffect(useCallback(() => setNotice(null), []));

  const distM = parseNumber(km);
  const durS = parseDuration(time);
  const previewPace = distM && durS && !Number.isNaN(distM) && !Number.isNaN(durS) ? durS / distM : null; // s per km (km input)

  async function save() {
    setNotice(null);
    if (!validDay) return setError('err_date');
    const needsMetrics = status !== 'missed';
    if (needsMetrics && (!distM || !durS || Number.isNaN(distM) || Number.isNaN(durS) || distM <= 0)) {
      return setError(Number.isNaN(durS) ? 'err_time' : 'err_distance');
    }
    setError(null);
    setBusy(true);
    const { error: e } = await supabase.from('workout_logs').insert({
      user_id: session!.user.id,
      workout_date: validDay,
      completion_status: status,
      planned_workout_id: linked,
      distance_m: needsMetrics ? Math.round(distM! * 1000) : null,
      duration_s: needsMetrics ? durS : null,
      rpe,
      pain_reported: pain,
      pain_details: pain && painText.trim() ? painText.trim() : null,
    });
    setBusy(false);
    if (e) {
      posthog?.capture('workout_log_failed', { error_code: e.code ?? null });
      return setError('err_save');
    }
    posthog?.capture('workout_logged', {
      completion_status: status,
      has_rpe: rpe !== null,
      pain_reported: pain,
      linked_to_plan: linked !== null,
    });
    setKm('');
    setTime('');
    setRpe(null);
    setPain(false);
    setPainText('');
    setLinked(null);
    setNotice('saved');
  }

  const chip = (label: string, selected: boolean, onPress: () => void, key?: string | number) => (
    <Pressable
      key={key ?? label}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: selected ? theme.backgroundSelected : theme.backgroundElement, borderColor: selected ? theme.text : 'transparent' }]}>
      <ThemedText type="small">{label}</ThemedText>
    </Pressable>
  );

  const input = (label: StringKey, value: string, onChange: (v: string) => void, extra?: object) => (
    <View style={styles.field}>
      <ThemedText type="small">{t(label)}</ThemedText>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.backgroundSelected }]}
        value={value}
        onChangeText={onChange}
        placeholderTextColor={theme.textSecondary}
        {...extra}
      />
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ThemedText type="subtitle">{t('log_workout')}</ThemedText>

          {input('result_date', date, setDate, { placeholder: todayStr() })}

          <View style={styles.wrap}>
            {(['completed', 'partial', 'missed'] as const).map((s) =>
              chip(t(`status_${s}` as StringKey), status === s, () => setStatus(s)),
            )}
          </View>

          {planned.length > 0 && (
            <View style={styles.field}>
              <ThemedText type="small">{t('link_planned')}</ThemedText>
              <View style={styles.wrap}>
                {planned.map((w) =>
                  chip(t(`wt_${w.workout_type}` as StringKey), linked === w.id, () => setLinked(linked === w.id ? null : w.id), w.id),
                )}
              </View>
            </View>
          )}

          {status !== 'missed' && (
            <>
              {input('result_km', km, setKm, { keyboardType: 'decimal-pad' })}
              {input('duration', time, setTime, { placeholder: '45:00' })}
              {previewPace && (
                <ThemedText type="small" themeColor="textSecondary">
                  {t('avg_pace')}: {formatPace(previewPace)}{t('per_km')}
                </ThemedText>
              )}
            </>
          )}

          <View style={styles.field}>
            <ThemedText type="small">{t('rpe')}</ThemedText>
            <View style={styles.wrap}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => chip(String(n), rpe === n, () => setRpe(rpe === n ? null : n)))}
            </View>
          </View>

          <Card>
            <ThemedText type="small">{t('pain_q')}</ThemedText>
            <View style={styles.wrap}>
              {chip(t('yes'), pain, () => setPain(true))}
              {chip(t('no'), !pain, () => setPain(false))}
            </View>
            {pain && input('pain_details', painText, setPainText, { multiline: true })}
          </Card>

          {error && <ThemedText type="small" style={styles.error}>{t(error)}</ThemedText>}
          {notice && <ThemedText type="small">{t(notice)}</ThemedText>}

          <Pressable style={[styles.primary, { backgroundColor: theme.text }]} onPress={save} disabled={busy}>
            <ThemedText style={{ color: theme.background }}>{busy ? '…' : t('save')}</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safe: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: { padding: Spacing.four, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.five },
  field: { gap: Spacing.one },
  input: { borderWidth: 1, borderRadius: 8, padding: Spacing.three, fontSize: 16 },
  wrap: { flexDirection: 'row', gap: Spacing.two, flexWrap: 'wrap' },
  chip: { paddingHorizontal: Spacing.three, paddingVertical: Spacing.two, borderRadius: 999, borderWidth: 1 },
  primary: { alignItems: 'center', padding: Spacing.three, borderRadius: 8 },
  error: { color: '#d33' },
});
