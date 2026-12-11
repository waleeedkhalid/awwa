import { StyleSheet, View, type ViewProps } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Tone = 'accent' | 'danger' | 'warning';

export function Card({ title, tone, children, style }: ViewProps & { title?: string; tone?: Tone }) {
  const theme = useTheme();
  const toned =
    tone === 'accent'
      ? { backgroundColor: theme.accent }
      : tone
        ? { borderWidth: 2, borderColor: theme[tone] }
        : null;
  return (
    <ThemedView type="backgroundElement" style={[styles.card, toned, style]}>
      {title && <ThemedText type="smallBold" themeColor={tone === 'accent' ? 'accentText' : 'textSecondary'}>{title}</ThemedText>}
      {children}
    </ThemedView>
  );
}

const ARC = Math.PI * 40;

/** Half-circle gauge, 0-100. */
function Gauge({ value }: { value: number }) {
  const theme = useTheme();
  const d = 'M 10 50 A 40 40 0 0 1 90 50';
  const v = Math.min(100, Math.max(0, value));
  return (
    <Svg viewBox="0 0 100 54" style={styles.gauge}>
      <Path d={d} stroke={theme.backgroundSelected} strokeWidth={8} strokeLinecap="round" fill="none" />
      {v > 0 && <Path d={d} stroke={theme.accent} strokeWidth={8} strokeLinecap="round" fill="none" strokeDasharray={`${(v / 100) * ARC} ${ARC * 2}`} />}
    </Svg>
  );
}

/** Big-number tile: label + arrow, thin numeral, optional hint and 0-100 arc gauge. */
export function Metric({ label, value, unit, hint, progress }: { label: string; value: string; unit?: string; hint?: string; progress?: number }) {
  return (
    <ThemedView type="backgroundElement" style={styles.metric}>
      <View style={styles.metricHead}>
        <ThemedText type="small">{label}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">↗</ThemedText>
      </View>
      <View style={styles.metricRow}>
        <ThemedText style={styles.numeral}>{value}</ThemedText>
        {unit ? <ThemedText type="subtitle" style={styles.unit}>{unit}</ThemedText> : null}
      </View>
      {hint ? <ThemedText type="small" themeColor="textSecondary">{hint}</ThemedText> : null}
      {progress !== undefined && <Gauge value={progress} />}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  metric: { flexGrow: 1, flexBasis: 150, padding: Spacing.three, borderRadius: Spacing.four, gap: Spacing.two },
  metricHead: { flexDirection: 'row', justifyContent: 'space-between' },
  metricRow: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.one },
  numeral: { fontSize: 44, lineHeight: 50, fontWeight: 400 },
  unit: { fontSize: 20, lineHeight: 26, fontWeight: 400 },
  gauge: { width: '100%', height: 70 },
  card: { padding: Spacing.three, borderRadius: Spacing.four, gap: Spacing.two },
});
