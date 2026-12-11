import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DayKm = { label: string; km: number; today: boolean };

const ROWS = 10;

/** One column per day, dots stacked from the bottom. Dots are scaled so the longest day fills the column. */
export function WeekDots({ days }: { days: DayKm[] }) {
  const theme = useTheme();
  const per = ROWS / Math.max(ROWS, ...days.map((d) => d.km));
  return (
    <View style={styles.row}>
      {days.map((d, i) => {
        const filled = Math.round(d.km * per);
        return (
          <View key={i} style={styles.col}>
            <View style={styles.stack}>
              {Array.from({ length: ROWS }, (_, r) => (
                <View
                  key={r}
                  style={[
                    styles.dot,
                    { backgroundColor: r < filled ? (d.today ? theme.text : theme.accent) : theme.backgroundSelected },
                  ]}
                />
              ))}
            </View>
            <ThemedText type={d.today ? 'smallBold' : 'small'} themeColor={d.today ? 'text' : 'textSecondary'}>
              {d.label}
            </ThemedText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.two },
  col: { flex: 1, alignItems: 'center', gap: Spacing.two },
  stack: { flexDirection: 'column-reverse', gap: Spacing.one },
  dot: { width: 10, height: 10, borderRadius: 5 },
});
