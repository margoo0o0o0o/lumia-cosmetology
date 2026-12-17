import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from './api.js';


export function useApiList(url) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');

  const load = useCallback(
    async (signal) => {
      setStatus('loading');
      try {
        const data = await apiRequest(url, { signal });
        if (!Array.isArray(data)) throw new Error('Неожиданный ответ сервера');
        setItems(data);
        setStatus('ready');
      } catch (error) {
        if (error.name === 'AbortError') return;
        setStatus('error');
      }
    },
    [url],
  );

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  return { items, setItems, status, reload: () => load() };
}
