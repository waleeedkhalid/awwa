import Constants from 'expo-constants';
import PostHog from 'posthog-react-native';

// Read the project token from the inlined EXPO_PUBLIC_ env and never construct PostHog
// with a placeholder token when EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN is unset.
const rawProjectToken = process.env.EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN;
const token = rawProjectToken?.trim() || undefined;
const rawHost = process.env.EXPO_PUBLIC_POSTHOG_HOST;
const host = rawHost?.trim() || undefined;

if (!token && __DEV__) {
  console.error(
    'EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN is configured',
  );
}

/**
 * PostHog client instance. `null` when EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN is unset, so call sites
 * import it and use optional chaining: `posthog?.capture(...)`.
 */
export const posthog: PostHog | null = token
  ? new PostHog(token, {
      ...(host ? { host } : {}),
      // Off until the user consents (onboarding step 1) or is already onboarded; see session.tsx.
      defaultOptIn: false,
      captureAppLifecycleEvents: true,
      // Native PostHog log capture. Only lines emitted explicitly via `posthog.logger.*` are
      // exported; the app's existing console output is not captured.
      logs: {
        serviceName: 'awwa-app',
        serviceVersion: Constants.expoConfig?.version,
        environment: __DEV__ ? 'development' : 'production',
      },
      // Global exception autocapture: uncaught JS errors, unhandled promise rejections and
      // console.error (which also surfaces errors caught by React/expo-router error boundaries).
      errorTracking: {
        autocapture: {
          uncaughtExceptions: true,
          unhandledRejections: true,
          console: ['error'],
        },
      },
    })
  : null;

if (posthog && __DEV__) {
  posthog.debug(true);
}
