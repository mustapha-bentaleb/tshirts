import { Text } from 'react-native-paper';

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Text variant="headlineSmall" style={{ marginBottom: 12 }}>
      {children}
    </Text>
  );
}
