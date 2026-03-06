export const Colors = {
  // Core palette - warm, cultural, premium
  saffron: '#f4a435',
  turmeric: '#e8891a',
  chili: '#e03e2d',
  herb: '#5a9e6f',
  sky: '#4a90c4',
  cream: '#f5ede0',

  // Dark backgrounds
  bg: '#0d0b08',
  surface: '#141210',
  card: '#1a1714',
  border: '#2a2520',

  // Text
  text: '#ede6db',
  textDim: '#a09890',
  muted: '#7a6e65',

  // Semantic
  error: '#e03e2d',
  success: '#5a9e6f',
  warning: '#f4a435',

  // Light mode
  light: {
    bg: '#faf8f5',
    surface: '#ffffff',
    card: '#f5ede0',
    border: '#e8e0d5',
    text: '#1a1210',
    textDim: '#5a4a3a',
    muted: '#9a8a7a',
  },

  // Gradients (as arrays for expo-linear-gradient)
  gradients: {
    saffron: ['#f4a435', '#e8891a'] as [string, string],
    chili: ['#e03e2d', '#c42e1f'] as [string, string],
    hero: ['rgba(13,11,8,0)', 'rgba(13,11,8,0.8)', '#0d0b08'] as [string, string, string],
    card: ['rgba(26,23,20,0)', 'rgba(26,23,20,0.95)'] as [string, string],
    warm: ['#f4a435', '#e03e2d'] as [string, string],
    cool: ['#4a90c4', '#5a9e6f'] as [string, string],
  },
} as const;

export const Typography = {
  // Display — serif, expressive
  display: {
    '2xl': { fontFamily: 'PlayfairDisplay_900Black', fontSize: 40, lineHeight: 48 },
    xl: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 32, lineHeight: 40 },
    lg: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 26, lineHeight: 34 },
  },
  // Headlines — sans, bold
  heading: {
    xl: { fontFamily: 'DMSans_600SemiBold', fontSize: 22, lineHeight: 28 },
    lg: { fontFamily: 'DMSans_600SemiBold', fontSize: 18, lineHeight: 24 },
    md: { fontFamily: 'DMSans_600SemiBold', fontSize: 16, lineHeight: 22 },
    sm: { fontFamily: 'DMSans_500Medium', fontSize: 14, lineHeight: 20 },
  },
  // Body
  body: {
    lg: { fontFamily: 'DMSans_400Regular', fontSize: 16, lineHeight: 24 },
    md: { fontFamily: 'DMSans_400Regular', fontSize: 14, lineHeight: 22 },
    sm: { fontFamily: 'DMSans_400Regular', fontSize: 12, lineHeight: 18 },
  },
  // Labels
  label: {
    lg: { fontFamily: 'DMSans_500Medium', fontSize: 14, lineHeight: 20 },
    md: { fontFamily: 'DMSans_500Medium', fontSize: 12, lineHeight: 16 },
    sm: { fontFamily: 'DMSans_500Medium', fontSize: 10, lineHeight: 14, letterSpacing: 0.5 },
  },
  // Mono
  mono: {
    md: { fontFamily: 'DMSans_400Regular', fontSize: 13, lineHeight: 20 },
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#f4a435',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;
