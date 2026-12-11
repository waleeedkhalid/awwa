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

export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <ThemedText type="small" themeColor="textSecondary">{label}</ThemedText>
      <ThemedText type="subtitle">{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.two },
  stat: { flex: 1, minWidth: 110, gap: Spacing.one },
});
