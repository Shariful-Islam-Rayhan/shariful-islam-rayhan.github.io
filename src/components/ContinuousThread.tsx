import React, { useEffect, useRef, useState } from 'react';

export const ContinuousThread: React.FC = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(1);
  const [progress, setProgress] = useState(0.06);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const len = el.getTotalLength();
    setPathLength(len);

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const raw = window.scrollY / maxScroll;
      // Keep hero start visible immediately (min 6%), then draw cleanly to 100%
      setProgress(Math.min(1, Math.max(0.06, 0.06 + raw * 0.94)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const dashOffset = pathLength * (1 - progress);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[15] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="none"
        className="w-full h-full opacity-80"
        fill="none"
      >
        {/* Subtle faint guide track */}
        <path
          d="M 118 0 C 90 130, 320 185, 720 265 C 1180 355, 1340 440, 720 535 C 140 625, 190 735, 740 835 C 1180 915, 1080 970, 920 1000"
          stroke="rgba(255, 59, 18, 0.14)"
          strokeWidth="1.25"
        />
        {/* Live scroll-drawn vermilion thread */}
        <path
          ref={pathRef}
          d="M 118 0 C 90 130, 320 185, 720 265 C 1180 355, 1340 440, 720 535 C 140 625, 190 735, 740 835 C 1180 915, 1080 970, 920 1000"
          stroke="#ff3b12"
          strokeWidth="1.8"
          strokeLinecap="round"
          style={{
            strokeDasharray: pathLength,
            strokeDashoffset: dashOffset,
            transition: 'stroke-dashoffset 60ms linear',
          }}
        />
      </svg>
    </div>
  );
};
