import '@/global.css';

import type { Theme } from 'expo-router';
import { Platform } from 'react-native';

export const RemoraColors = {
  background: '#101827',
  surface: '#1D293B',
  elevated: '#263449',
  accent: '#8BDBCF',
  accentMuted: '#1E3A3A',
  accentText: '#0B1320',
  textPrimary: '#F1F4F7',
  textSecondary: '#94A3B8',
  border: '#334155',
  success: '#34D399',
  successMuted: '#14332B',
  warning: '#FBBF24',
  warningMuted: '#332914',
  danger: '#F87171',
  dangerMuted: '#361B22',
} as const;

/**
 * Backward-compatible color map used by existing Expo template primitives,
 * aligned with Remora's dark-first design tokens.
 */
export const Colors = {
  light: {
    text: RemoraColors.textPrimary,
    background: RemoraColors.background,
    backgroundElement: RemoraColors.surface,
    backgroundSelected: RemoraColors.elevated,
    textSecondary: RemoraColors.textSecondary,
    border: RemoraColors.border,
    accent: RemoraColors.accent,
  },
  dark: {
    text: RemoraColors.textPrimary,
    background: RemoraColors.background,
    backgroundElement: RemoraColors.surface,
    backgroundSelected: RemoraColors.elevated,
    textSecondary: RemoraColors.textSecondary,
    border: RemoraColors.border,
    accent: RemoraColors.accent,
  },
} as const;

export type ThemeColor = keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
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
  xs: 6,
  two: 8,
  sm: 12,
  three: 16,
  md: 20,
  four: 24,
  five: 32,
  six: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
} as const;

export const Typography = {
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600' as const,
    letterSpacing: 1.1,
  },
  hero: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '700' as const,
    letterSpacing: -0.6,
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700' as const,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
  },
  sectionTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as const,
  },
  bodyMedium: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500' as const,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as const,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600' as const,
  },
} as const;

export const NavigationDarkTheme: Theme = {
  dark: true,
  colors: {
    primary: RemoraColors.accent,
    background: RemoraColors.background,
    card: RemoraColors.surface,
    text: RemoraColors.textPrimary,
    border: RemoraColors.border,
    notification: RemoraColors.accent,
  },
  fonts: {
    regular: { fontFamily: Fonts?.sans ?? 'System', fontWeight: '400' },
    medium: { fontFamily: Fonts?.sans ?? 'System', fontWeight: '500' },
    bold: { fontFamily: Fonts?.sans ?? 'System', fontWeight: '700' },
    heavy: { fontFamily: Fonts?.sans ?? 'System', fontWeight: '800' },
  },
};

export const BottomTabInset = Platform.select({ ios: 84, android: 78, web: 76 }) ?? 78;
export const MaxContentWidth = 680;
