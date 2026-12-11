/**
 * Navy and gold theme for Smart QR Attendance.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0A1128',
    background: '#F8FAFC',
    backgroundElement: '#E8ECF5',
    backgroundSelected: '#D5DBEB',
    textSecondary: '#475569',
  },
  dark: {
    text: '#F8FAFC',
    background: '#0A1128',
    backgroundElement: '#111B3D',
    backgroundSelected: '#1A2750',
    textSecondary: '#94A3B8',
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

export const Palette = {
  navy: '#0A1128',        // main background
  navyLight: '#111B3D',   // cards / surfaces
  primary: '#F5B301',     // gold
  primaryDark: '#C98F00', // pressed gold
  onPrimary: '#0A1128',   // text on gold buttons
  bg: '#0A1128',
  card: '#111B3D',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  border: '#26346B',

  success: '#34D399',
  successBg: '#0F3D32',
  error: '#F87171',
  errorBg: '#4A1D24',
  warning: '#FBBF24',
  warningBg: '#4A3A0F',
  info: '#60A5FA',
  infoBg: '#14284F',
} as const;

export const Shadow = {
  shadowColor: '#000000',
  shadowOpacity: 0.35,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 6,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
