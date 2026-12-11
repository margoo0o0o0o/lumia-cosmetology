import { useEffect, useState } from 'react';

export function canAnimate() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// возвращает true, когда блок впервые попал в экран.
export function useInView(ref) {
  const [inView, setInView] = useState(() => !canAnimate());

  useEffect(() => {
    const node = ref.current;
    if (inView || !node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, [ref, inView]);

  return inView;
}
