const sharedStyles = {
  fonts: {
    heading: "'Outfit', sans-serif",
    body: "'Inter', sans-serif"
  },
  borderRadius: {
    sm: '4px',
    md: '6px',
    lg: '10px',
    full: '9999px'
  }
};

export const darkTheme = {
  ...sharedStyles,
  colors: {
    primary: '#04D361',
    primaryHover: '#04B351',
    secondary: '#121214',
    tertiary: '#202024',
    accent: '#8257E5',
    text: '#E1E1E6',
    textSecondary: '#A8A8B3',
    background: '#121214',
    cardBackground: '#202024',
    border: '#323238',
    danger: '#F75A68',
    success: '#04D361'
  },
  shadows: {
    sm: '0 2px 4px rgba(0,0,0,0.1)',
    md: '0 4px 6px rgba(0,0,0,0.3)',
    lg: '0 10px 15px rgba(0,0,0,0.5)',
    primary: '0 0 15px rgba(4, 211, 97, 0.4)',
    accent: '0 0 15px rgba(130, 87, 229, 0.4)'
  }
};

export const lightTheme = {
  ...sharedStyles,
  colors: {
    primary: '#03a64c',
    primaryHover: '#02823a',
    secondary: '#f0f0f5',
    tertiary: '#ffffff',
    accent: '#6b46c1',
    text: '#202024',
    textSecondary: '#6c6c80',
    background: '#f0f0f5',
    cardBackground: '#ffffff',
    border: '#dcdce6',
    danger: '#e02041',
    success: '#03a64c'
  },
  shadows: {
    sm: '0 2px 4px rgba(0,0,0,0.05)',
    md: '0 4px 6px rgba(0,0,0,0.1)',
    lg: '0 10px 15px rgba(0,0,0,0.15)',
    primary: '0 0 15px rgba(3, 166, 76, 0.4)',
    accent: '0 0 15px rgba(107, 70, 193, 0.4)'
  }
};

// Default export for fallback (e.g. initial load)
export const theme = darkTheme;
