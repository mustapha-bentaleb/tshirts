import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { router } from 'expo-router';

import type { User } from '@/core/auth/types';
import { authService } from '@/core/auth/authService';
import { authStorage } from '@/core/auth/authStorage';
import { apiClient } from '@/core/api/apiClient';

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: { username: string; email: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateUser: (partial: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const session = await authStorage.getSession();
      if (mounted) setUser(session.user);
      if (mounted && session.user) {
        router.replace('/(app)/dashboard');
      }
      if (mounted) setLoading(false);
    })();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const id = apiClient.interceptors.response.use(
      (r: any) => r,
      async (err: unknown) => {
        const status = (err as any)?.response?.status as number | undefined;
        if (status === 401) {
          await authStorage.clearSession();
          setUser(null);
          router.replace('/(public)/login');
        }
        return Promise.reject(err);
      }
    );

    return () => {
      apiClient.interceptors.response.eject(id);
    };
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    try {
      setError(null);
      const { token, user: userData } = await authService.login(username, password);
      await authStorage.setSession(token, userData);
      setUser(userData);

      router.replace('/(app)/dashboard');

      return { success: true };
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Login failed';
      setError(msg);
      return { success: false, error: msg };
    }
  }, []);

  const register = useCallback(async (userData: { username: string; email: string; password: string }) => {
    try {
      setError(null);
      const { token, user: newUser } = await authService.register(userData);
      await authStorage.setSession(token, newUser);
      setUser(newUser);
      router.replace('/(app)/dashboard');
      return { success: true };
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Registration failed';
      setError(msg);
      return { success: false, error: msg };
    }
  }, []);

  const logout = useCallback(async () => {
    setError(null);
    await authStorage.clearSession();
    setUser(null);
    router.replace('/(public)/login');
  }, []);

  const updateUser = useCallback((partial: Partial<User>) => {
    setUser((prev: User | null) => {
      if (!prev) return prev;
      const next = { ...prev, ...partial };
      void authStorage.setUser(next);
      return next;
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, error, login, register, logout, updateUser }),
    [user, loading, error, login, register, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
