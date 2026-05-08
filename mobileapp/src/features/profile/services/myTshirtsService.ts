import { apiClient } from '@/core/api/apiClient';

import type { TShirt } from '@/features/dashboard/types';

export async function fetchMyTshirts(): Promise<TShirt[]> {
  const { data } = await apiClient.get<TShirt[]>('/tshirts/my');
  return Array.isArray(data) ? data : [];
}
