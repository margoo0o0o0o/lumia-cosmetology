import { useEffect, useRef, useState } from 'react';
import { canAnimate, useInView } from '../../utils/useInView.js';

const DURATION = 1100;

// Число «набегает» от нуля до value, когда блок появился на экране
export default function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [shown, setShown] = useState(() => (canAnimate() ? 0 : value));

  useEffect(() => {
    if (!inView || !canAnimate()) return undefined;

    let frame;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / DURATION, 1);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <b ref={ref}>
      {/* Бегущие цифры скринридеру не нужны, он читает итоговое число */}
      <span aria-hidden="true">{shown}</span>
      <span className="visually-hidden">{value}</span>
    </b>
  );
}
