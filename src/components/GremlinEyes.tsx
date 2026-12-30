import React, { useEffect, useState } from 'react';

interface GremlinEyesProps {
  size?: 'sm' | 'lg';
  animated?: boolean;
  className?: string;
}

export const GremlinEyes: React.FC<GremlinEyesProps> = ({
  size = 'lg',
  animated = true,
  className = '',
}) => {
  const [look, setLook] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      setLook({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const isSmall = size === 'sm';
  const px = isSmall ? 18 : 42;
  const maxShift = isSmall ? 1.5 : 3.5;

  return (
    <span
      className={`inline-flex items-end ${isSmall ? 'gap-1' : 'gap-2.5 sm:gap-3.5'} select-none ${className}`}
      aria-hidden="true"
    >
      {/* 1. Pink Cyclops Eye */}
      <span
        style={{ width: px, height: px }}
        className={`relative rounded-full bg-[#ec008c] flex items-center justify-center shrink-0 shadow-sm ${
          animated ? 'dot-bounce-1' : ''
        }`}
      >
        <span
          style={{
            width: px * 0.44,
            height: px * 0.44,
          }}
          className="rounded-full bg-white flex items-center justify-center"
        >
          <span
            style={{
              width: px * 0.22,
              height: px * 0.22,
              transform: `translate(${look.x * maxShift}px, ${look.y * maxShift}px)`,
            }}
            className="rounded-full bg-[#0b0b0c] transition-transform duration-75"
          />
        </span>
      </span>

      {/* 2. Yellow Twin-Eyed Dot */}
      <span
        style={{ width: px, height: px }}
        className={`relative rounded-full bg-[#f5d800] flex items-center justify-center gap-[2px] shrink-0 shadow-sm ${
          animated ? 'dot-bounce-2' : ''
        }`}
      >
        {[0, 1].map((eye) => (
          <span
            key={eye}
            style={{ width: px * 0.3, height: px * 0.34 }}
            className="rounded-full bg-white flex items-center justify-center"
          >
            <span
              style={{
                width: px * 0.14,
                height: px * 0.14,
                transform: `translate(${look.x * (maxShift * 0.7)}px, ${look.y * (maxShift * 0.7)}px)`,
              }}
              className="rounded-full bg-[#0b0b0c] transition-transform duration-75"
            />
          </span>
        ))}
      </span>

      {/* 3. Cyan Wide-Eyed Dot */}
      <span
        style={{ width: px, height: px }}
        className={`relative rounded-full bg-[#2bb6e8] flex items-center justify-center shrink-0 shadow-sm ${
          animated ? 'dot-bounce-3' : ''
        }`}
      >
        <span
          style={{
            width: px * 0.46,
            height: px * 0.46,
          }}
          className="rounded-full bg-white flex items-center justify-center"
        >
          <span
            style={{
              width: px * 0.22,
              height: px * 0.22,
              transform: `translate(${look.x * maxShift}px, ${look.y * maxShift}px)`,
            }}
            className="rounded-full bg-[#0b0b0c] transition-transform duration-75"
          />
        </span>
      </span>
    </span>
  );
};
