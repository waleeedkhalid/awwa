/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1E2A16',
    background: '#FFFBE3',
    backgroundElement: '#FFF2A0',
    backgroundSelected: '#EBDE85',
    textSecondary: '#5B6648',
    accent: '#7D9C65',
    accentText: '#1E2A16',
    danger: '#B93636',
    warning: '#FF9C4C',
  },
  dark: {
    text: '#FBF3C4',
    background: '#161C11',
    backgroundElement: '#222B1A',
    backgroundSelected: '#303B25',
    textSecondary: '#B9BA9A',
    accent: '#7D9C65',
    accentText: '#141A0F',
    danger: '#D95B5B',
    warning: '#FF9C4C',
  },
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
