import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, Sparkles } from 'lucide-react';

export interface BriefData {
  title: string;
  subtitle: string;
  body: string;
  tags?: string[];
  meta?: string[];
  url?: string;
  urlLabel?: string;
}

interface TornBriefModalProps {
  brief: BriefData | null;
  onClose: () => void;
}

export const TornBriefModal: React.FC<TornBriefModalProps> = ({ brief, onClose }) => {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    if (!brief) {
      setTypedText('');
      return;
    }

    setTypedText('');
    let index = 0;
    const full = brief.body;
    const timer = window.setInterval(() => {
      index += 3;
      if (index >= full.length) {
        setTypedText(full);
        window.clearInterval(timer);
      } else {
        setTypedText(full.slice(0, index));
      }
    }, 16);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [brief, onClose]);

  if (!brief) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={brief.title}
    >
      {/* Hidden SVG filter for torn-paper edges */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="chipped-edges" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div
        className="relative w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Torn parchment paper background */}
        <div className="chipped-paper absolute inset-0 bg-[#f4ebd0] rounded-md shadow-[0_24px_60px_rgba(0,0,0,0.28)]" />

        {/* Crisp readable content above displacement filter */}
        <div className="relative z-10 p-6 sm:p-8 text-[#1c1c1c]">
          <div className="flex items-start justify-between gap-4 border-b border-black/15 pb-3 mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-black/50 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                <span>{brief.subtitle}</span>
              </div>
              <h3 className="font-special-elite text-xl sm:text-2xl mt-1 leading-snug text-black/90">
                {brief.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close brief"
              className="p-2 rounded-full bg-black/10 hover:bg-black hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Live typewriter body */}
          <p className="font-special-elite text-sm sm:text-[15px] leading-relaxed text-black/80 min-h-[84px]">
            {typedText}
            {typedText.length < brief.body.length && (
              <span className="inline-block w-1.5 h-4 bg-black/70 ml-0.5 animate-pulse align-middle" />
            )}
          </p>

          {brief.meta && brief.meta.length > 0 && (
            <ul className="mt-4 space-y-1.5 border-t border-black/10 pt-3">
              {brief.meta.map((item) => (
                <li key={item} className="text-xs sm:text-sm text-black/75 flex items-start gap-2">
                  <span className="text-black/40 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {brief.tags && brief.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {brief.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-black/10 text-black/75 text-[11px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {brief.url && (
            <div className="mt-5 pt-3 border-t border-black/15 flex justify-end">
              <a
                href={brief.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1c1c1c] text-white text-xs font-bold hover:bg-black/80 transition-colors"
              >
                <span>{brief.urlLabel || 'Visit Live Project'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
