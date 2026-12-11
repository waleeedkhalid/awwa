import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Image, type LayoutChangeEvent, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/hooks/use-theme';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';

const STEPS = ['s1', 's2', 's3'] as const;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const web = Platform.OS === 'web';
// Web only styles React Native's types do not know about.
const webStyle = (s: object) => (web ? (s as never) : undefined);

function Cta({ label, onPress, primary, color, textColor }: { label: string; onPress: () => void; primary?: boolean; color: string; textColor: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
        styles.button,
        primary ? { backgroundColor: color } : { borderColor: color, borderWidth: 1 },
        { opacity: hovered ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
        webStyle({ transition: `opacity 300ms ${EASE}, transform 300ms ${EASE}` }),
      ]}>
      <ThemedText style={[styles.buttonText, { color: textColor }]}>{label}</ThemedText>
    </Pressable>
  );
}

export default function Welcome() {
  const { t, locale, setLocale } = useSession();
  const theme = useTheme();
  const router = useRouter();
  const dark = useColorScheme() === 'dark';
  const { width, height } = useWindowDimensions();
  const wide = width >= 900;
  const [scrollY, setScrollY] = useState(0);
  const [tag, setTag] = useState({ y: 0, h: 0 });
  const [still, setStill] = useState(false);

  useEffect(() => {
    posthog?.capture('landing_viewed', { locale });
    AccessibilityInfo.isReduceMotionEnabled().then(setStill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (mode: 'sign-up' | 'sign-in') => {
    posthog?.capture('landing_cta_clicked', { mode });
    router.push('/sign-in');
  };

  // Each word lights up as the reading line (70% down the screen) passes it.
  const words = t('landing_tagline').split(' ');
  const progress = Math.min(1, Math.max(0, (scrollY + height * 0.7 - tag.y) / (tag.h + height * 0.2)));
  const surface = dark ? '#1F1F1F' : theme.backgroundElement;

  const title = t('landing_title').split(' ');
  const last = title.pop();
  const card = { backgroundColor: dark ? '#2B2B2B' : '#FFFFFF' };

  return (
    <View style={[styles.container, { backgroundColor: dark ? '#131209' : theme.background }]}>
      <SafeAreaView style={styles.page}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} scrollEventThrottle={16} onScroll={(e) => setScrollY(e.nativeEvent.contentOffset.y)}>
          <View style={styles.nav}>
            <ThemedText style={styles.brand}>AWWA</ThemedText>
            <View style={styles.row}>
              <Chip label="English" selected={locale === 'en'} onPress={() => setLocale('en')} />
              <Chip label="العربية" selected={locale === 'ar'} onPress={() => setLocale('ar')} />
              <Cta label={t('sign_in')} onPress={() => go('sign-in')} color={theme.textSecondary} textColor={theme.text} />
            </View>
          </View>

          <View style={styles.hero}>
            <ThemedText type="smallBold" style={{ color: theme.accent }}>{t('landing_offer')}</ThemedText>
            <ThemedText style={[wide ? styles.h1 : styles.h3, styles.center]}>
              {title.join(' ')} <ThemedText style={[wide ? styles.h1 : styles.h3, { color: theme.accent }]}>{last}</ThemedText>
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={[styles.sub, styles.center]}>{t('landing_sub')}</ThemedText>
            <View style={[styles.row, styles.centerRow]}>
              <Cta primary label={t('create_account')} onPress={() => go('sign-up')} color={theme.accent} textColor={theme.accentText} />
              <Cta label={t('sign_in')} onPress={() => go('sign-in')} color={theme.textSecondary} textColor={theme.text} />
            </View>
            <View style={[styles.frame, styles.phoneFrame, { backgroundColor: surface }]}>
              <View style={styles.phone}>
                <Image accessibilityIgnoresInvertColors accessibilityLabel={t('landing_s3_t')} source={require('@/../assets/images/landing-dashboard.png')} style={styles.fill} resizeMode="cover" />
              </View>
            </View>
          </View>

          <View style={[styles.panel, { backgroundColor: surface }]}>
            <ThemedText style={wide ? styles.h4 : styles.h5}>{t('landing_panel')}</ThemedText>
            <View style={styles.steps}>
              {STEPS.map((k, i) => (
                <View key={k} style={[styles.step, card]}>
                  <ThemedText style={[styles.h2s, { color: theme.accent }]}>{i + 1}</ThemedText>
                  <ThemedText style={styles.h5}>{t(`landing_${k}_t`)}</ThemedText>
                  <ThemedText themeColor="textSecondary">{t(`landing_${k}_d`)}</ThemedText>
                </View>
              ))}
            </View>
            <View style={[styles.wide, card]}>
              <View style={styles.wideText}>
                <ThemedText style={styles.h5}>{t('landing_week')}</ThemedText>
                <ThemedText themeColor="textSecondary">{t('landing_week_note')}</ThemedText>
              </View>
              <View style={styles.planShot}>
                <Image accessibilityIgnoresInvertColors accessibilityLabel={t('landing_week')} source={require('@/../assets/images/landing-plan.png')} style={styles.fill} resizeMode="cover" />
              </View>
            </View>
          </View>

          <View
            style={styles.tagline}
            onLayout={(e: LayoutChangeEvent) => setTag({ y: e.nativeEvent.layout.y, h: e.nativeEvent.layout.height })}>
            <ThemedText style={[wide ? styles.h2 : styles.h4, styles.center]} accessibilityLabel={t('landing_tagline')}>
              {words.map((w, i) => (
                <ThemedText
                  key={i}
                  style={[
                    wide ? styles.h2 : styles.h4,
                    { opacity: still || progress > i / words.length ? 1 : 0.3 },
                    webStyle({ transition: `opacity 500ms ${EASE}` }),
                  ]}>
                  {w}{i < words.length - 1 ? ' ' : ''}
                </ThemedText>
              ))}
            </ThemedText>
            <Cta primary label={t('create_account')} onPress={() => go('sign-up')} color={theme.accent} textColor={theme.accentText} />
          </View>

          <ThemedText type="small" themeColor="textSecondary" style={styles.center}>{t('not_medical')}</ThemedText>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  page: { flex: 1, width: '100%', maxWidth: 1040 },
  content: { padding: 24, gap: 64 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
  centerRow: { justifyContent: 'center' },
  center: { textAlign: 'center' },
  nav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 },
  brand: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
  h1: { fontSize: 60, lineHeight: 64, fontWeight: '500' },
  h2: { fontSize: 48, lineHeight: 52, fontWeight: '600' },
  h2s: { fontSize: 48, lineHeight: 52, fontWeight: '600' },
  h3: { fontSize: 36, lineHeight: 42, fontWeight: '500' },
  h4: { fontSize: 30, lineHeight: 36, fontWeight: '600' },
  h5: { fontSize: 24, lineHeight: 32, fontWeight: '600' },
  sub: { fontSize: 18, lineHeight: 28, fontWeight: '400', maxWidth: 560 },
  hero: { alignItems: 'center', gap: 20, paddingTop: 16 },
  // Outer 16 radius with 8 padding gives an inner radius of 8.
  frame: { borderRadius: 16, padding: 8 },
  phoneFrame: { width: 300, maxWidth: '100%', marginTop: 24 },
  phone: { width: '100%', aspectRatio: 396 / 812, borderRadius: 8, overflow: 'hidden' },
  fill: { width: '100%', height: '100%' },
  panel: { borderRadius: 24, padding: 24, gap: 24 },
  steps: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  step: { flexGrow: 1, flexBasis: 240, flexShrink: 1, gap: 8, padding: 24, borderRadius: 16 },
  wide: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 24, padding: 24, borderRadius: 16 },
  wideText: { flexGrow: 1, flexBasis: 240, flexShrink: 1, gap: 8 },
  planShot: { flexGrow: 1, flexBasis: 320, flexShrink: 1, aspectRatio: 1280 / 800, borderRadius: 8, overflow: 'hidden' },
  tagline: { maxWidth: 680, alignSelf: 'center', width: '100%', alignItems: 'center', gap: 24 },
  button: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 999 },
  buttonText: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
});
