import { Platform } from 'react-native';

import Constants from 'expo-constants';

function readPublicEnv(key: string): string | undefined {
  const v = (typeof process !== 'undefined' && (process as any).env?.[key]) as
    | string
    | undefined;
  if (!v) return undefined;
  const trimmed = v.trim();
  return trimmed.length ? trimmed : undefined;
}

function normalizeOriginLike(input: string): string {
  const s = input.trim().replace(/\/+$/, '');
  return s;
}

function inferHostUriFromExpo(): string | undefined {
  return (
    (Constants as any)?.expoConfig?.hostUri ||
    (Constants as any)?.manifest2?.extra?.expoClient?.hostUri ||
    (Constants as any)?.manifest?.hostUri
  );
}

function inferHostnameFromExpoHostUri(): string | undefined {
  const hostUri = inferHostUriFromExpo();
  if (typeof hostUri !== 'string' || !hostUri.length) return undefined;
  const host = hostUri.split(':')[0];
  return host || undefined;
}

function inferExpoTunnelOrigin(): string | undefined {
  const hostUri = inferHostUriFromExpo();
  if (typeof hostUri !== 'string' || !hostUri.length) return undefined;

  const host = hostUri.split(':')[0];
  if (!host) return undefined;

  if (host.endsWith('.exp.direct') || host.endsWith('.exp.host')) {
    return `https://${host}`;
  }

  return undefined;
}

function resolveWebHostname(): string {
  const hostFromExpo = inferHostnameFromExpoHostUri();
  if (hostFromExpo && hostFromExpo !== 'localhost' && hostFromExpo !== '127.0.0.1') {
    return hostFromExpo;
  }

  if (Platform.OS === 'android') return '10.0.2.2';
  return 'localhost';
}

function inferLanOrigin(webPort: string | undefined): string | undefined {
  const hostUri = inferHostUriFromExpo();
  if (typeof hostUri !== 'string' || !hostUri.length) return undefined;

  const host = hostUri.split(':')[0];
  if (!host) return undefined;

  // Avoid returning localhost/127.0.0.1: on a physical device it points to the device itself.
  if (host === 'localhost' || host === '127.0.0.1') return undefined;

  if (!webPort) return undefined;
  const port = webPort.trim();
  if (!port.length) return undefined;

  return `http://${host}:${port}`;
}

export function resolveWebAppUrl(): string {
  const explicit =
    readPublicEnv('EXPO_PUBLIC_WEB_URL') ??
    readPublicEnv('EXPO_PUBLIC_WEB_RENDERER_URL') ??
    readPublicEnv('EXPO_PUBLIC_WEB_APP_URL');
  if (explicit) return normalizeOriginLike(explicit);

  // Expo tunnel (if present). Note: this is the Expo dev server origin; use EXPO_PUBLIC_WEB_URL
  // if you want to point to a deployed web app.
  const tunnel = inferExpoTunnelOrigin();
  if (tunnel) return normalizeOriginLike(tunnel);

  const port = (readPublicEnv('EXPO_PUBLIC_WEB_PORT') || '5173').trim();
  const host = resolveWebHostname();
  return normalizeOriginLike(`http://${host}:${port}`);
}

export function getWebAppUrl(): string {
  return resolveWebAppUrl();
}

function resolveApiHostname(): string {
  // 1) Expo hostUri (best effort):
  // - On LAN device: usually your dev machine LAN IP/hostname.
  // - On tunnel: exp.direct/exp.host domain (backend must be reachable accordingly).
  const hostFromExpo = inferHostnameFromExpoHostUri();
  if (hostFromExpo && hostFromExpo !== 'localhost' && hostFromExpo !== '127.0.0.1') {
    return hostFromExpo;
  }

  // 2) Emulators/simulators:
  // Android emulator: host machine is reachable via 10.0.2.2
  if (Platform.OS === 'android') return '10.0.2.2';

  // iOS simulator: host machine is reachable via localhost
  return 'localhost';
}

export function resolveApiBaseUrl(): string {
  const port = (readPublicEnv('EXPO_PUBLIC_API_PORT') || '8080').trim();
  const host = resolveApiHostname();
  return `http://${host}:${port}/api`;
}

// Backward compatible alias (avoid touching business logic in other modules).
export function getApiBaseUrl(): string {
  return resolveApiBaseUrl();
}
