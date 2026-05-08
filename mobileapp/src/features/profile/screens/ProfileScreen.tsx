import { memo, useCallback } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';

import { Screen } from '@/core/ui/Screen';
import { SectionTitle } from '@/core/ui/SectionTitle';
import { useAuth } from '@/core/auth/AuthContext';
import type { TShirt } from '@/features/dashboard/types';
import { JerseyCardWebView } from '@/features/dashboard/components/JerseyCardWebView';
import { useMyTshirts } from '@/features/profile/hooks/useMyTshirts';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { data, loading, refreshing, error, refresh } = useMyTshirts();

  const keyExtractor = useCallback((item: TShirt) => String(item.id), []);

  const renderItem = useCallback(
    ({ item }: { item: TShirt }) => {
      return <JerseyCardWebView tshirt={item} currentUser={user} />;
    },
    [user]
  );

  const ItemSeparator = memo(function ItemSeparator() {
    return <View style={{ height: 12 }} />;
  });

  return (
    <Screen>
      <SectionTitle>Profile</SectionTitle>
      <Text style={{ marginBottom: 16 }}>Username: {user?.username ?? '-'}</Text>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={styles.muted}>Loading your designs...</Text>
        </View>
      ) : error ? (
        <Text style={[styles.muted, { marginBottom: 12 }]}>{error}</Text>
      ) : (
        <FlatList
          data={data}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.listContent}
          removeClippedSubviews
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={7}
          updateCellsBatchingPeriod={40}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => void refresh()} />
          }
          ListEmptyComponent={
            <Text style={styles.muted}>You have no designs yet.</Text>
          }
        />
      )}

      <Button mode="outlined" onPress={() => void logout()}>
        Logout
      </Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 16,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 12,
  },
  muted: {
    color: '#94A3B8',
  },
});
