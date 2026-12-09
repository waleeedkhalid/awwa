import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Database } from '@awwa/shared';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;
if (!url || !key) {
  throw new Error('Missing EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_KEY (see apps/app/.env.example)');
}

// Expo Router renders web routes in Node first, where AsyncStorage's web shim needs `window`.
const server = Platform.OS === 'web' && typeof window === 'undefined';

export const supabase = createClient<Database>(url, key, {
  auth: {
    storage: server ? undefined : AsyncStorage,
    autoRefreshToken: !server,
    persistSession: !server,
    detectSessionInUrl: Platform.OS === 'web',
  },
});

// Native has no tab visibility: refresh tokens only while the app is foregrounded.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
