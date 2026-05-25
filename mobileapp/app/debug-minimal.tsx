import { View, Text, StyleSheet, ScrollView } from 'react-native';

/**
 * 🧪 PAGE DE TEST MINIMALE
 * 
 * Accédez via: http://localhost:8081/debug-minimal (en mode web)
 * ou naviguer via l'app si elle charge
 * 
 * Cette page teste si les imports et la configuration de base fonctionnent
 */
export default function DebugMinimal() {
  const testResults = [
    { name: 'React Native chargé', status: '✅' },
    { name: 'Expo Router chargé', status: '✅' },
    { name: 'StyleSheet créé', status: '✅' },
    { name: 'Aucune erreur d\'import', status: '✅' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>🧪 Page de Diagnostic Minimale</Text>
        <Text style={styles.subtitle}>
          Si tu vois cette page, la base fonctionne!
        </Text>

        <View style={styles.testSection}>
          <Text style={styles.sectionTitle}>📋 Tests de Configuration</Text>
          {testResults.map((test, idx) => (
            <View key={idx} style={styles.testRow}>
              <Text style={styles.testStatus}>{test.status}</Text>
              <Text style={styles.testName}>{test.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>ℹ️ Prochaines étapes</Text>
          <Text style={styles.infoText}>
            1. Si cette page affiche correctement:
            {'\n'}   → L'erreur vient du AuthContext ou d'un composant parent
            {'\n\n'}2. Vérifiez les logs Metro (console rouge)
            {'\n\n'}3. Consultez le guide EXPO_DEBUGGING_GUIDE.md
          </Text>
        </View>

        <View style={styles.codeSection}>
          <Text style={styles.codeTitle}>Versions des dépendances critiques:</Text>
          <View style={styles.codeBg}>
            <Text style={styles.code}>Expo: 54.0.34</Text>
            <Text style={styles.code}>React: 19.1.0</Text>
            <Text style={styles.code}>React Native: 0.81.5</Text>
            <Text style={styles.code}>expo-router: 6.0.23</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 24,
  },
  testSection: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginBottom: 12,
  },
  testRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  testStatus: {
    fontSize: 18,
    marginRight: 12,
    minWidth: 30,
  },
  testName: {
    fontSize: 14,
    color: '#E2E8F0',
  },
  infoSection: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#F97316',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F97316',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#CBD5E1',
    lineHeight: 20,
  },
  codeSection: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#38BDF8',
    marginBottom: 8,
  },
  codeBg: {
    backgroundColor: '#0A0E27',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  code: {
    fontSize: 12,
    color: '#94A3B8',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
});
