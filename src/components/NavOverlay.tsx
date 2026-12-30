import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { SectionId } from './PuppetStage';

interface NavOverlayProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenCv: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'works', label: 'WORKS' },
  { id: 'timeline', label: 'JOURNEY' },
  { id: 'about', label: 'REVIEWS' },
  { id: 'contact', label: 'CONTACT' },
];

export const NavOverlay: React.FC<NavOverlayProps> = ({
  activeSection,
  onNavigate,
  onOpenCv,
}) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (id: SectionId) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Minimal Top-Right Morphing Hamburger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        className={`fixed top-5 right-5 sm:top-7 sm:right-7 z-[150] w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
          open
            ? 'bg-white/15 text-white hover:bg-white/25'
            : 'bg-white/85 text-[#1c1c1c] shadow-sm border border-black/10 backdrop-blur-sm hover:scale-105'
        }`}
      >
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <line
            x1="6"
            y1={open ? '16' : '12'}
            x2="26"
            y2={open ? '16' : '12'}
            className="transition-all duration-300 origin-center"
            style={{ transform: open ? 'rotate(45deg)' : 'none', transformOrigin: '16px 16px' }}
          />
          <line
            x1="6"
            y1={open ? '16' : '20'}
            x2="26"
            y2={open ? '16' : '20'}
            className="transition-all duration-300 origin-center"
            style={{ transform: open ? 'rotate(-45deg)' : 'none', transformOrigin: '16px 16px' }}
          />
        </svg>
      </button>

      {/* Subtle Section Progress Dots (Right Edge) */}
      <div
        className="hidden lg:flex fixed right-7 top-1/2 -translate-y-1/2 z-[110] flex-col gap-3"
        aria-label="Section navigation"
      >
        {NAV_ITEMS.map((item) => {
          const active = item.id === activeSection;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              title={item.label}
              aria-label={`Jump to ${item.label}`}
              className={`w-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                active ? 'h-7 bg-[#1c1c1c]' : 'h-2.5 bg-black/20 hover:bg-black/45'
              }`}
            />
          );
        })}
      </div>

      {/* Full-Screen Dark Overlay */}
      <div
        className={`fixed inset-0 z-[140] bg-[#1c1c1c] text-white flex flex-col justify-between p-8 sm:p-14 transition-all duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="text-xs uppercase tracking-[0.22em] text-white/45 font-semibold">
          Shariful Islam Rayhan &bull; Dubai, UAE
        </div>

        <nav className="flex flex-col gap-4 sm:gap-5 my-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className="text-left group cursor-pointer w-fit"
              >
                <span
                  className={`roll-link text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight ${
                    isActive ? 'text-white' : 'text-white/55 group-hover:text-white'
                  }`}
                >
                  {item.label.split('').map((ch, idx) => (
                    <span
                      key={idx}
                      className="roll-char"
                      style={{ transitionDelay: `${idx * 22}ms` }}
                    >
                      <span className="block">{ch === ' ' ? '\u00A0' : ch}</span>
                      <span className="block absolute top-full left-0">{ch === ' ' ? '\u00A0' : ch}</span>
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60">
          <span>Senior IT Leadership &bull; ICT International LLC</span>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenCv();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1c1c1c] font-bold hover:bg-white/90 transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View / Print CV</span>
          </button>
        </div>
      </div>
    </>
  );
};
