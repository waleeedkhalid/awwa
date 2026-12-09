import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/card';
import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { api } from '@/lib/api';
import { parseNumber, type StringKey } from '@/lib/i18n';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

const DAY_ORDER = [7, 1, 2, 3, 4, 5, 6];

export default function Settings() {
  const { t, locale, setLocale, session } = useSession();
  const theme = useTheme();
  const uid = session!.user.id;
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [days, setDays] = useState<number[]>([]);
  const [longDay, setLongDay] = useState<number | null>(null);
  const [msg, setMsg] = useState<StringKey | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      Promise.all([
        supabase.from('profiles').select('weight_kg, height_cm').eq('id', uid).single(),
        supabase.from('training_availability').select('available_days, preferred_long_run_day').eq('user_id', uid).maybeSingle(),
      ]).then(([p, a]) => {
        if (!alive) return;
        setWeight(p.data?.weight_kg?.toString() ?? '');
        setHeight(p.data?.height_cm?.toString() ?? '');
        setDays(a.data?.available_days ?? []);
        setLongDay(a.data?.preferred_long_run_day ?? null);
      });
      return () => {
        alive = false;
      };
    }, [uid]),
  );

  async function saveProfile() {
    const w = parseNumber(weight);
    const h = parseNumber(height);
    if (Number.isNaN(w) || Number.isNaN(h) || w === 0 || h === 0) return setMsg('err_number');
    const { error } = await supabase.from('profiles').update({ weight_kg: w, height_cm: h }).eq('id', uid);
    if (!error) posthog?.capture('profile_updated');
    setMsg(error ? 'err_save' : 'saved_generic');
  }

  async function saveAvailability() {
    if (days.length === 0) return setMsg('err_days');
    const { error } = await supabase
      .from('training_availability')
      .upsert({ user_id: uid, available_days: days, preferred_long_run_day: longDay });
    if (!error) posthog?.capture('availability_changed', { days_count: days.length });
    setMsg(error ? 'err_save' : 'saved_generic');
  }

  function confirmDelete() {
    if (Platform.OS === 'web') {
      if (window.confirm(t('delete_confirm'))) api.deleteAccount();
      return;
    }
    Alert.alert(t('delete_account'), t('delete_confirm'), [
      { text: t('cancel'), style: 'cancel' },
      { text: t('delete_account'), style: 'destructive', onPress: () => api.deleteAccount() },
    ]);
  }

  const field = (label: StringKey, value: string, set: (v: string) => void) => (
    <View style={styles.field}>
      <ThemedText type="small">{t(label)}</ThemedText>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.backgroundSelected }]}
        value={value}
        onChangeText={set}
        keyboardType="decimal-pad"
      />
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Card title={t('language')}>
            <View style={styles.wrap}>
              <Chip label="English" selected={locale === 'en'} onPress={() => setLocale('en')} />
              <Chip label="العربية" selected={locale === 'ar'} onPress={() => setLocale('ar')} />
            </View>
          </Card>

          <Card title={t('profile')}>
            {field('weight', weight, setWeight)}
            {field('height', height, setHeight)}
            <Chip label={t('save')} onPress={saveProfile} />
          </Card>

          <Card title={t('availability')}>
            <ThemedText type="small">{t('pick_days')}</ThemedText>
            <View style={styles.wrap}>
              {DAY_ORDER.map((d) => (
                <Chip
                  key={d}
                  label={t(`day_${d}` as StringKey)}
                  selected={days.includes(d)}
                  onPress={() => {
                    const next = days.includes(d) ? days.filter((x) => x !== d) : [...days, d];
                    setDays(next);
                    if (longDay !== null && !next.includes(longDay)) setLongDay(null);
                  }}
                />
              ))}
            </View>
            {days.length > 0 && (
              <>
                <ThemedText type="small">{t('long_day')}</ThemedText>
                <View style={styles.wrap}>
                  {DAY_ORDER.filter((d) => days.includes(d)).map((d) => (
                    <Chip key={d} label={t(`day_${d}` as StringKey)} selected={longDay === d} onPress={() => setLongDay(longDay === d ? null : d)} />
                  ))}
                </View>
              </>
            )}
            <ThemedText type="small" themeColor="textSecondary">{t('availability_note')}</ThemedText>
            <Chip label={t('save')} onPress={saveAvailability} />
          </Card>

          {msg && <ThemedText type="small">{t(msg)}</ThemedText>}

          <View style={styles.footer}>
            <Pressable
              onPress={() => {
                posthog?.capture('signed_out');
                supabase.auth.signOut();
              }}>
              <ThemedText type="small">{t('sign_out')}</ThemedText>
            </Pressable>
            <Pressable onPress={confirmDelete}>
              <ThemedText type="small" themeColor="textSecondary">{t('delete_account')}</ThemedText>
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
  content: { padding: Spacing.four, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.five },
  field: { gap: Spacing.one },
  input: { borderWidth: 1, borderRadius: 8, padding: Spacing.three, fontSize: 16 },
  wrap: { flexDirection: 'row', gap: Spacing.two, flexWrap: 'wrap' },
  footer: { flexDirection: 'row', gap: Spacing.four, justifyContent: 'center', paddingTop: Spacing.three },
});
