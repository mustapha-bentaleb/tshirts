import { memo, useMemo } from 'react';

import {
  Platform,
  StyleSheet,
  View,
} from 'react-native';

import {
  Button,
  Card,
  Chip,
  Text,
} from 'react-native-paper';

import type { TShirt } from '@/features/dashboard/types';

function ColorDot({
  color,
}: {
  color: string;
}) {
  return (
    <View
      style={[
        styles.colorDot,
        {
          backgroundColor: color,
        },
      ]}
    />
  );
}

type Props = {
  item: TShirt;

  /*
    CONTROLE DIMENSIONS
  */
  cardWidth?: number | string;
  cardHeight?: number;

  onLike?: (id: number) => void;
  onComment?: (id: number) => void;
  onOffer?: (id: number) => void;
};

function TShirtPlaceholderCardBase({
  item,
  cardWidth = '95%',
  cardHeight,
  onLike,
  onComment,
  onOffer,
}: Props) {
  const ownerUsername =
    item.owner?.username ?? 'unknown';

  const colors = useMemo(() => {
    return [
      item.mainColor,
      item.secondColor,
      item.collarColor,
      item.insideColor,
    ].filter(Boolean);
  }, [
    item.mainColor,
    item.secondColor,
    item.collarColor,
    item.insideColor,
  ]);

  return (
    <View style={styles.wrapper}>
      <Card
        style={[
          styles.card,
          {
            width: cardWidth,
            minHeight: cardHeight,
          },
        ]}
      >
        <Card.Content style={styles.content}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text
                variant="titleMedium"
                numberOfLines={1}
              >
                {item.sponsor ||
                  'No Sponsor'}
              </Text>

              <Text
                variant="bodySmall"
                style={styles.username}
              >
                @{ownerUsername}
              </Text>
            </View>

            <Chip
              icon={
                item.likedByCurrentUser
                  ? 'heart'
                  : 'heart-outline'
              }
            >
              {item.likesCount}
            </Chip>
          </View>

          <View style={styles.meta}>
            <Text style={styles.metaText}>
              Pattern:{' '}
              {item.pattern || '—'}
            </Text>

            <Text style={styles.metaText}>
              Sponsor:{' '}
              {item.sponsor || '—'}
            </Text>
          </View>

          <View style={styles.colorsContainer}>
            <Text style={styles.colorsLabel}>
              Colors
            </Text>

            <View style={styles.colorsRow}>
              {colors.map(
                (color, index) => (
                  <ColorDot
                    key={index}
                    color={color as string}
                  />
                )
              )}
            </View>
          </View>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button
            compact
            icon="heart-outline"
            onPress={() =>
              onLike?.(item.id)
            }
          >
            Like
          </Button>

          <Button
            compact
            icon="comment-outline"
            onPress={() =>
              onComment?.(item.id)
            }
          >
            Comment
          </Button>

          <Button
            compact
            icon="cash"
            onPress={() =>
              onOffer?.(item.id)
            }
          >
            Offer
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

export const TShirtPlaceholderCard = memo(
  TShirtPlaceholderCardBase
);

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },

  card: {
    borderRadius: 20,
    backgroundColor: '#fdfdfd',

    ...(Platform.OS === 'android'
      ? {
          elevation: 4,
        }
      : {
          shadowColor: '#000',
          shadowOpacity: 0.25,
          shadowRadius: 10,
          shadowOffset: {
            width: 0,
            height: 5,
          },
        }),
  },

  content: {
    paddingVertical: 14,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  username: {
    color: '#94A3B8',
    marginTop: 2,
  },

  meta: {
    marginBottom: 14,
    gap: 4,
  },

  metaText: {
    color: '#CBD5E1',
    fontSize: 13,
  },

  colorsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  colorsLabel: {
    color: '#94A3B8',
    marginRight: 10,
    fontSize: 13,
  },

  colorsRow: {
    flexDirection: 'row',
    gap: 10,
  },

  colorDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#334155',
  },

  actions: {
    justifyContent: 'space-around',
    paddingBottom: 8,
  },
});