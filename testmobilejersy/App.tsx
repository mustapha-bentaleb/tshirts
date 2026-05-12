import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import JerseyViewer from './src/components/JerseyViewer';
import tshirtsJson from './src/data/tshirt.json';
import type { TShirt } from './src/types/tshirt';

export default function App() {
  const [index, setIndex] = useState(0);

  const tshirts = tshirtsJson as unknown as TShirt[];

  const tshirt = useMemo(() => {
    const i = ((index % tshirts.length) + tshirts.length) % tshirts.length;
    return tshirts[i];
  }, [index]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>testmobilejersy</Text>
          <Text style={styles.subtitle}>{tshirt.clubName}</Text>
          <View style={styles.row}>
            <Text style={styles.link} onPress={() => setIndex((v) => v - 1)}>
              Prev
            </Text>
            <Text style={styles.link} onPress={() => setIndex((v) => v + 1)}>
              Next
            </Text>
          </View>
        </View>

        <View style={styles.viewer}>
          <JerseyViewer tshirt={tshirt} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0b1020' },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  subtitle: { color: '#cbd5e1', marginTop: 6 },
  row: { flexDirection: 'row', gap: 18, marginTop: 10 },
  link: { color: '#60a5fa', fontWeight: '600' },
  viewer: { flex: 1 },
});
