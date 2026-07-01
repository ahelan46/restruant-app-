import { useState, useEffect, useCallback } from 'react';
import { httpClient } from '../lib/authService';

export function usePolling<T>(url: string | null, intervalMs: number = 20000) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!url) {
      setLoading(false);
      return;
    }
    try {
      const response = await httpClient.get(url);
      // Sometimes Django returns a paginated response with a "results" array
      const responseData = response.data.results !== undefined ? response.data.results : response.data;
      setData(responseData);
      setError(null);
    } catch (err: any) {
      console.error(`Failed to fetch from ${url}:`, err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData(); // initial fetch
    
    if (!url) return;
    
    const interval = setInterval(fetchData, intervalMs);
    return () => clearInterval(interval);
  }, [fetchData, intervalMs, url]);

  const mutate = () => fetchData(); // manual refresh

  return { data, loading, error, mutate };
}
