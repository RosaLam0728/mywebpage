import { useEffect, useState } from 'react';

/**
 * Eased count-up animation, started only when `started` becomes true.
 * Respects the user's reduced-motion preference.
 */
export default function useCountUp(target, started, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, target, duration]);

  return value;
}
