import { apiClient } from '@/core/api/apiClient';
import { getApiErrorMessage } from '@/core/api/apiError';
import type { TShirt } from '@/features/dashboard/types';

export const tshirtService = {
  async getAll() {
    try {
      const res = await apiClient.get<TShirt[]>('/tshirts/all');
      return res.data;
    } catch (e) {
      throw new Error(getApiErrorMessage(e));
    }
  },
};
