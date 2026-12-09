import { useState } from 'react';
import { Pressable, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { posthog } from '@/lib/posthog';
import { supabase } from '@/lib/supabase';

type Mode = 'sign-in' | 'sign-up';

export default function SignIn() {
  const [mode, setMode] = useState<Mode>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submit() {
    setBusy(true);
    setMessage(null);
    const creds = { email: email.trim(), password };
    const { data, error } =
      mode === 'sign-in'
        ? await supabase.auth.signInWithPassword(creds)
        : await supabase.auth.signUp(creds);
    setBusy(false);
    if (error) {
      posthog?.capture('auth_failed', { mode, error_code: error.code ?? null, error_status: error.status ?? null });
      posthog?.logger.warn('auth attempt failed', { mode, error_code: error.code ?? null, error_status: error.status ?? null });
      setMessage(error.message);
    } else {
      posthog?.capture(mode === 'sign-up' ? 'sign_up_completed' : 'sign_in_completed', {
        email_confirmation_required: mode === 'sign-up' && !data.session,
      });
      if (mode === 'sign-up' && !data.session) setMessage('Check your email to confirm your account.');
    }
  }

  async function resetPassword() {
    if (!email.trim()) return setMessage('Enter your email first.');
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    if (!error) posthog?.capture('password_reset_requested');
    setMessage(error ? error.message : 'Password reset email sent.');
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.form}>
        <ThemedText type="title">{mode === 'sign-in' ? 'Sign in' : 'Create account'}</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
          value={password}
          onChangeText={setPassword}
        />
        {message && <ThemedText type="small">{message}</ThemedText>}
        <Pressable style={styles.button} onPress={submit} disabled={busy || !email || !password}>
          <ThemedText>{busy ? '...' : mode === 'sign-in' ? 'Sign in' : 'Sign up'}</ThemedText>
        </Pressable>
        <Pressable onPress={() => setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in')}>
          <ThemedText type="small">
            {mode === 'sign-in' ? 'No account? Sign up' : 'Have an account? Sign in'}
          </ThemedText>
        </Pressable>
        {mode === 'sign-in' && (
          <Pressable onPress={resetPassword}>
            <ThemedText type="small">Forgot password?</ThemedText>
          </Pressable>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  form: { width: '100%', maxWidth: MaxContentWidth / 2, padding: Spacing.four, gap: Spacing.three },
  input: { borderWidth: 1, borderColor: '#8885', borderRadius: 8, padding: Spacing.three, color: '#888' },
  button: { alignItems: 'center', padding: Spacing.three, borderRadius: 8, borderWidth: 1, borderColor: '#8885' },
});
