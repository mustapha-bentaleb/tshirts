import { Link } from 'expo-router';
import { Button, Text } from 'react-native-paper';

import { Screen } from '@/core/ui/Screen';
import { SectionTitle } from '@/core/ui/SectionTitle';

export default function HomeScreen() {
  return (
    <Screen>
      <SectionTitle>Home</SectionTitle>
      <Text style={{ marginBottom: 16 }}>
        Use the tabs to navigate.
      </Text>

      <Link href="/print-on-demand" asChild>
        <Button mode="contained">Print on Demand</Button>
      </Link>

      <Link href="/generate" asChild>
        <Button mode="outlined" style={{ marginTop: 12 }}>
          Generate
        </Button>
      </Link>
    </Screen>
  );
}
