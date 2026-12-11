import { useRouter } from 'expo-router';

import { Chip } from '@/components/chip';
import { useSession } from '@/lib/session';

// Tab screens: Back returns to the dashboard (the home tab) when there is no history.
export function BackButton() {
  const router = useRouter();
  const { t, locale } = useSession();
  return <Chip label={`${locale === 'ar' ? '›' : '‹'} ${t('back')}`} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />;
}
