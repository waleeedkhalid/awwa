import type { Session } from '@supabase/supabase-js';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { I18nManager, Platform } from 'react-native';

import { translate, type Locale, type StringKey } from '@/lib/i18n';
import { posthog } from '@/lib/posthog';
import { supabase } from '@/lib/supabase';

type Profile = { locale: Locale; onboarding_completed_at: string | null };

type SessionState = {
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  locale: Locale;
  isRTL: boolean;
  setLocale: (l: Locale) => Promise<void>;
  refreshProfile: () => Promise<void>;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
};

const SessionContext = createContext<SessionState | null>(null);

export function useSession() {
  const value = use(SessionContext);
  if (!value) throw new Error('useSession must be used inside <SessionProvider />');
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [locale, setLocaleState] = useState<Locale>('en');
  const [profileAttempt, setProfileAttempt] = useState(0);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;

  // Identify with the stable Supabase user id once the user is known; reset on sign-out.
  const identifiedUserId = useRef<string | null>(null);
  useEffect(() => {
    if (userId) {
      if (identifiedUserId.current === userId) return;
      identifiedUserId.current = userId;
      posthog?.identify(userId); // id only: no email, no profile data
    } else if (authReady && identifiedUserId.current) {
      identifiedUserId.current = null;
      posthog?.reset();
    }
  }, [userId, authReady]);

  const refreshProfile = useCallback(async () => {
    if (!userId) return;
    const { data } = await supabase
      .from('profiles')
      .select('locale, onboarding_completed_at')
      .eq('id', userId)
      .single();
    if (data) {
      setProfile(data);
      setLocaleState(data.locale);
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    let alive = true;
    let retry: ReturnType<typeof setTimeout> | undefined;
    supabase
      .from('profiles')
      .select('locale, onboarding_completed_at')
      .eq('id', userId)
      .single()
      .then(({ data }) => {
        if (!alive) return;
        if (!data) {
          // Don't treat a failed fetch as "not onboarded": retry instead of showing onboarding.
          retry = setTimeout(() => setProfileAttempt((a) => a + 1), 3000);
          return;
        }
        setProfile(data);
        setLocaleState(data.locale);
        setProfileUserId(userId);
      });
    return () => {
      alive = false;
      clearTimeout(retry);
    };
  }, [userId, profileAttempt]);

  const profileReady = !userId || profileUserId === userId;
  const currentProfile = userId ? profile : null;

  // Analytics only run for users who completed onboarding (consent recorded) or just ticked consent.
  const consented = !!currentProfile?.onboarding_completed_at;
  useEffect(() => {
    if (consented) posthog?.optIn();
    else if (authReady && !userId) posthog?.optOut();
  }, [consented, authReady, userId]);

  const isRTL = locale === 'ar';
  useEffect(() => {
    if (Platform.OS === 'web') {
      document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
      document.documentElement.lang = locale;
    } else if (I18nManager.isRTL !== isRTL) {
      I18nManager.allowRTL(isRTL);
      I18nManager.forceRTL(isRTL); // applies on next app launch
    }
  }, [isRTL, locale]);

  const setLocale = useCallback(
    async (l: Locale) => {
      if (l === locale) return;
      setLocaleState(l);
      posthog?.capture('language_changed', { locale: l, signed_in: !!userId });
      if (userId) await supabase.from('profiles').update({ locale: l }).eq('id', userId);
    },
    [userId, locale],
  );

  const value = useMemo<SessionState>(
    () => ({
      session,
      profile: currentProfile,
      loading: !authReady || !profileReady,
      locale,
      isRTL,
      setLocale,
      refreshProfile,
      t: (key, vars) => translate(locale, key, vars),
    }),
    [session, currentProfile, authReady, profileReady, locale, isRTL, setLocale, refreshProfile],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
