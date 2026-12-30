import React, { useEffect, useState } from 'react';

export const CurtainPreloader: React.FC = () => {
  const [lifted, setLifted] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLifted(true), 650);
    const t2 = window.setTimeout(() => setGone(true), 1550);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className="fixed inset-0 z-[500] bg-[#0b0b0c] flex flex-col justify-end px-6 sm:px-10 pb-8 sm:pb-12 select-none pointer-events-none"
      style={{
        transform: lifted ? 'translateY(-100%)' : 'translateY(0%)',
        transition: 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)',
      }}
      aria-hidden="true"
    >
      <div className="font-display text-[13vw] sm:text-[10.5vw] uppercase text-[#202024] leading-[0.85] tracking-[-0.05em] truncate">
        SHARIFUL RAYHAN
      </div>
    </div>
  );
};
