export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: {
    primary: string;
    secondary: string;
  };
  border: string;
  hover: string;
}

export interface Theme {
  name: string;
  colors: ThemeColors;
}

export const lightTheme: Theme = {
  name: 'light',
  colors: {
    primary: '#646cff',
    secondary: '#535bf2',
    background: '#ffffff',
    surface: '#f9f9f9',
    text: {
      primary: '#213547',
      secondary: '#666666',
    },
    border: '#ddd',
    hover: '#747bff',
  },
};

export const darkTheme: Theme = {
  name: 'dark',
  colors: {
    primary: '#646cff',
    secondary: '#535bf2',
    background: '#242424',
    surface: '#1a1a1a',
    text: {
      primary: 'rgba(255, 255, 255, 0.87)',
      secondary: 'rgba(255, 255, 255, 0.6)',
    },
    border: '#444',
    hover: '#535bf2',
  },
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

export type ThemeName = keyof typeof themes;