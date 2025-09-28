import { colors } from './color';
import { spacing } from './spacing';
import { radius } from './radius';

export type ColorScheme = 'light' | 'dark';

export const makeTheme = (scheme: ColorScheme) => {
  const isDark = scheme === 'dark';
  const base = isDark ? colors.dark : colors.light;

  return {
    scheme,
    colors: {
      ...colors,
      bg: base.bg,
      surface: base.surface,
      text: base.text,
      textMuted: base.textMuted,
      border: base.border,
      // Buttons
      buttonPrimaryBg: colors.secondary,
      buttonPrimaryText: '#FFFFFF',
      buttonSecondaryBorder: colors.secondary,
      buttonSecondaryText: colors.secondary,
    },
    spacing,
    radius,
    shadow: isDark
      ? { card: { shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 6, elevation: 3 } }
      : { card: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 } },
  } as const;
};

export type AppTheme = ReturnType<typeof makeTheme>;