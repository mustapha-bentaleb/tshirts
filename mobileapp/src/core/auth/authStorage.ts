import { deleteSecureItem, getSecureItem, setSecureItem } from '@/core/storage/secureStorage';
import type { User } from '@/core/auth/types';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

async function safeJsonParse<T>(raw: string | null): Promise<T | null> {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export const authStorage = {
  async getToken() {
    return getSecureItem(TOKEN_KEY);
  },
  async getUser() {
    const raw = await getSecureItem(USER_KEY);
    return safeJsonParse<User>(raw);
  },
  async setUser(user: User) {
    await setSecureItem(USER_KEY, JSON.stringify(user));
  },
  async setSession(token: string, user: User) {
    await setSecureItem(TOKEN_KEY, token);
    await setSecureItem(USER_KEY, JSON.stringify(user));
  },
  async getSession() {
    const [token, user] = await Promise.all([getSecureItem(TOKEN_KEY), authStorage.getUser()]);
    if (!token || !user) return { token: null, user: null } as const;
    return { token, user } as const;
  },
  async clearSession() {
    await deleteSecureItem(TOKEN_KEY);
    await deleteSecureItem(USER_KEY);
  },
};
