import { MD3DarkTheme, type MD3Theme } from 'react-native-paper';

export function createAppTheme(): MD3Theme {
  return {
    ...MD3DarkTheme,
    colors: {
      ...MD3DarkTheme.colors,
      primary: '#7C3AED',
      secondary: '#22C55E',
      background: '#0B1220',
      surface: '#0F172A',
      surfaceVariant: '#111C33',
      outline: '#26324D',
    },
  };
}
