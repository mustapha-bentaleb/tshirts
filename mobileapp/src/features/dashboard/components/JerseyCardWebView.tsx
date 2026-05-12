import { memo, useMemo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import WebView, { type WebViewMessageEvent } from 'react-native-webview';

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
  onLike?: (tshirtId: number) => void;
  onComment?: (tshirtId: number) => void;
  onOffer?: (tshirtId: number) => void;
  onOpen?: (tshirtId: number) => void;
  height?: number;
};

function safeParseEvent(raw: string): RendererEvent | null {
  try {
    const data = JSON.parse(raw) as RendererEvent;
    if (!data || typeof (data as any).type !== 'string') return null;
    return data;
  } catch {
    return null;
  }
}

function escapeForInjectedJs(json: string) {
  return json.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$');
}

function buildInjectedSetInitialData(tshirt: TShirt, currentUser: User | null) {
  const payload = JSON.stringify({ tshirt, currentUser });
  const safe = escapeForInjectedJs(payload);
  return `
    (function () {
      try {
        window.INITIAL_DATA = JSON.parse(\`${safe}\`);
      } catch (e) {
        window.INITIAL_DATA = null;
      }
      true;
    })();
  `;
}

function JerseyCardWebViewBase({
  tshirt,
  currentUser,
  onLike,
  onComment,
  onOffer,
  onOpen,
  height = 420,
}: Props) {
  const uri = useMemo(() => {
    const base = getWebAppUrl();
    return `${base}/mobile-render/tshirt`;
  }, []);

  const injectedBeforeLoad = useMemo(
    () => buildInjectedSetInitialData(tshirt, currentUser),
    [tshirt, currentUser]
  );

  const onMessage = useCallback(
    (e: WebViewMessageEvent) => {
      const raw = e.nativeEvent.data;
      const msg = safeParseEvent(raw);
      if (!msg) return;

      if (msg.type === 'RENDER_READY') return;

      if (msg.type === 'like') onLike?.(msg.tshirtId);
      if (msg.type === 'comment') onComment?.(msg.tshirtId);
      if (msg.type === 'offer') onOffer?.(msg.tshirtId);
      if (msg.type === 'open') onOpen?.(msg.tshirtId);
    },
    [onLike, onComment, onOffer, onOpen]
  );

  return (
    <View style={[styles.container, { height }]}>
      <WebView
        source={{ uri }}
        onMessage={onMessage}
        injectedJavaScriptBeforeContentLoaded={injectedBeforeLoad}
        injectedJavaScript={injectedBeforeLoad}
        onError={(e) => {
          try {
            console.log('[JerseyCardWebView] onError', e.nativeEvent);
          } catch {
            // ignore
          }
        }}
        onHttpError={(e) => {
          try {
            console.log('[JerseyCardWebView] onHttpError', e.nativeEvent);
          } catch {
            // ignore
          }
        }}
        onLoadEnd={() => {
          console.log('[JerseyCardWebView] onLoadEnd', { uri });
        }}
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={['*']}
        allowsInlineMediaPlayback
        allowsBackForwardNavigationGestures={false}
        setSupportMultipleWindows={false}
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={styles.web}
        androidLayerType="hardware"
        mixedContentMode="always"
      />
    </View>
  );
}

export const JerseyCardWebView = memo(
  JerseyCardWebViewBase,
  (prev, next) =>
    prev.tshirt.id === next.tshirt.id &&
    prev.tshirt.likesCount === next.tshirt.likesCount &&
    prev.tshirt.likedByCurrentUser === next.tshirt.likedByCurrentUser &&
    prev.currentUser?.id === next.currentUser?.id &&
    prev.height === next.height
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#18243B',
  },
  web: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
