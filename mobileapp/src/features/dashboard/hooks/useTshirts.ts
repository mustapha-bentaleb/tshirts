import { useCallback, useEffect, useMemo, useState } from 'react';
import type { TShirt } from '@/features/dashboard/types';
import { tshirtService } from '@/features/dashboard/services/tshirtService';

type UseTshirtsState = {
  data: TShirt[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  refresh: () => Promise<void>;
};

export function useTshirts(): UseTshirtsState {
  const [data, setData] = useState<TShirt[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setError(null);
    const next = await tshirtService.getAll();
    setData(next);
  }, []);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      await fetch();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, [fetch]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetch();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to refresh');
    } finally {
      setRefreshing(false);
    }
  }, [fetch]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return useMemo(
    () => ({ data, loading, refreshing, error, refetch, refresh }),
    [data, loading, refreshing, error, refetch, refresh]
  );
}
