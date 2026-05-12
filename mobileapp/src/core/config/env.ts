function readPublicEnv(key: string): string | undefined {
  const v = (typeof process !== 'undefined' && (process as any).env?.[key]) as
    | string
    | undefined;
  if (!v) return undefined;
  const trimmed = v.trim();
  return trimmed.length ? trimmed : undefined;
}

export const env = {
  webRendererUrl: readPublicEnv('EXPO_PUBLIC_WEB_RENDERER_URL'),
  webUrl: readPublicEnv('EXPO_PUBLIC_WEB_URL'),
};
