import { StyleSheet, View, type ViewProps } from 'react-native';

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

/** Big-number tile: label + arrow, thin numeral, optional hint and 0-100 progress bar. */
export function Metric({ label, value, unit, hint, progress }: { label: string; value: string; unit?: string; hint?: string; progress?: number }) {
  const theme = useTheme();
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
      {progress !== undefined && (
        <View style={[styles.track, { backgroundColor: theme.backgroundSelected }]}>
          <View style={[styles.fill, { width: `${Math.min(100, Math.max(0, progress))}%`, backgroundColor: theme.accent }]} />
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  metric: { flexGrow: 1, flexBasis: 150, padding: Spacing.three, borderRadius: Spacing.four, gap: Spacing.two },
  metricHead: { flexDirection: 'row', justifyContent: 'space-between' },
  metricRow: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.one },
  numeral: { fontSize: 44, lineHeight: 50, fontWeight: 400 },
  unit: { fontSize: 20, lineHeight: 26, fontWeight: 400 },
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  card: { padding: Spacing.three, borderRadius: Spacing.four, gap: Spacing.two },
});
