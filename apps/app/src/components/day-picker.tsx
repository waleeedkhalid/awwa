import { StyleSheet, View } from 'react-native';

import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { StringKey } from '@/lib/i18n';
import { useSession } from '@/lib/session';

const DAY_ORDER = [7, 1, 2, 3, 4, 5, 6]; // ISO weekday, week starts Sunday

type Value = { days: number[]; longDay: number | null };

/** Available-days chips plus long-run-day chips; deselecting a day clears a long day that depended on it. */
export function DayPicker({ value, onChange }: { value: Value; onChange: (v: Value) => void }) {
  const { t } = useSession();
  const { days, longDay } = value;
  const label = (d: number) => t(`day_${d}` as StringKey);
  return (
    <>
      <ThemedText type="small">{t('pick_days')}</ThemedText>
      <View style={styles.wrap}>
        {DAY_ORDER.map((d) => (
          <Chip
            key={d}
            label={label(d)}
            selected={days.includes(d)}
            onPress={() => {
              const next = days.includes(d) ? days.filter((x) => x !== d) : [...days, d];
              onChange({ days: next, longDay: next.includes(longDay ?? -1) ? longDay : null });
            }}
          />
        ))}
      </View>
      {days.length > 0 && (
        <>
          <ThemedText type="small">{t('long_day')}</ThemedText>
          <View style={styles.wrap}>
            {DAY_ORDER.filter((d) => days.includes(d)).map((d) => (
              <Chip key={d} label={label(d)} selected={longDay === d} onPress={() => onChange({ days, longDay: longDay === d ? null : d })} />
            ))}
          </View>
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: Spacing.two, flexWrap: 'wrap' },
});
