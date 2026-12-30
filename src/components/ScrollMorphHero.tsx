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
      {/* Sticky full-viewport stage */}
      <div className="sticky top-[62px] sm:top-[68px] h-[calc(100svh-62px)] sm:h-[calc(100svh-68px)] overflow-hidden flex flex-col justify-between px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="w-full max-w-[1680px] mx-auto flex-1 flex flex-col justify-between relative min-h-0">
          {/* STAGE 0 TOP KICKER */}
          <div
            style={{
              opacity: heroIntroOpacity,
              transform: `translateY(${-p * 30}px)`,
            }}
            className="absolute top-3 sm:top-5 left-2 flex items-center gap-2.5 pointer-events-none z-20"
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

          {/* FULL-WINDOW MORPHING BROWSER MOCKUP FRAME */}
          <div
            className="relative w-full flex-1 flex flex-col min-h-0 transition-colors"
            style={{
              border: `1.5px solid rgba(11, 11, 12, ${tFrame * 0.85})`,
              backgroundColor: `rgba(244, 242, 237, ${tFrame})`,
              borderRadius: `${tFrame * 6}px`,
            }}
          >
            {/* Browser Top Chrome Bar */}
            <div
              style={{
                opacity: tFrame,
                maxHeight: `${tFrame * 44}px`,
                overflow: 'hidden',
              }}
              className="flex items-center gap-3 px-4 sm:px-6 border-b border-[#0b0b0c]/80 font-mono-meta text-xs text-[#66635c] shrink-0"
            >
              <div className="flex items-center gap-1.5 py-2.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#0b0b0c]/60" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#0b0b0c]/60" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#0b0b0c]/60" />
              </div>
              <span className="truncate">shariful-islam-rayhan.github.io</span>
            </div>

            {/* Inside Browser Content (fills full height cleanly!) */}
            <div
              className="relative flex-1 flex flex-col justify-between min-h-0"
              style={{
                padding: `${14 + tFrame * 14}px ${12 + tFrame * 22}px`,
              }}
            >
              {/* Mockup Sub-Navbar inside browser */}
              <div
                style={{
                  opacity: tUi,
                  maxHeight: `${tUi * 36}px`,
                  overflow: 'hidden',
                }}
                className="flex items-center justify-between shrink-0"
              >
                <span className="font-display text-sm sm:text-base uppercase tracking-tight">
                  SHARIFUL ISLAM RAYHAN
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="hidden sm:block w-10 h-2 rounded-full bg-[#0b0b0c]/20" />
                  <span className="hidden sm:block w-10 h-2 rounded-full bg-[#0b0b0c]/20" />
                  <span className="w-14 sm:w-16 h-5 rounded-full bg-[#ec008c]" />
                </div>
              </div>

              {/* Center Hero Grid: Left Morphing Headline + Right Large Pink Striped Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center my-auto relative py-2">
                {/* LEFT: GIANT HEADLINE */}
                <div className="lg:col-span-6 relative z-20 origin-top-left">
                  <h1
                    className="font-display uppercase text-[#0b0b0c] select-none transition-none"
                    style={{
                      fontSize: `clamp(${2.4 + (1 - tMorph) * 1.9}rem, ${
                        4.4 + (1 - tMorph) * 7.8
                      }vw, ${4.3 + (1 - tMorph) * 6.0}rem)`,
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
                          transform: `scale(${0.58 + (1 - tMorph) * 0.48})`,
                        }}
                      >
                        <GremlinEyes size="lg" />
                      </span>
                    </span>
                  </h1>

                  {/* Skeleton Copy Bars + Black CTA */}
                  <div
                    style={{
                      opacity: tUi,
                      maxHeight: `${tUi * 120}px`,
                      overflow: 'hidden',
                      transform: `translateY(${(1 - tUi) * 16}px)`,
                    }}
                    className="mt-5 sm:mt-6 space-y-3"
                  >
                    <div className="h-2.5 w-4/5 max-w-[340px] rounded-full bg-[#0b0b0c]/20" />
                    <div className="h-2.5 w-3/5 max-w-[260px] rounded-full bg-[#0b0b0c]/15" />
                    <div className="pt-2">
                      <a
                        href={PERSONAL_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0b0b0c] text-white text-xs sm:text-sm font-bold hover:bg-[#ec008c] transition-colors"
                      >
                        <span>Start a Project</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* RIGHT: TALL FULL-PROPORTION HOT PINK DIAGONAL-STRIPED PANEL */}
                <div
                  className="lg:col-span-6"
                  style={{
                    opacity: tUi,
                    transform: `scale(${0.92 + tUi * 0.08}) translateY(${(1 - tUi) * 20}px)`,
                    pointerEvents: tUi > 0.4 ? 'auto' : 'none',
                  }}
                >
                  <div className="pink-stripes rounded-2xl p-5 sm:p-7 h-[180px] sm:h-[260px] lg:h-[340px] xl:h-[390px] flex items-end justify-between relative overflow-hidden shadow-lg">
                    <div className="relative z-10 text-white max-w-[56%]">
                      <div className="font-mono-meta text-[10px] sm:text-xs uppercase tracking-[0.14em] opacity-90">
                        ICT INTERNATIONAL LLC &bull; DUBAI
                      </div>
                      <div className="font-display text-2xl sm:text-3xl xl:text-4xl uppercase mt-1.5 leading-tight">
                        FULL-STACK &amp;<br />NETWORK ARCHITECT
                      </div>
                    </div>
                    <img
                      src="/Rayhan.jpg"
                      alt="Shariful Islam Rayhan"
                      className="h-[92%] w-auto max-w-[42%] object-cover object-top rounded-xl border-2 border-white/85 shadow-xl relative z-10"
                    />
                  </div>
                </div>
              </div>

              {/* BOTTOM 3 TALL CMY TOP-BORDERED CARDS INSIDE BROWSER */}
              <div
                style={{
                  opacity: tUi,
                  maxHeight: `${tUi * 165}px`,
                  overflow: 'hidden',
                  transform: `translateY(${(1 - tUi) * 18}px)`,
                }}
                className="grid grid-cols-3 gap-3 sm:gap-5 shrink-0"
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
                    className={`rounded-xl bg-[#e9e6de] border border-[#0b0b0c]/15 border-t-[5px] ${card.border} px-4 py-4 sm:px-6 sm:py-6 lg:py-7`}
                  >
                    <div className="font-display text-xl sm:text-3xl text-[#0b0b0c]">
                      {card.value}
                    </div>
                    <div className="font-mono-meta text-[10px] sm:text-xs text-[#66635c] truncate mt-1">
                      {card.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* BOTTOM TAGLINE REVEAL UNDER FULL-WINDOW BROWSER */}
          <div
            style={{
              opacity: tBottom,
              transform: `translateY(${(1 - tBottom) * 16}px)`,
              pointerEvents: tBottom > 0.3 ? 'auto' : 'none',
            }}
            className="pt-3 sm:pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0"
          >
            <div>
              <h2 className="font-display text-2xl sm:text-4xl uppercase text-[#0b0b0c] tracking-tight">
                BUILT PROPERLY. ENGINEERED TO SCALE.
              </h2>
              <p className="text-xs sm:text-sm text-[#66635c] mt-0.5">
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
            className="absolute bottom-3 right-2 flex items-center gap-2.5 pointer-events-none"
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
