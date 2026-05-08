import { memo, useMemo } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Button, Card, Chip, Text } from 'react-native-paper';

import type { TShirt } from '@/features/dashboard/types';

function ColorDot({ color }: { color: string }) {
  return <View style={[styles.dot, { backgroundColor: color }]} />;
}

type Props = {
  item: TShirt;
  onLike?: (id: number) => void;
  onComment?: (id: number) => void;
  onOffer?: (id: number) => void;
};

function TShirtPlaceholderCardBase({ item, onLike, onComment, onOffer }: Props) {
  const ownerUsername = item.owner?.username ?? 'Unknown';

  const colors = useMemo(() => {
    const entries = [
      { slot: 'main', value: item.mainColor },
      { slot: 'second', value: item.secondColor },
      { slot: 'collar', value: item.collarColor },
      { slot: 'inside', value: item.insideColor },
    ]
      .map((x, index) => ({ id: `${x.slot}-${index}`, value: x.value }))
      .filter(
        (x): x is { id: string; value: string } =>
          typeof x.value === 'string' && x.value.trim().length > 0
      )
      .slice(0, 4);
    return entries;
  }, [item.mainColor, item.secondColor, item.collarColor, item.insideColor]);

  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" numberOfLines={1}>
              {item.sponsor ?? 'No sponsor'}
            </Text>
            <Text variant="bodySmall" style={styles.muted} numberOfLines={1}>
              by {ownerUsername}
            </Text>
          </View>

          <Chip icon={item.likedByCurrentUser ? 'heart' : 'heart-outline'}>
            {item.likesCount}
          </Chip>
        </View>

        <View style={styles.metaRow}>
          <Text variant="bodySmall" style={styles.muted}>
            Pattern: {item.pattern ?? '—'}
          </Text>
          <Text variant="bodySmall" style={styles.muted}>
            Sponsor: {item.sponsor ?? '—'}
          </Text>
        </View>

        <View style={styles.colorsRow}>
          <Text variant="labelSmall" style={[styles.muted, { marginRight: 8 }]}>
            Colors
          </Text>
          {colors.length === 0 ? (
            <Text variant="bodySmall" style={styles.muted}>
              —
            </Text>
          ) : (
            <View style={styles.dotsRow}>
              {colors.map((c) => (
                <ColorDot key={c.id} color={c.value} />
              ))}
            </View>
          )}
        </View>
      </Card.Content>

      <Card.Actions style={styles.actions}>
        <Button icon="heart-outline" onPress={() => onLike?.(item.id)}>
          Like
        </Button>
        <Button icon="comment-outline" onPress={() => onComment?.(item.id)}>
          Comment
        </Button>
        <Button icon="hand-coin-outline" onPress={() => onOffer?.(item.id)}>
          Offer
        </Button>
      </Card.Actions>
    </Card>
  );
}

export const TShirtPlaceholderCard = memo(TShirtPlaceholderCardBase);

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: '#0F172A',
    ...(Platform.OS === 'web'
      ? ({ boxShadow: '0px 10px 30px rgba(0,0,0,0.35)' } as any)
      : { elevation: 3 }),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 10,
  },
  colorsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#26324D',
  },
  actions: {
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  muted: {
    color: '#94A3B8',
  },
});
