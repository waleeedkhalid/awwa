import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Image, type LayoutChangeEvent, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Marketing as M } from '@/constants/theme';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';

// Marketing text is always ink on a light surface, independent of the system theme.
const T = ({ style, ...p }: React.ComponentProps<typeof ThemedText>) => <ThemedText {...p} style={[{ color: M.ink }, style]} />;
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
      <T style={[styles.buttonText, { color: textColor }]}>{label}</T>
    </Pressable>
  );
}

export default function Welcome() {
  const { t, locale, setLocale } = useSession();
  const router = useRouter();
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
  const surface = M.panel;

  const rotating = t('landing_words').split('|');
  const plain = t('landing_title').split(' ').slice(0, -1).join(' ') + ' ';
  const widest = rotating.reduce((a, w) => (w.length > a.length ? w : a), '');

  // Typewriter: types the prefix once, then types a word, holds, deletes it, and moves to the next.
  const [tick, setTick] = useState({ locale, p: 0, w: 0, n: 0, h: 0, del: false });
  useEffect(() => {
    if (still) return;
    const id = setInterval(
      () =>
        setTick((c) => {
          if (c.locale !== locale) return { locale, p: 1, w: 0, n: 0, h: 0, del: false };
          if (c.p < plain.length) return { ...c, p: c.p + 1 };
          const cur = rotating[c.w % rotating.length];
          if (c.del) return c.n > 0 ? { ...c, n: c.n - 1 } : { ...c, w: (c.w + 1) % rotating.length, del: false };
          if (c.n < cur.length) return { ...c, n: c.n + 1 };
          return c.h < 24 ? { ...c, h: c.h + 1 } : { ...c, h: 0, del: true };
        }),
      75,
    );
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plain, still, locale]);
  const live = tick.locale === locale ? tick : { p: 0, w: 0, n: 0 };
  const word = rotating[live.w % rotating.length];
  const n1 = still ? plain.length : live.p;
  const shown = still ? rotating[0] : word.slice(0, live.n);
  const filler = widest.slice(shown.length);
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setOn((v) => !v), 530);
    return () => clearInterval(id);
  }, [still]);
  const fs = wide ? 60 : 36;
  // Zero-width wrapper so the caret never shifts the text around it.
  const caret = still ? null : (
    <View style={{ width: 0, height: fs * 0.9 }}>
      <View style={{ position: 'absolute', width: 3, height: fs * 0.9, backgroundColor: M.ink, opacity: on ? 1 : 0 }} />
    </View>
  );
  const card = { backgroundColor: M.card };

  return (
    <View style={[styles.container, { backgroundColor: M.page }]}>
      <SafeAreaView style={styles.page}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} scrollEventThrottle={16} onScroll={(e) => setScrollY(e.nativeEvent.contentOffset.y)}>
          <View style={styles.nav}>
            <T style={styles.brand}>AWWA</T>
            <View style={styles.row}>
              <Cta label={locale === 'ar' ? 'English' : 'العربية'} onPress={() => setLocale(locale === 'ar' ? 'en' : 'ar')} color={M.inkSoft} textColor={M.ink} />
              <Cta label={t('sign_in')} onPress={() => go('sign-in')} color={M.inkSoft} textColor={M.ink} />
            </View>
          </View>

          <View style={styles.hero}>
            <T type="smallBold" style={{ color: M.accentInk }}>{t('landing_offer')}</T>
            <T accessibilityLabel={t('landing_title')} style={[wide ? styles.h1 : styles.h3, styles.center]}>
              {plain.slice(0, n1)}
              {n1 < plain.length && caret}
              <T style={{ color: 'transparent' }}>{plain.slice(n1)}</T>
              <T style={[wide ? styles.h1 : styles.h3, { color: M.accentInk }]}>{shown}</T>
              {n1 >= plain.length && caret}
              <T style={[wide ? styles.h1 : styles.h3, { color: 'transparent' }]}>{filler}</T>
            </T>
            <T style={[styles.sub, styles.center]}>{t('landing_sub')}</T>
            <View style={[styles.row, styles.centerRow]}>
              <Cta primary label={t('create_account')} onPress={() => go('sign-up')} color={M.accent} textColor={M.onAccent} />
              <Cta label={t('sign_in')} onPress={() => go('sign-in')} color={M.inkSoft} textColor={M.ink} />
            </View>
            <View style={[styles.frame, styles.phoneFrame, { backgroundColor: surface }]}>
              <View style={styles.phone}>
                <Image accessibilityIgnoresInvertColors accessibilityLabel={t('landing_s3_t')} source={require('@/../assets/images/landing-dashboard.png')} style={styles.fill} resizeMode="cover" />
              </View>
            </View>
          </View>

          <View style={[styles.panel, { backgroundColor: surface }]}>
            <T style={wide ? styles.h4 : styles.h5}>{t('landing_panel')}</T>
            <View style={styles.steps}>
              {STEPS.map((k, i) => (
                <View key={k} style={[styles.step, card]}>
                  <T style={[styles.h2s, { color: M.accentInk }]}>{i + 1}</T>
                  <T style={styles.h5}>{t(`landing_${k}_t`)}</T>
                  <T>{t(`landing_${k}_d`)}</T>
                </View>
              ))}
            </View>
            <View style={[styles.wide, card]}>
              <View style={styles.wideText}>
                <T style={styles.h5}>{t('landing_week')}</T>
                <T>{t('landing_week_note')}</T>
              </View>
              <View style={styles.planShot}>
                <Image accessibilityIgnoresInvertColors accessibilityLabel={t('landing_week')} source={require('@/../assets/images/landing-plan.png')} style={styles.fill} resizeMode="cover" />
              </View>
            </View>
          </View>

          <View
            style={styles.tagline}
            onLayout={(e: LayoutChangeEvent) => setTag({ y: e.nativeEvent.layout.y, h: e.nativeEvent.layout.height })}>
            <T style={[wide ? styles.h2 : styles.h4, styles.center]} accessibilityLabel={t('landing_tagline')}>
              {words.map((w, i) => (
                <T
                  key={i}
                  style={[
                    wide ? styles.h2 : styles.h4,
                    { opacity: still || progress > i / words.length ? 1 : 0.3 },
                    webStyle({ transition: `opacity 500ms ${EASE}` }),
                  ]}>
                  {w}{i < words.length - 1 ? ' ' : ''}
                </T>
              ))}
            </T>
            <Cta primary label={t('create_account')} onPress={() => go('sign-up')} color={M.accent} textColor={M.onAccent} />
          </View>

          <T type="small" style={styles.center}>{t('not_medical')}</T>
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
