import { memo, useCallback } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';

import { Screen } from '@/core/ui/Screen';
import { SectionTitle } from '@/core/ui/SectionTitle';
import { useTshirts } from '@/features/dashboard/hooks/useTshirts';
import type { TShirt } from '@/features/dashboard/types';
import { TShirtPlaceholderCard } from '@/features/dashboard/components/TShirtPlaceholderCard';

const keyExtractor = (item: TShirt) => String(item.id);

const ItemSeparator = memo(function ItemSeparator() {
  return <View style={{ height: 12 }} />;
});

export default function DashboardScreen() {
  const { data, loading, refreshing, error, refetch, refresh } = useTshirts();

  const renderItem = useCallback(({ item }: { item: TShirt }) => {
    return (
      <TShirtPlaceholderCard
        item={item}
        onLike={() => {}}
        onComment={() => {}}
        onOffer={() => {}}
      />
    );
  }, []);

  if (loading) {
    return (
      <Screen>
        <SectionTitle>Dashboard</SectionTitle>
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={styles.muted}>Loading marketplace...</Text>
        </View>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <SectionTitle>Dashboard</SectionTitle>
        <View style={styles.center}>
          <Text style={[styles.muted, { marginBottom: 12 }]}>{error}</Text>
          <Button mode="contained" onPress={() => void refetch()}>
            Retry
          </Button>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <SectionTitle>Dashboard</SectionTitle>

      {data.length === 0 ? (
        <View style={styles.center}>
          <Text style={[styles.muted, { marginBottom: 12 }]}>No designs yet.</Text>
          <Button mode="outlined" onPress={() => void refresh()}>
            Refresh
          </Button>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.listContent}
          removeClippedSubviews
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
          updateCellsBatchingPeriod={40}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => void refresh()} />
          }
          ListHeaderComponent={
            <Text style={[styles.muted, { marginBottom: 12 }]}>
              Sports marketplace feed
            </Text>
          }
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  muted: {
    color: '#94A3B8',
  },
});
