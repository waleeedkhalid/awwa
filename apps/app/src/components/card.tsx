import { StyleSheet, View, type ViewProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export function Card({ title, children, style }: ViewProps & { title?: string }) {
  return (
    <ThemedView type="backgroundElement" style={[styles.card, style]}>
      {title && <ThemedText type="smallBold" themeColor="textSecondary">{title}</ThemedText>}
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
  stat: { flex: 1, minWidth: 140, gap: Spacing.one },
});
