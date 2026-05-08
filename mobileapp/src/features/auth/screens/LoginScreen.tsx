import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Button, Card, Divider, Surface, Text, TextInput } from 'react-native-paper';
import { Link } from 'expo-router';

import { Screen } from '@/core/ui/Screen';
import { SectionTitle } from '@/core/ui/SectionTitle';
import { useAuth } from '@/core/auth/AuthContext';

export default function LoginScreen() {
  const { login, error: authError } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async () => {
    setLocalError(null);

    if (!username.trim() || !password) {
      setLocalError('Username and password are required');
      return;
    }

    setLoading(true);
    const res = await login(username, password);
    if (!res.success) setLocalError(res.error ?? 'Login failed');
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: 'padding', android: undefined })}
      style={{ flex: 1 }}
    >
      <Screen>
        <View style={styles.container}>
          <Card style={styles.card} mode="elevated">
            <Card.Content>
              <SectionTitle>Welcome back</SectionTitle>
              <Text style={styles.subtitle}>
                Sign in to continue to the marketplace.
              </Text>

              <View style={{ height: 12 }} />

              <TextInput
                mode="outlined"
                label="Username"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                left={<TextInput.Icon icon="account" />}
                style={styles.input}
              />
              <TextInput
                mode="outlined"
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                left={<TextInput.Icon icon="lock" />}
                right={
                  <TextInput.Icon
                    icon={showPassword ? 'eye-off' : 'eye'}
                    onPress={() => setShowPassword((v) => !v)}
                  />
                }
                style={styles.input}
              />

              {!!(localError || authError) && (
                <Surface style={styles.errorBox} elevation={0}>
                  <Text style={styles.errorText}>{localError ?? authError}</Text>
                </Surface>
              )}

              <Button
                mode="contained"
                onPress={onSubmit}
                loading={loading}
                disabled={loading}
                contentStyle={{ height: 48 }}
                style={{ borderRadius: 12, marginTop: 4 }}
              >
                Sign in
              </Button>

              <View style={{ height: 16 }} />
              <Divider />
              <View style={{ height: 16 }} />

              <Text style={styles.footerText}>
                No account? <Link href="/(public)/register">Create one</Link>
              </Text>
            </Card.Content>
          </Card>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 12,
  },
  card: {
    borderRadius: 20,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#18243B',
  },
  subtitle: {
    color: '#94A3B8',
    marginTop: -6,
  },
  input: {
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  errorBox: {
    backgroundColor: '#2A0F14',
    borderWidth: 1,
    borderColor: '#4C1D24',
    padding: 12,
    borderRadius: 14,
    marginBottom: 12,
  },
  errorText: {
    color: '#FCA5A5',
  },
  footerText: {
    color: '#94A3B8',
    textAlign: 'center',
  },
});
