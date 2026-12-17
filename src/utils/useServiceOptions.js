import { useEffect, useState } from 'react';
import { SERVICES } from '../data/reviews.js';
import { apiRequest } from './api.js';

const FALLBACK = SERVICES.map(({ id, label }) => ({ id, label }));

export function useServiceOptions() {
  const [options, setOptions] = useState(FALLBACK);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/api/services', { signal: controller.signal })
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) {
          setOptions(list.map((service) => ({ id: service.id, label: service.title })));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return options;
}
