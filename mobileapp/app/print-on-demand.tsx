import { Redirect } from 'expo-router';
import { useAuth } from '@/core/auth/AuthContext';

import PrintOnDemandScreen from '@/features/printOnDemand/screens/PrintOnDemandScreen';

export default function PrintOnDemandRoute() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Redirect href="/(public)/login" />;
  return <PrintOnDemandScreen />;
}
