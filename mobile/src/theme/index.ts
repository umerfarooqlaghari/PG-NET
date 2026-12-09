// Design tokens for the PG NET redesign (deck palette: navy, teal, amber on white).
export const colors = {
  navy: '#0F2A3D',
  navySoft: '#1D4357',
  teal: '#0EA5A4',
  tealDark: '#08706F',
  tealButton: '#087C7B',
  tealLight: '#E6F6F5',
  tealBright: '#7FE3DF',
  amber: '#FFB547',
  amberDark: '#E89A1C',
  amberLight: '#FFF0D6',
  amberText: '#8A5A00',
  amberDeep: '#6B4A10',
  blueLight: '#E7EEF6',
  red: '#D92D2D',
  redDark: '#C9302C',
  redLight: '#FDECEC',
  white: '#FFFFFF',
  surface: '#F1F5F7',
  mapBg: '#E9EEF4',
  border: '#E6EDF0',
  borderStrong: '#E1E9EC',
  muted: '#5B6F7C',
  mutedDark: '#3F5361',
  mutedLight: '#9FB3BF',
  onNavy: '#C9D6DD',
  dot: '#C9D6DD',
};

/** Tinted tile backgrounds with their matching icon colour. */
export const tints = {
  teal: { bg: colors.tealLight, fg: colors.tealDark },
  amber: { bg: colors.amberLight, fg: colors.amberText },
  blue: { bg: colors.blueLight, fg: colors.navySoft },
  red: { bg: colors.redLight, fg: colors.redDark },
};
export type TintName = keyof typeof tints;

export const fonts = {
  400: 'PlusJakartaSans_400Regular',
  500: 'PlusJakartaSans_500Medium',
  600: 'PlusJakartaSans_600SemiBold',
  700: 'PlusJakartaSans_700Bold',
  800: 'PlusJakartaSans_800ExtraBold',
} as const;

export type FontWeight = keyof typeof fonts;

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 22,
  xxl: 26,
  pill: 999,
};

/** Horizontal page gutter used on every screen. */
export const GUTTER = 20;

/** Soft card shadow, paired with a 1px border on white. */
export const shadow = {
  shadowColor: '#0F2A3D',
  shadowOpacity: 0.06,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: 6 },
  elevation: 2,
};

export const shadowStrong = {
  shadowColor: '#0F2A3D',
  shadowOpacity: 0.22,
  shadowRadius: 26,
  shadowOffset: { width: 0, height: 14 },
  elevation: 8,
};

/** White card with the crisp border and soft shadow used across the app. */
export const card = {
  backgroundColor: colors.white,
  borderWidth: 1,
  borderColor: colors.border,
  ...shadow,
};
