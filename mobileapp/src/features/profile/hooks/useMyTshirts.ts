import { useCallback, useEffect, useState } from 'react';

import type { TShirt } from '@/features/dashboard/types';
import { fetchMyTshirts } from '@/features/profile/services/myTshirtsService';

export function useMyTshirts() {
  const [data, setData] = useState<TShirt[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchMyTshirts();
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load your designs');
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const res = await fetchMyTshirts();
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load your designs');
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { data, loading, refreshing, error, refetch, refresh };
}
