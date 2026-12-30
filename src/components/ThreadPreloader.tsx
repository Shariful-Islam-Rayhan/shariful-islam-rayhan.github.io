import React, { useEffect, useState } from 'react';

interface ThreadPreloaderProps {
  onDone?: () => void;
}

export const ThreadPreloader: React.FC<ThreadPreloaderProps> = ({ onDone }) => {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setFading(true), 1350);
    const t2 = window.setTimeout(() => {
      setHidden(true);
      onDone?.();
    }, 1850);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[500] bg-[#050505] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="w-full max-w-md flex flex-col items-center gap-6">
        {/* Flowing Vermilion Signature Thread */}
        <svg
          viewBox="0 0 420 120"
          className="w-full h-24 overflow-visible"
          fill="none"
        >
          <path
            d="M 18 76 C 55 18, 92 108, 134 52 C 165 10, 178 96, 212 58 C 248 18, 265 92, 304 48 C 338 12, 362 78, 404 56"
            stroke="#ff3b12"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-signature"
          />
          <circle
            cx="404"
            cy="56"
            r="4.5"
            fill="#ff3b12"
            className="animate-pulse"
          />
        </svg>

        <div className="font-mono-meta text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#aaa79f] text-center">
          Opening Shariful Islam Rayhan&apos;s Portfolio
        </div>
      </div>
    </div>
  );
};
