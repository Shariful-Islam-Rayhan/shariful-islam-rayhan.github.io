import React, { useEffect, useRef, useState } from 'react';

interface ScrollPathProps {
  d: string;
  progress: number; // 0..1
  strokeWidth?: number;
  showTip?: boolean;
  tipRadius?: number;
  className?: string;
}

export const ScrollPath: React.FC<ScrollPathProps> = ({
  d,
  progress,
  strokeWidth = 1.85,
  showTip = true,
  tipRadius = 4,
  className = '',
}) => {
  const pathRef = useRef<SVGPathElement>(null);
  const [length, setLength] = useState(1);
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const total = el.getTotalLength();
    setLength(total);
  }, [d]);

  useEffect(() => {
    const el = pathRef.current;
    if (!el || length <= 1) return;
    const clamped = Math.min(1, Math.max(0, progress));
    try {
      const pt = el.getPointAtLength(length * clamped);
      setTip({ x: pt.x, y: pt.y });
    } catch {
      // ignore if hidden
    }
  }, [progress, length]);

  const clamped = Math.min(1, Math.max(0, progress));
  const offset = length * (1 - clamped);

  return (
    <>
      <path
        ref={pathRef}
        d={d}
        stroke="#ff3b12"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className={className}
        style={{
          strokeDasharray: length,
          strokeDashoffset: offset,
          transition: 'stroke-dashoffset 45ms linear',
        }}
      />
      {showTip && tip && clamped > 0.01 && clamped < 0.995 && (
        <circle cx={tip.x} cy={tip.y} r={tipRadius} fill="#ff3b12" />
      )}
    </>
  );
};
