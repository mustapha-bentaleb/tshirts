import { Text } from 'react-native-paper';

import { Screen } from '@/core/ui/Screen';
import { SectionTitle } from '@/core/ui/SectionTitle';

export default function AdminScreen() {
  return (
    <Screen>
      <SectionTitle>Admin</SectionTitle>
      <Text>Replicate the web Admin page here (admin-only).</Text>
    </Screen>
  );
}
