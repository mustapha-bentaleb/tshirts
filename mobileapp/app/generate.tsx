import { Redirect } from 'expo-router';
import { useAuth } from '@/core/auth/AuthContext';

import GenerateScreen from '@/features/generate/screens/GenerateScreen';

export default function GenerateRoute() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Redirect href="/(public)/login" />;
  return <GenerateScreen />;
}
