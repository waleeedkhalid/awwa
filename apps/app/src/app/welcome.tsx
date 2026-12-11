import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/card';
import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatWeekday } from '@/lib/dates';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';

// Example week: workout types are the approved WT names; no distances or paces are implied.
const WEEK = [
  ['2026-12-07', 'wt_easy_run'],
  ['2026-12-08', 'wt_rest_day'],
  ['2026-12-09', 'wt_tempo_run'],
  ['2026-12-10', 'wt_easy_run'],
  ['2026-12-11', 'wt_rest_day'],
  ['2026-12-12', 'wt_long_run'],
  ['2026-12-13', 'wt_rest_day'],
] as const;

const STEPS = ['s1', 's2', 's3'] as const;

export default function Welcome() {
  const { t, locale, setLocale } = useSession();
  const theme = useTheme();
  const router = useRouter();

  useEffect(() => {
    posthog?.capture('landing_viewed', { locale });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (mode: 'sign-up' | 'sign-in') => {
    posthog?.capture('landing_cta_clicked', { mode });
    router.push('/sign-in');
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.page}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.row}>
            <Chip label="English" selected={locale === 'en'} onPress={() => setLocale('en')} />
            <Chip label="العربية" selected={locale === 'ar'} onPress={() => setLocale('ar')} />
          </View>
          <ThemedView type="accent" style={styles.hero}>
            <ThemedText type="title" themeColor="accentText">{t('landing_title')}</ThemedText>
            <ThemedText themeColor="accentText">{t('landing_sub')}</ThemedText>
            <View style={styles.row}>
              <Pressable
                accessibilityRole="button"
                style={[styles.button, { backgroundColor: theme.accentText }]}
                onPress={() => go('sign-up')}>
                <ThemedText style={{ color: theme.accent }}>{t('create_account')}</ThemedText>
              </Pressable>
              <Pressable accessibilityRole="button" style={[styles.button, { borderColor: theme.accentText, borderWidth: 1 }]} onPress={() => go('sign-in')}>
                <ThemedText themeColor="accentText">{t('sign_in')}</ThemedText>
              </Pressable>
            </View>
            <ThemedText type="small" themeColor="accentText">{t('landing_offer')}</ThemedText>
          </ThemedView>
          <Card title={t('landing_week')}>
            {WEEK.map(([d, k]) => (
              <View key={d} style={styles.day}>
                <ThemedText type="smallBold" style={styles.dayName}>{formatWeekday(d, locale)}</ThemedText>
                <ThemedText themeColor={k === 'wt_rest_day' ? 'textSecondary' : 'text'}>{t(k)}</ThemedText>
              </View>
            ))}
            <ThemedText type="small" themeColor="textSecondary">{t('landing_week_note')}</ThemedText>
          </Card>
          <View style={styles.steps}>
            {STEPS.map((k) => (
              <Card key={k} title={t(`landing_${k}_t`)} style={styles.step}>
                <ThemedText>{t(`landing_${k}_d`)}</ThemedText>
              </Card>
            ))}
          </View>
          <ThemedText type="small" themeColor="textSecondary">{t('not_medical')}</ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  page: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: { padding: Spacing.four, gap: Spacing.four },
  row: { flexDirection: 'row', gap: Spacing.two, flexWrap: 'wrap' },
  hero: { padding: Spacing.five, borderRadius: Spacing.three, gap: Spacing.three },
  button: { paddingVertical: Spacing.three, paddingHorizontal: Spacing.four, borderRadius: 8 },
  day: { flexDirection: 'row', gap: Spacing.three },
  dayName: { width: 48 },
  steps: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.three },
  step: { flexGrow: 1, flexBasis: 220 },
});
