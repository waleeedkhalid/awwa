import { Cairo_400Regular, Cairo_500Medium, Cairo_600SemiBold, Cairo_700Bold, useFonts } from '@expo-google-fonts/cairo';
import { DefaultTheme, Stack, ThemeProvider, useGlobalSearchParams, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { PostHogProvider } from 'posthog-react-native';
import { useEffect } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { posthog } from '@/lib/posthog';
import { SessionProvider, useSession } from '@/lib/session';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Cairo_400Regular, Cairo_500Medium, Cairo_600SemiBold, Cairo_700Bold });
  const pathname = usePathname();
  const params = useGlobalSearchParams();

  // Manual screen tracking for expo-router (autocapture of screens is off).
  useEffect(() => {
    posthog?.screen(pathname, params as Record<string, string | string[]>);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!fontsLoaded) return null;

  const appTree = (
    <ThemeProvider value={DefaultTheme}>
      <SessionProvider>
        <AnimatedSplashOverlay />
        <RootNavigator />
      </SessionProvider>
    </ThemeProvider>
  );

  // Skip the provider when PostHog is not configured so the app still boots.
  return posthog ? (
    <PostHogProvider client={posthog} autocapture={{ captureScreens: false, captureTouches: true }}>
      {appTree}
    </PostHogProvider>
  ) : (
    appTree
  );
}

function RootNavigator() {
  const { session, profile, loading } = useSession();
  if (loading) return null;

  const signedIn = !!session;
  const onboarded = !!profile?.onboarding_completed_at;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={signedIn && onboarded}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && !onboarded}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
    </Stack>
  );
}
