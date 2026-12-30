import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GremlinEyes } from './GremlinEyes';

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export const ScrollMorphHero: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    let current = 0;
    let target = 0;

    const readTarget = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      target = clamp(-rect.top / totalScrollable, 0, 1);
    };

    const loop = () => {
      readTarget();
      const diff = target - current;
      if (Math.abs(diff) > 0.0004) {
        current += diff * 0.14;
        setP(current);
      } else if (current !== target) {
        current = target;
        setP(current);
      }
      raf = requestAnimationFrame(loop);
    };

    readTarget();
    current = target;
    setP(current);
    raf = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(raf);
  }, []);

  const tMorph = easeOutCubic(clamp(p / 0.58));
  const tFrame = easeOutCubic(clamp((p - 0.14) / 0.36));
  const tUi = easeOutCubic(clamp((p - 0.44) / 0.34));
  const tBottom = easeOutCubic(clamp((p - 0.68) / 0.24));

  const heroIntroOpacity = clamp(1 - p * 3.4);

  return (
    <section id="home" ref={trackRef} className="relative h-[230vh] bg-[#f4f2ed]">
      {/* Sticky viewport stage */}
      <div className="sticky top-[68px] sm:top-[76px] h-[calc(100svh-68px)] sm:h-[calc(100svh-76px)] overflow-hidden flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-4 sm:py-6">
        <div className="max-w-[1320px] mx-auto w-full flex-1 flex flex-col justify-center relative">
          {/* STAGE 0 TOP KICKER (fades out as scroll starts) */}
          <div
            style={{
              opacity: heroIntroOpacity,
              transform: `translateY(${-p * 30}px)`,
            }}
            className="absolute top-2 sm:top-4 left-0 flex items-center gap-2.5 pointer-events-none z-20"
          >
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#ec008c]" />
              <span className="w-2 h-2 rounded-full bg-[#f5d800]" />
              <span className="w-2 h-2 rounded-full bg-[#2bb6e8]" />
            </span>
            <span className="font-mono-meta text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#0b0b0c]/75">
              SENIOR IT LEADERSHIP &amp; FULL-STACK IN DUBAI, UAE
            </span>
          </div>

          {/* MORPHING BROWSER MOCKUP FRAME */}
          <div
            className="relative w-full transition-colors"
            style={{
              border: `1.5px solid rgba(11, 11, 12, ${tFrame * 0.85})`,
              backgroundColor: `rgba(244, 242, 237, ${tFrame})`,
              borderRadius: `${tFrame * 4}px`,
            }}
          >
            {/* Browser Top Chrome Bar (○ ○ ○ shariful-islam-rayhan.github.io) */}
            <div
              style={{
                opacity: tFrame,
                maxHeight: `${tFrame * 40}px`,
                overflow: 'hidden',
              }}
              className="flex items-center gap-3 px-4 border-b border-[#0b0b0c]/80 font-mono-meta text-[11px] text-[#66635c]"
            >
              <div className="flex items-center gap-1.5 py-2.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#0b0b0c]/60" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#0b0b0c]/60" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#0b0b0c]/60" />
              </div>
              <span className="truncate">shariful-islam-rayhan.github.io</span>
            </div>

            {/* Inside Browser Content */}
            <div
              className="relative"
              style={{
                padding: `${12 + tFrame * 14}px ${8 + tFrame * 18}px`,
              }}
            >
              {/* Mockup Sub-Navbar inside browser */}
              <div
                style={{
                  opacity: tUi,
                  maxHeight: `${tUi * 36}px`,
                  overflow: 'hidden',
                }}
                className="flex items-center justify-between mb-3"
              >
                <span className="font-display text-xs sm:text-sm uppercase tracking-tight">
                  SHARIFUL RAYHAN
                </span>
                <div className="flex items-center gap-2">
                  <span className="hidden sm:block w-8 h-1.5 rounded-full bg-[#0b0b0c]/20" />
                  <span className="hidden sm:block w-8 h-1.5 rounded-full bg-[#0b0b0c]/20" />
                  <span className="w-12 sm:w-14 h-4 rounded-full bg-[#ec008c]" />
                </div>
              </div>

              {/* Hero Grid: Left Morphing Headline + Right Pink Striped Visual Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center relative">
                {/* LEFT: GIANT HEADLINE THAT SHRINKS SMOOTHLY INTO BROWSER */}
                <div
                  className="lg:col-span-6 relative z-20 origin-top-left"
                  style={{
                    transform: `translate3d(0, ${tMorph * 4}px, 0)`,
                  }}
                >
                  <h1
                    className="font-display uppercase text-[#0b0b0c] select-none transition-none"
                    style={{
                      fontSize: `clamp(${2.1 + (1 - tMorph) * 1.8}rem, ${
                        3.4 + (1 - tMorph) * 8.2
                      }vw, ${3.3 + (1 - tMorph) * 6.4}rem)`,
                      lineHeight: 0.9,
                    }}
                  >
                    <span className="block whitespace-nowrap">SYSTEMS</span>
                    <span
                      className="block whitespace-nowrap"
                      style={{
                        paddingLeft: `${(1 - tMorph) * 18}%`,
                      }}
                    >
                      THAT SCALE
                    </span>
                    <span className="inline-flex items-baseline flex-wrap gap-2 sm:gap-3 whitespace-nowrap">
                      <span>HARDER</span>
                      <span
                        className="inline-block origin-bottom-left"
                        style={{
                          transform: `scale(${0.48 + (1 - tMorph) * 0.58})`,
                        }}
                      >
                        <GremlinEyes size="lg" />
                      </span>
                    </span>
                  </h1>

                  {/* Skeleton Copy Bars + Black CTA inside browser (appears on scroll) */}
                  <div
                    style={{
                      opacity: tUi,
                      maxHeight: `${tUi * 96}px`,
                      overflow: 'hidden',
                      transform: `translateY(${(1 - tUi) * 14}px)`,
                    }}
                    className="mt-4 space-y-2.5"
                  >
                    <div className="h-2 w-4/5 max-w-[260px] rounded-full bg-[#0b0b0c]/20" />
                    <div className="h-2 w-3/5 max-w-[200px] rounded-full bg-[#0b0b0c]/15" />
                    <div className="pt-1.5">
                      <a
                        href={PERSONAL_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0b0b0c] text-white text-xs font-bold hover:bg-[#ec008c] transition-colors"
                      >
                        <span>Start a Project</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* RIGHT: VIBRANT HOT PINK DIAGONAL-STRIPED VISUAL PANEL */}
                <div
                  className="lg:col-span-6"
                  style={{
                    opacity: tUi,
                    transform: `scale(${0.92 + tUi * 0.08}) translateY(${(1 - tUi) * 20}px)`,
                    pointerEvents: tUi > 0.4 ? 'auto' : 'none',
                  }}
                >
                  <div className="pink-stripes rounded-xl p-4 sm:p-5 h-[155px] sm:h-[210px] lg:h-[235px] flex items-end justify-between relative overflow-hidden shadow-md">
                    <div className="relative z-10 text-white">
                      <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] opacity-90">
                        ICT INTERNATIONAL LLC &bull; DUBAI
                      </div>
                      <div className="font-display text-xl sm:text-2xl uppercase mt-1 leading-tight">
                        FULL-STACK &amp;<br />NETWORK ARCHITECT
                      </div>
                    </div>
                    <img
                      src="/Rayhan.jpg"
                      alt="Shariful Islam Rayhan"
                      className="h-[92%] w-auto max-w-[44%] object-cover object-top rounded-lg border-2 border-white/80 shadow-lg relative z-10"
                    />
                  </div>
                </div>
              </div>

              {/* BOTTOM 3 CMY TOP-BORDERED CARDS INSIDE BROWSER (exact f_09 / f_13) */}
              <div
                style={{
                  opacity: tUi,
                  maxHeight: `${tUi * 130}px`,
                  overflow: 'hidden',
                  transform: `translateY(${(1 - tUi) * 18}px)`,
                }}
                className="grid grid-cols-3 gap-2.5 sm:gap-4 mt-4 sm:mt-5"
              >
                {[
                  {
                    border: 'border-t-[#ec008c]',
                    value: '35+',
                    label: 'Enterprise Projects',
                  },
                  {
                    border: 'border-t-[#f5d800]',
                    value: '99.98%',
                    label: 'Network SLA Uptime',
                  },
                  {
                    border: 'border-t-[#2bb6e8]',
                    value: '12 Pro',
                    label: 'Verified Certs',
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    className={`rounded-lg bg-[#e9e6de] border border-[#0b0b0c]/15 border-t-[4px] ${card.border} px-3 py-2.5 sm:px-4 sm:py-3.5`}
                  >
                    <div className="font-display text-base sm:text-xl text-[#0b0b0c]">
                      {card.value}
                    </div>
                    <div className="font-mono-meta text-[9px] sm:text-[11px] text-[#66635c] truncate mt-0.5">
                      {card.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* BOTTOM TAGLINE REVEAL UNDER BROWSER (exact f_13 BUILT PROPERLY. PRICED FAIRLY.) */}
          <div
            style={{
              opacity: tBottom,
              transform: `translateY(${(1 - tBottom) * 20}px)`,
              pointerEvents: tBottom > 0.3 ? 'auto' : 'none',
            }}
            className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <h2 className="font-display text-2xl sm:text-4xl uppercase text-[#0b0b0c] tracking-tight">
                BUILT PROPERLY. ENGINEERED TO SCALE.
              </h2>
              <p className="text-xs sm:text-sm text-[#66635c] mt-1">
                Full-Stack Web, Cisco &amp; MikroTik Networking &amp; IT Operations in Dubai — from AED 2,000.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0b0b0c] text-white text-xs font-bold hover:bg-[#ec008c] transition-colors"
              >
                <span>Get a quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-[#0b0b0c]/30 text-[#0b0b0c] text-xs font-bold hover:border-[#0b0b0c] transition-colors"
              >
                See packages
              </a>
            </div>
          </div>

          {/* STAGE 0 BOTTOM-RIGHT "| SCROLL" INDICATOR */}
          <div
            style={{ opacity: heroIntroOpacity }}
            className="absolute bottom-2 right-0 flex items-center gap-2.5 pointer-events-none"
          >
            <span className="w-[1px] h-7 bg-[#0b0b0c]/50" />
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#0b0b0c]/70">
              SCROLL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
