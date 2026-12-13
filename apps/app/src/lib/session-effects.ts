import { useEffect, useRef } from 'react';
import { I18nManager, Platform } from 'react-native';

import type { Locale } from '@/lib/i18n';
import { posthog } from '@/lib/posthog';

/** Identify with the stable Supabase user id once known (id only, no email or profile data); reset on sign-out. */
export function useAnalyticsIdentity(userId: string | undefined, authReady: boolean) {
  const identified = useRef<string | null>(null);
  useEffect(() => {
    if (userId) {
      if (identified.current === userId) return;
      identified.current = userId;
      posthog?.identify(userId);
    } else if (authReady && identified.current) {
      identified.current = null;
      posthog?.reset();
    }
  }, [userId, authReady]);
}

/** Analytics run only for users who completed onboarding (consent recorded) or just ticked consent. */
export function useAnalyticsConsent(consented: boolean, authReady: boolean, userId: string | undefined) {
  useEffect(() => {
    if (consented) posthog?.optIn();
    else if (authReady && !userId) posthog?.optOut();
  }, [consented, authReady, userId]);
}

/** Mirror the locale onto the document (web) or the native RTL flag (applies on next launch). */
export function useTextDirection(locale: Locale) {
  const isRTL = locale === 'ar';
  useEffect(() => {
    if (Platform.OS === 'web') {
      document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
      document.documentElement.lang = locale;
    } else if (I18nManager.isRTL !== isRTL) {
      I18nManager.allowRTL(isRTL);
      I18nManager.forceRTL(isRTL);
    }
  }, [isRTL, locale]);
  return isRTL;
}
