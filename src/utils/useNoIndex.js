import { useEffect } from 'react';

// страницы не должны попадать в поисковую выдачу
export function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);

    return () => meta.remove();
  }, []);
}
