import { Link } from 'expo-router';
import { Button, Text } from 'react-native-paper';

import { Screen } from '@/core/ui/Screen';
import { SectionTitle } from '@/core/ui/SectionTitle';

export default function PublicHomeScreen() {
  return (
    <Screen>
      <SectionTitle>Welcome</SectionTitle>
      <Text style={{ marginBottom: 16 }}>
        This is the mobile client for your existing backend.
      </Text>
      <Link href="/(public)/login" asChild>
        <Button mode="contained">Login</Button>
      </Link>
      <Link href="/(public)/register" asChild>
        <Button mode="outlined" style={{ marginTop: 12 }}>
          Register
        </Button>
      </Link>
    </Screen>
  );
}
