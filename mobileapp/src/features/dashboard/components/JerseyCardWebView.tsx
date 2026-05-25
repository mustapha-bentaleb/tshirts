import {
  memo,
  useMemo,
  useCallback,
  useState,
} from 'react';

import {
  StyleSheet,
  View,
  useWindowDimensions,
  Platform,
} from 'react-native';

import WebView, {
  WebViewMessageEvent,
} from 'react-native-webview';

import type { TShirt } from '@/features/dashboard/types';
import type { User } from '@/core/auth/types';

import { getWebAppUrl } from '@/core/config/urls';

type RendererEvent =
  | { type: 'RENDER_READY' }
  | { type: 'like'; tshirtId: number }
  | { type: 'comment'; tshirtId: number }
  | { type: 'offer'; tshirtId: number }
  | { type: 'open'; tshirtId: number };

type Props = {
  tshirt: TShirt;
  currentUser: User | null;

  /*
    CONTROLE DIMENSIONS
  */
  cardWidth?: number | string;
  cardHeight?: number;

  onLike?: (id: number) => void;
  onComment?: (id: number) => void;
  onOffer?: (id: number) => void;
  onOpen?: (id: number) => void;
};

function safeParseEvent(raw: string) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function buildInjectedData(
  tshirt: TShirt,
  currentUser: User | null
) {
  return `
    window.INITIAL_DATA = ${JSON.stringify({
      tshirt,
      currentUser,
    })};

    setTimeout(() => {
      const height =
        document.body.scrollHeight ||
        document.documentElement.scrollHeight;

      window.ReactNativeWebView.postMessage(
        'HEIGHT:' + height
      );
    }, 500);

    true;
  `;
}

function JerseyCardWebViewBase({
  tshirt,
  currentUser,
  cardWidth = '105%',
  cardHeight,
  onLike,
  onComment,
  onOffer,
  onOpen,
}: Props) {
  const { width } = useWindowDimensions();

  /*
    HAUTEUR PAR DEFAULT
  */
  const defaultHeight =
    cardHeight ?? width * 1.45;

  const [dynamicHeight, setDynamicHeight] =
    useState(defaultHeight);

  const uri = useMemo(() => {
    return `${getWebAppUrl()}/mobile-render/tshirt`;
  }, []);

  const injectedJS = useMemo(() => {
    return buildInjectedData(
      tshirt,
      currentUser
    );
  }, [tshirt, currentUser]);

  const onMessage = useCallback(
    (e: WebViewMessageEvent) => {
      const data = e.nativeEvent.data;

      /*
        HAUTEUR DYNAMIQUE
      */
      if (data.startsWith('HEIGHT:')) {
        const height = Number(
          data.replace('HEIGHT:', '')
        );

        if (!isNaN(height)) {
          setDynamicHeight(height);
        }

        return;
      }

      const msg =
        safeParseEvent(data) as RendererEvent;

      if (!msg) return;

      switch (msg.type) {
        case 'like':
          onLike?.(msg.tshirtId);
          break;

        case 'comment':
          onComment?.(msg.tshirtId);
          break;

        case 'offer':
          onOffer?.(msg.tshirtId);
          break;

        case 'open':
          onOpen?.(msg.tshirtId);
          break;
      }
    },
    [onLike, onComment, onOffer, onOpen]
  );

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.container,
          {
            width: cardWidth,
            height: dynamicHeight,
          },
        ]}
      >
        <WebView
          source={{ uri }}
          onMessage={onMessage}
          injectedJavaScript={injectedJS}
          injectedJavaScriptBeforeContentLoaded={
            injectedJS
          }
          javaScriptEnabled
          domStorageEnabled
          cacheEnabled
          scrollEnabled={false}
          originWhitelist={['*']}
          mixedContentMode="always"
          androidLayerType="hardware"
          automaticallyAdjustContentInsets
          style={styles.webview}
        />
      </View>
    </View>
  );
}

export const JerseyCardWebView = memo(
  JerseyCardWebViewBase
);

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },

  container: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#0F172A',

    ...(Platform.OS === 'android'
      ? {
          elevation: 5,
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

  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});