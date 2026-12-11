import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/chip';
import { Field } from '@/components/field';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { StringKey } from '@/lib/i18n';
import { posthog } from '@/lib/posthog';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

type Mode = 'sign-in' | 'sign-up';

function authError(e: { code?: string; status?: number }): StringKey {
  switch (e.code) {
    case 'invalid_credentials': return 'err_invalid_login';
    case 'user_already_exists': return 'err_exists';
    case 'email_not_confirmed': return 'err_unconfirmed';
    case 'weak_password': return 'err_weak';
    case 'over_request_rate_limit':
    case 'over_email_send_rate_limit': return 'err_rate';
    default: return 'err_network';
  }
}

export default function SignIn() {
  const { t, locale, setLocale } = useSession();
  const theme = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ mode?: string }>();
  const [mode, setMode] = useState<Mode>(params.mode === 'sign-up' ? 'sign-up' : 'sign-in');
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ key: StringKey } | null>(null);

  async function submit() {
    if (busy || !email || !password) return;
    setBusy(true);
    setMessage(null);
    const creds = { email: email.trim(), password };
    const { data, error } =
      mode === 'sign-in' ? await supabase.auth.signInWithPassword(creds) : await supabase.auth.signUp(creds);
    setBusy(false);
    if (error) {
      posthog?.capture('auth_failed', { mode, error_code: error.code ?? null, error_status: error.status ?? null });
      posthog?.logger.warn('auth attempt failed', { mode, error_code: error.code ?? null, error_status: error.status ?? null });
      setMessage({ key: authError(error) });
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
    setMessage({ key: error ? authError(error) : 'reset_sent' });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.form}>
        <View style={styles.row}>
          <Chip label={t('back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))} />
          <Chip label={locale === 'ar' ? 'English' : 'العربية'} onPress={() => setLocale(locale === 'ar' ? 'en' : 'ar')} />
        </View>
        <ThemedView type="accent" style={styles.banner}>
          <ThemedText type="title" themeColor="accentText">{t(mode === 'sign-in' ? 'sign_in' : 'create_account')}</ThemedText>
        </ThemedView>
        <Field
          label={t('email')}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          returnKeyType="next"
          value={email}
          onChangeText={setEmail}
        />
        <View>
          <Field
            label={t('password')}
            secureTextEntry={!showPw}
            autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
            returnKeyType="go"
            onSubmitEditing={submit}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable style={styles.toggle} onPress={() => setShowPw(!showPw)} accessibilityRole="button" hitSlop={8}>
            <ThemedText type="small">{t(showPw ? 'hide' : 'show')}</ThemedText>
          </Pressable>
        </View>
        {message && <ThemedText type="small" accessibilityRole="alert">{t(message.key)}</ThemedText>}
        <Pressable style={[styles.button, { backgroundColor: theme.accent, opacity: busy || !email || !password ? 0.5 : 1 }]} onPress={submit} disabled={busy || !email || !password} accessibilityRole="button">
          <ThemedText themeColor="accentText">{busy ? '…' : t(mode === 'sign-in' ? 'sign_in' : 'sign_up')}</ThemedText>
        </Pressable>
        <ThemedText type="small" themeColor="textSecondary">{t('not_medical')}</ThemedText>
        <Pressable style={styles.link} onPress={() => setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in')}>
          <ThemedText type="small">{t(mode === 'sign-in' ? 'no_account' : 'have_account')}</ThemedText>
        </Pressable>
        {mode === 'sign-in' && (
          <Pressable style={styles.link} onPress={resetPassword}>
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
  toggle: { position: 'absolute', end: Spacing.three, bottom: Spacing.three, minHeight: 24, justifyContent: 'center' },
  link: { minHeight: 44, justifyContent: 'center' },
  button: { alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: Spacing.three, borderRadius: 8 },
});
