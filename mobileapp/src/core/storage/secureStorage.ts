import { Platform } from 'react-native';

type SecureStoreModule = {
  setItemAsync: (key: string, value: string) => Promise<void>;
  getItemAsync: (key: string) => Promise<string | null>;
  deleteItemAsync: (key: string) => Promise<void>;
};

let nativeSecureStore: SecureStoreModule | null = null;

async function getNativeSecureStore(): Promise<SecureStoreModule> {
  if (nativeSecureStore) return nativeSecureStore;
  const mod = (await import('expo-secure-store')) as unknown as SecureStoreModule;
  nativeSecureStore = mod;
  return mod;
}

function hasLocalStorage() {
  try {
    return typeof globalThis !== 'undefined' && !!(globalThis as any).localStorage;
  } catch {
    return false;
  }
}

type LocalStorageLike = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
};

function getLocalStorage(): LocalStorageLike | null {
  if (!hasLocalStorage()) return null;
  return (globalThis as any).localStorage as LocalStorageLike;
}

export async function setSecureItem(key: string, value: string) {
  if (Platform.OS === 'web') {
    const ls = getLocalStorage();
    if (ls) ls.setItem(key, value);
    return;
  }

  const SecureStore = await getNativeSecureStore();
  await SecureStore.setItemAsync(key, value);
}

export async function getSecureItem(key: string) {
  if (Platform.OS === 'web') {
    const ls = getLocalStorage();
    if (!ls) return null;
    return ls.getItem(key);
  }

  const SecureStore = await getNativeSecureStore();
  return SecureStore.getItemAsync(key);
}

export async function deleteSecureItem(key: string) {
  if (Platform.OS === 'web') {
    const ls = getLocalStorage();
    if (ls) ls.removeItem(key);
    return;
  }

  const SecureStore = await getNativeSecureStore();
  await SecureStore.deleteItemAsync(key);
}
