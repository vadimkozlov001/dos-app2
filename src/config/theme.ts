export const theme = {
  colors: {
    dark: {
      DEFAULT: '#0D0D0D',
      50: '#1A1A1A',
      100: '#262626',
      200: '#333333',
    },
    gold: {
      DEFAULT: '#FFC107',
      light: '#FFD54F',
      dark: '#FFA000',
    },
    barber: {
      red: '#E53935',
      blue: '#1E88E5',
      gradient: 'linear-gradient(90deg, #E53935 0%, #1E88E5 100%)',
    },
    glass: {
      bg: 'rgba(255, 255, 255, 0.05)',
      bgHover: 'rgba(255, 255, 255, 0.1)',
      border: 'rgba(255, 255, 255, 0.1)',
      borderAccent: 'rgba(255, 193, 7, 0.3)',
    },
    text: {
      primary: '#FFFFFF',
      secondary: 'rgba(255, 255, 255, 0.7)',
      disabled: 'rgba(255, 255, 255, 0.4)',
    },
    success: '#4CAF50',
    error: '#F44336',
  },
  radius: {
    sm: '12px',
    md: '16px',
    lg: '20px',
    xl: '24px',
    '2xl': '28px',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },
  blur: {
    xs: '2px',
    sm: '4px',
    md: '12px',
    lg: '16px',
  },
  typography: {
    h1: { size: '3.5rem', weight: '700', lineHeight: '1.2' },
    h2: { size: '2.5rem', weight: '700', lineHeight: '1.2' },
    h3: { size: '2rem', weight: '600', lineHeight: '1.2' },
    h4: { size: '1.5rem', weight: '600', lineHeight: '1.2' },
    h5: { size: '1.25rem', weight: '600', lineHeight: '1.2' },
    h6: { size: '1rem', weight: '600', lineHeight: '1.2' },
    body: { size: '1rem', weight: '400', lineHeight: '1.5' },
    caption: { size: '0.875rem', weight: '400', lineHeight: '1.5' },
  },
} as const;

export type Theme = typeof theme;
