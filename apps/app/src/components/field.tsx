import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Field({ label, ...rest }: TextInputProps & { label: string }) {
  const theme = useTheme();
  return (
    <View style={styles.field}>
      <ThemedText type="small">{label}</ThemedText>
      <TextInput
        style={[styles.input, { fontFamily: 'Cairo_500Medium' }, { color: theme.text, borderColor: theme.backgroundSelected }]}
        placeholderTextColor={theme.textSecondary}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.one },
  input: { borderWidth: 1, borderRadius: 8, padding: Spacing.three, fontSize: 16 },
});
