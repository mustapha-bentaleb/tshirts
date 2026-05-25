import 'react-native-gesture-handler';
import 'react-native-reanimated';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

import { AuthProvider } from '@/core/auth/AuthContext';
import { createAppTheme } from '@/core/theme/theme';

/**
 * ✅ ERRORBOUNDARY PERSONNALISÉ
 * Capture les erreurs React et les affiche clairement pour le débogage
 */
class ErrorBoundaryComponent extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('🚨 ErrorBoundary caught error:', error);
    console.error('📍 Component stack:', errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>❌ Une erreur est survenue</Text>
          <ScrollView style={styles.errorScroll}>
            <Text style={styles.errorText}>
              {this.state.error?.toString?.() || 'Erreur inconnue'}
            </Text>
            <Text style={styles.errorStack}>
              {this.state.error?.stack?.toString?.() || ''}
            </Text>
          </ScrollView>
        </View>
      );
    }

    return this.props.children;
  }
}

export default function RootLayout() {
  const theme = useMemo(() => {
    try {
      return createAppTheme();
    } catch (e) {
      console.error('❌ Erreur dans createAppTheme:', e);
      throw e;
    }
  }, []);

  return (
    <ErrorBoundaryComponent>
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
    </ErrorBoundaryComponent>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 16,
    justifyContent: 'center',
  },
  errorTitle: {
    color: '#ff4444',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  errorScroll: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    borderRadius: 8,
    padding: 12,
  },
  errorText: {
    color: '#ffaa00',
    fontSize: 14,
    fontFamily: 'monospace',
  },
  errorStack: {
    color: '#888888',
    fontSize: 12,
    marginTop: 12,
    fontFamily: 'monospace',
  },
});
