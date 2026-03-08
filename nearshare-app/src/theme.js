// NearShare theme - matches provided designs exactly
export const colors = {
  primary: '#5048e5',
  primaryLight: '#6467f2',
  backgroundLight: '#f8fafc',
  backgroundDark: '#121121',
  emerald: '#10b981',
  emeraldLight: 'rgba(16, 185, 129, 0.1)',
  slate: {
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  white: '#ffffff',
  red: '#ef4444',
  redLight: 'rgba(239, 68, 68, 0.1)',
};

export const getTheme = (isDark) => ({
  isDark,
  bg: isDark ? colors.backgroundDark : colors.backgroundLight,
  card: isDark ? '#1e293b' : colors.white,
  cardBorder: isDark ? '#334155' : colors.slate[200],
  text: isDark ? '#f1f5f9' : '#0f172a',
  textSecondary: isDark ? colors.slate[400] : colors.slate[500],
  inputBg: isDark ? 'rgba(30, 41, 59, 0.5)' : colors.slate[100],
  primary: colors.primary,
  primaryBg: `rgba(80, 72, 229, ${isDark ? 0.1 : 0.1})`,
  emeraldBg: `rgba(16, 185, 129, ${isDark ? 0.3 : 0.1})`,
  emeraldText: isDark ? '#34d399' : colors.emerald,
});
