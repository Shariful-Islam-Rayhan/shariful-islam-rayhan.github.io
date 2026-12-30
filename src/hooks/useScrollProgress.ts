import { useEffect, useState, RefObject } from 'react';

/**
 * Returns a smooth 0..1 progress value as the referenced element scrolls
 * from entering the bottom of the viewport to leaving near the top.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  offsetStart = 0.88,
  offsetEnd = 0.12
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * offsetStart;
      const endY = -rect.height + vh * offsetEnd;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, offsetStart, offsetEnd]);

  return progress;
}
