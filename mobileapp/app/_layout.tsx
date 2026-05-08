import 'react-native-gesture-handler';
import 'react-native-reanimated';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { useMemo } from 'react';

import { AuthProvider } from '@/core/auth/AuthContext';
import { createAppTheme } from '@/core/theme/theme';

export default function RootLayout() {
  const theme = useMemo(() => createAppTheme(), []);

  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </AuthProvider>
    </PaperProvider>
  );
}
