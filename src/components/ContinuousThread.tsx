import React, { useEffect, useRef, useState } from 'react';

export const ContinuousThread: React.FC = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(1);
  const [progress, setProgress] = useState(0.05);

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
      // Draw cleanly from top of hero down to the contact knot as the page scrolls
      setProgress(Math.min(1, Math.max(0.045, 0.045 + raw * 0.955)));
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
      className="absolute inset-0 w-full h-full pointer-events-none z-[12] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 9000"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
      >
        {/* Document-spanning unbroken vermilion thread crossing every dark/light boundary */}
        <path
          ref={pathRef}
          d="M 110 110
             C 60 340, 420 420, 720 680
             C 1180 1050, 1290 1240, 720 1540
             C 180 1820, 190 2250, 720 2600
             C 1240 2940, 1280 3400, 680 3750
             C 140 4080, 210 4560, 760 4920
             C 1260 5260, 1220 5720, 640 6100
             C 160 6440, 240 6920, 780 7320
             C 1220 7650, 1180 8060, 960 8480
             C 880 8640, 960 8820, 1020 8960"
          stroke="#ff3b12"
          strokeWidth="1.9"
          strokeLinecap="round"
          style={{
            strokeDasharray: pathLength,
            strokeDashoffset: dashOffset,
            transition: 'stroke-dashoffset 70ms linear',
          }}
        />
      </svg>
    </div>
  );
};
