import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { StringKey } from '@/lib/i18n';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

type Mode = 'sign-in' | 'sign-up';

export default function SignIn() {
  const { t, locale, setLocale } = useSession();
  const theme = useTheme();
  const [mode, setMode] = useState<Mode>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ key?: StringKey; text?: string } | null>(null);

  async function submit() {
    setBusy(true);
    setMessage(null);
    const creds = { email: email.trim(), password };
    const { data, error } =
      mode === 'sign-in' ? await supabase.auth.signInWithPassword(creds) : await supabase.auth.signUp(creds);
    setBusy(false);
    if (error) {
      posthog?.capture('auth_failed', { mode, error_code: error.code ?? null, error_status: error.status ?? null });
      posthog?.logger.warn('auth attempt failed', { mode, error_code: error.code ?? null, error_status: error.status ?? null });
      setMessage({ text: error.message }); // server message, not localized
    } else {
      posthog?.capture(mode === 'sign-up' ? 'sign_up_completed' : 'sign_in_completed', {
        email_confirmation_required: mode === 'sign-up' && !data.session,
      });
      if (mode === 'sign-up' && !data.session) setMessage({ key: 'confirm_email' });
    }
  }

  async function resetPassword() {
    if (!email.trim()) return setMessage({ key: 'err_enter_email' });
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    if (!error) posthog?.capture('password_reset_requested');
    setMessage(error ? { text: error.message } : { key: 'reset_sent' });
  }

  const inputStyle = [styles.input, { color: theme.text, borderColor: theme.backgroundSelected }];

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.form}>
        <View style={styles.row}>
          <Chip label="English" selected={locale === 'en'} onPress={() => setLocale('en')} />
          <Chip label="العربية" selected={locale === 'ar'} onPress={() => setLocale('ar')} />
        </View>
        <ThemedView type="accent" style={styles.banner}>
          <ThemedText type="title" themeColor="accentText">{t(mode === 'sign-in' ? 'sign_in' : 'create_account')}</ThemedText>
        </ThemedView>
        <TextInput
          style={inputStyle}
          placeholder={t('email')}
          placeholderTextColor={theme.textSecondary}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={inputStyle}
          placeholder={t('password')}
          placeholderTextColor={theme.textSecondary}
          secureTextEntry
          autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
          value={password}
          onChangeText={setPassword}
        />
        {message && <ThemedText type="small">{message.key ? t(message.key) : message.text}</ThemedText>}
        <Pressable style={[styles.button, { backgroundColor: theme.accent }]} onPress={submit} disabled={busy || !email || !password}>
          <ThemedText themeColor="accentText">{busy ? '…' : t(mode === 'sign-in' ? 'sign_in' : 'sign_up')}</ThemedText>
        </Pressable>
        <ThemedText type="small" themeColor="textSecondary">{t('not_medical')}</ThemedText>
        <Pressable onPress={() => setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in')}>
          <ThemedText type="small">{t(mode === 'sign-in' ? 'no_account' : 'have_account')}</ThemedText>
        </Pressable>
        {mode === 'sign-in' && (
          <Pressable onPress={resetPassword}>
            <ThemedText type="small">{t('forgot')}</ThemedText>
          </Pressable>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  form: { width: '100%', maxWidth: MaxContentWidth / 2, padding: Spacing.four, gap: Spacing.three },
  row: { flexDirection: 'row', gap: Spacing.two },
  banner: { padding: Spacing.four, borderRadius: Spacing.three },
  input: { borderWidth: 1, borderRadius: 8, padding: Spacing.three, fontSize: 16 },
  button: { alignItems: 'center', padding: Spacing.three, borderRadius: 8 },
});
