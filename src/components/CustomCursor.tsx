import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState<string>('');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>('[data-cursor]');
      setLabel(tagged?.getAttribute('data-cursor') || '');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = label.length > 0;
  const size = hasLabel ? 74 : 28;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[450] flex items-center justify-center rounded-full select-none"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0) scale(${
          pressed ? 0.88 : 1
        })`,
        backgroundColor: hasLabel ? '#ff3b12' : 'transparent',
        border: '1.75px solid #ff3b12',
        transition:
          'width 0.28s cubic-bezier(0.16, 1, 0.3, 1), height 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.22s ease, transform 0.08s linear',
      }}
      aria-hidden="true"
    >
      {hasLabel && (
        <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.12em] text-white text-center px-1">
          {label}
        </span>
      )}
    </div>
  );
};
