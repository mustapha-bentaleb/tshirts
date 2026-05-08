import { apiClient } from '@/core/api/apiClient';
import type { AuthResponse, User } from '@/core/auth/types';
import { getApiErrorMessage } from '@/core/api/apiError';

export const authService = {
  async login(username: string, password: string) {
    try {
      const res = await apiClient.post<AuthResponse>('/auth/login', { username, password });
      const { token, ...user } = res.data;
      return { token, user: user as User };
    } catch (e) {
      throw new Error(getApiErrorMessage(e));
    }
  },

  async register(userData: { username: string; email: string; password: string }) {
    try {
      const res = await apiClient.post<AuthResponse>('/auth/register', userData);
      const { token, ...user } = res.data;
      return { token, user: user as User };
    } catch (e) {
      throw new Error(getApiErrorMessage(e));
    }
  },
};
