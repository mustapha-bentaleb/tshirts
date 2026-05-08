import Constants from 'expo-constants';

function readPublicEnv(key: string): string | undefined {
  const v = (typeof process !== 'undefined' && (process as any).env?.[key]) as
    | string
    | undefined;
  if (!v) return undefined;
  const trimmed = v.trim();
  return trimmed.length ? trimmed : undefined;
}

function inferLanHostFromExpo(): string | undefined {
  const hostUri =
    (Constants as any)?.expoConfig?.hostUri ||
    (Constants as any)?.manifest2?.extra?.expoClient?.hostUri ||
    (Constants as any)?.manifest?.hostUri;

  if (typeof hostUri !== 'string' || !hostUri.length) return undefined;

  const host = hostUri.split(':')[0];
  if (!host) return undefined;
  if (host === '127.0.0.1') return undefined;
  if (host.endsWith('.exp.direct')) return undefined;
  if (host.endsWith('.exp.host')) return undefined;

  return host;
}

function getDefaultApiBaseUrl(): string {
  const inferredHost = inferLanHostFromExpo();
  const host = inferredHost ?? '192.168.11.114';
  return `http://${host}:8080/api`;
}

function getDefaultWebRendererUrl(): string {
  return 'http://192.168.11.114:5173';
}

function stripTrailingApi(apiBaseUrl: string): string {
  return apiBaseUrl.replace(/\/?api\/?$/, '');
}

export const env = {
  apiBaseUrl: readPublicEnv('EXPO_PUBLIC_API_BASE_URL') ?? getDefaultApiBaseUrl(),
  webRendererUrl:
    readPublicEnv('EXPO_PUBLIC_WEB_RENDERER_URL') ?? getDefaultWebRendererUrl(),
};
