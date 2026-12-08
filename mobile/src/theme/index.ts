// Design tokens taken from the "PG NET Mobile App" design.
export const colors = {
  navy: '#0F2A3D',
  navySoft: '#1D4357',
  teal: '#0EA5A4',
  tealDark: '#08706F',
  tealLight: '#E6F6F5',
  tealBright: '#7FE3DF',
  amber: '#FFB547',
  amberDark: '#E89A1C',
  amberLight: '#FFF3DF',
  amberText: '#6B4A10',
  red: '#C9302C',
  white: '#FFFFFF',
  surface: '#F3F7F8',
  mapBg: '#E9EEF4',
  border: '#E1E9EC',
  muted: '#5B6F7C',
  mutedLight: '#9FB3BF',
  dot: '#C9D6DD',
};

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
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
};

/** Horizontal page gutter used on every screen. */
export const GUTTER = 20;

export const shadow = {
  shadowColor: '#0F2A3D',
  shadowOpacity: 0.14,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 4 },
  elevation: 4,
};
