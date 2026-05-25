import { useEffect, useMemo, useRef, useState } from 'react';

import CardTShirt from '../components/CardTShirt';

function safeParseJson(raw) {
  if (!raw || typeof raw !== 'string') return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getQueryPayload() {
  try {
    const u = new URL(window.location.href);
    const q = u.searchParams.get('payload');
    if (!q) return null;
    const decoded = decodeURIComponent(q);
    return safeParseJson(decoded);
  } catch {
    return null;
  }
}

function getInitialPayload() {
  const w = typeof window !== 'undefined' ? window : undefined;
  const fromWindow = w && w.INITIAL_DATA ? w.INITIAL_DATA : null;
  if (fromWindow && typeof fromWindow === 'object') return fromWindow;
  return getQueryPayload();
}

export default function MobileRenderTshirt() {
  const initial = useMemo(() => getInitialPayload(), []);

  const [tshirt, setTshirt] = useState(initial?.tshirt ?? null);
  const [currentUser, setCurrentUser] = useState(initial?.currentUser ?? null);

  useEffect(() => {
    if (tshirt) return;
    let attempts = 0;
    const tryRead = () => {
      attempts += 1;
      const w = typeof window !== 'undefined' ? window : undefined;
      const next = w && w.INITIAL_DATA && typeof w.INITIAL_DATA === 'object' ? w.INITIAL_DATA : null;
      if (next?.tshirt) {
        setTshirt(next.tshirt);
        setCurrentUser(next.currentUser ?? null);
        return;
      }
      if (attempts < 20) {
        window.setTimeout(tryRead, 50);
      }
    };
    tryRead();
  }, [tshirt]);

  useEffect(() => {
    try {
      window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'RENDER_READY' }));
    } catch {
      // ignore
    }
  }, []);

  const post = (type, payload) => {
    try {
      console.log('[mobile-render] event -> native', { type, ...payload });
      window.ReactNativeWebView?.postMessage(JSON.stringify({ type, ...payload }));
    } catch {
      // ignore
    }
  };

  if (!tshirt) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          background: '#000000',
          color: '#94a3b8',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        }}
      >
        waiting for data…
      </div>
    );
  }

  console.log('[mobile-render] rendering CardTShirt', { tshirtId: tshirt?.id });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#000000',
        padding: 0,
        margin: 0,
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: 0, margin: 0 }}>
        <CardTShirt
          tshirt={tshirt}
          variant="dashboard"
          showLike
          embedded
          currentUser={currentUser}
          onLike={(tshirtId) => post('like', { tshirtId })}
          onComment={(tshirtId) => post('comment', { tshirtId })}
          onOffer={(tshirtId) => post('offer', { tshirtId })}
          onOpen={(tshirtId) => post('open', { tshirtId })}
        />
      </div>
    </div>
  );
}
