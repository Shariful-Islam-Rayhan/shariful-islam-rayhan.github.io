import React, { useEffect, useState } from 'react';

interface ThreadPreloaderProps {
  onDone?: () => void;
}

export const ThreadPreloader: React.FC<ThreadPreloaderProps> = ({ onDone }) => {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setFading(true), 1750);
    const t2 = window.setTimeout(() => {
      setHidden(true);
      onDone?.();
    }, 2250);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[500] bg-[#050505] flex items-center justify-start overflow-hidden transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      {/* Sweeping cursive calligraphic red signature entering from left edge (exact design.mp4 style) */}
      <svg
        viewBox="0 0 900 320"
        className="w-[92vw] max-w-[780px] h-auto overflow-visible"
        fill="none"
      >
        <path
          d="M -20 185
             C 90 175, 220 118, 330 108
             C 405 102, 430 155, 345 190
             C 245 232, 110 218, 130 165
             C 155 102, 345 78, 415 95
             M 355 56
             C 325 112, 275 182, 240 228
             C 265 180, 320 142, 362 142
             C 392 142, 376 196, 408 194
             C 430 192, 444 156, 464 158
             C 482 160, 462 192, 488 192
             C 508 192, 522 152, 538 156
             C 548 158, 538 228, 514 236
             C 496 242, 502 204, 548 182
             C 578 168, 608 122, 622 104
             C 608 144, 592 192, 592 192
             C 608 164, 634 156, 642 174
             C 648 188, 658 192, 676 176
             C 694 160, 712 156, 718 176
             C 724 194, 742 188, 762 166
             C 776 150, 796 156, 804 178
             C 812 196, 845 180, 882 154"
          stroke="#ff3b12"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-signature"
        />
      </svg>
    </div>
  );
};
