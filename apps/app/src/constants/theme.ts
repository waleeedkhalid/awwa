/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform, StyleSheet } from 'react-native';

// Layer 1: primitives (raw values). Layer 2: semantic roles below. Screens only use roles, never hex.
const palette = {
  cream: '#FFFBE3',
  butter: '#FFF2A0',
  butterDeep: '#EBDE85',
  sage: '#7D9C65',
  pine: '#4A6B36',
  sageWash: '#E6EFD6',
  forest: '#1E2A16',
  moss: '#5B6648',
  white: '#FFFFFF',
  red: '#B93636',
  orange: '#FF9C4C',
} as const;

export const Colors = {
  light: {
    text: palette.forest,
    background: palette.cream,
    backgroundElement: palette.butter,
    backgroundSelected: palette.butterDeep,
    textSecondary: palette.moss,
    accent: palette.sage,
    accentText: palette.forest,
    danger: palette.red,
    warning: palette.orange,
  },
  dark: {
    text: '#FBF3C4',
    background: '#161C11',
    backgroundElement: '#222B1A',
    backgroundSelected: '#303B25',
    textSecondary: '#B9BA9A',
    accent: palette.sage,
    accentText: '#141A0F',
    danger: '#D95B5B',
    warning: palette.orange,
  },
} as const;

/** Marketing surfaces: always light and warm, whatever the system theme. */
export const Marketing = {
  page: palette.cream,
  panel: palette.sageWash,
  card: palette.white,
  tile: palette.butter,
  ink: palette.forest,
  inkSoft: palette.moss,
  accent: palette.sage,
  onAccent: palette.forest,
  /** Accent used as text colour: darker sage, readable on cream. */
  accentInk: palette.pine,
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
/** Web top nav floats over the page; keep content clear of it. */
export const TopNavInset = Platform.OS === 'web' ? 72 : 0;

// Cairo covers Arabic and Latin. RN needs one family name per weight.
const cairoByWeight: Record<string, string> = {
  '400': 'Cairo_400Regular',
  '500': 'Cairo_500Medium',
  '600': 'Cairo_600SemiBold',
  '700': 'Cairo_700Bold',
};
export function cairo(style: unknown) {
  const w = String((StyleSheet.flatten(style as never) as { fontWeight?: string | number } | undefined)?.fontWeight ?? 500);
  return { fontFamily: cairoByWeight[w] ?? (Number(w) >= 700 ? cairoByWeight['700'] : cairoByWeight['500']), fontWeight: undefined };
}
