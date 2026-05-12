import * as FileSystem from 'expo-file-system/legacy';

const dataUrlCache = new Map<string, string>();
const fileCache = new Map<string, string>();

function guessMimeFromUri(uri: string): string {
  const lower = uri.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'application/octet-stream';
}

export async function uriToDataUrl(uri: string): Promise<string> {
  const cached = dataUrlCache.get(uri);
  if (cached) return cached;

  // If it's already a data URL, keep as-is.
  if (/^data:/i.test(uri)) {
    dataUrlCache.set(uri, uri);
    return uri;
  }

  const mime = guessMimeFromUri(uri);

  // expo-file-system expects a local file path/uri (file://)
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: 'base64',
  });

  const dataUrl = `data:${mime};base64,${base64}`;
  dataUrlCache.set(uri, dataUrl);
  return dataUrl;
}

export async function dataUrlToPngFileUri(dataUrl: string, cacheKey: string): Promise<string> {
  const cached = fileCache.get(cacheKey);
  if (cached) return cached;

  const match = /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i.exec(dataUrl);
  if (!match) return dataUrl;

  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const base64 = match[2];

  const safeKey = cacheKey.replace(/[^a-z0-9_-]/gi, '_');
  const fileUri = `${FileSystem.cacheDirectory}tex_${safeKey}.${ext}`;

  await FileSystem.writeAsStringAsync(fileUri, base64, { encoding: 'base64' });
  fileCache.set(cacheKey, fileUri);
  return fileUri;
}