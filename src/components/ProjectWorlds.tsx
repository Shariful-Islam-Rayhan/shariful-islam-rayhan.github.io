import React, { useRef, useState } from 'react';
import { ArrowUpRight, Play, Check, Sparkles } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { ScrollPath } from './ScrollPath';

export const ProjectWorlds: React.FC = () => {
  const [region, setRegion] = useState<'DUBAI' | 'GLOBAL'>('DUBAI');

  const w1Ref = useRef<HTMLElement>(null);
  const w2Ref = useRef<HTMLElement>(null);
  const w3Ref = useRef<HTMLElement>(null);
  const w4Ref = useRef<HTMLElement>(null);
  const w5Ref = useRef<HTMLElement>(null);
  const w6Ref = useRef<HTMLElement>(null);

  const p1 = useScrollProgress(w1Ref, 0.85, 0.2);
  const p2 = useScrollProgress(w2Ref, 0.85, 0.2);
  const p3 = useScrollProgress(w3Ref, 0.85, 0.2);
  const p4 = useScrollProgress(w4Ref, 0.85, 0.2);
  const p5 = useScrollProgress(w5Ref, 0.85, 0.2);
  const p6 = useScrollProgress(w6Ref, 0.85, 0.2);

  const counted = p6 > 0.25;

  return (
    <div id="projects" className="relative">
      {/* =================================================================
          01 / ENTERPRISE IT — ICT INT'L (LIGHT #f1eee6, exact EIGNA layout)
         ================================================================= */}
      <section
        ref={w1Ref}
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-16 sm:py-24 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto relative">
          {/* Top metadata row: Left category, Right 2-line description */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-10">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#66625b]">
              01 / ENTERPRISE INFRASTRUCTURE
            </span>
            <p className="font-mono-meta text-xs sm:text-[13px] text-[#050505]/80 max-w-xs sm:text-right leading-relaxed">
              Manage enterprise Cisco &amp; MikroTik networks, Active Directory, and high-availability IT systems.
            </p>
          </div>

          {/* Top blueprint floorplan + tilted SLA sheet (like EIGNA lease agreement) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-4">
            <div className="md:col-span-6">
              <svg viewBox="0 0 420 130" className="w-full max-w-md h-auto opacity-65" fill="none">
                <rect x="6" y="6" width="408" height="118" stroke="#050505" strokeWidth="1" />
                <line x1="150" y1="6" x2="150" y2="124" stroke="#050505" strokeWidth="1" />
                <line x1="290" y1="6" x2="290" y2="124" stroke="#050505" strokeWidth="1" />
                <rect x="24" y="24" width="90" height="44" stroke="#050505" strokeWidth="0.9" />
                <rect x="172" y="24" width="95" height="65" stroke="#050505" strokeWidth="0.9" />
                <circle cx="350" cy="65" r="24" stroke="#050505" strokeWidth="0.9" />
                <text x="32" y="50" fill="#050505" fontFamily="IBM Plex Mono" fontSize="9">CORE VLAN</text>
                <text x="184" y="56" fill="#050505" fontFamily="IBM Plex Mono" fontSize="9">AD SERVER</text>
                <text x="333" y="68" fill="#050505" fontFamily="IBM Plex Mono" fontSize="8">EDGE</text>
              </svg>
            </div>

            <div className="md:col-span-6 flex justify-start md:justify-end">
              <div className="bg-[#f7f4ec] border border-[#050505]/25 p-4 w-56 -rotate-3 shadow-sm font-mono-meta">
                <div className="text-[9px] uppercase text-[#66625b]">SLA AGREEMENT</div>
                <div className="text-[8px] uppercase text-[#66625b] border-b border-[#050505]/15 pb-1.5">
                  DUBAI OPERATIONS
                </div>
                <div className="text-[9px] text-[#66625b] mt-2">GUARANTEED UPTIME</div>
                <div className="text-xl font-bold text-[#050505] mt-0.5">99.98%</div>
                <div className="text-[9px] text-[#66625b] mt-1">ICT INT&apos;L // AE</div>
              </div>
            </div>
          </div>

          {/* GIANT EDGE-TO-EDGE DISPLAY TITLE WITH OVERLAPPING LEDGER & WRENCH */}
          <div className="relative my-4 sm:my-6">
            <a
              href="https://ict-international.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="block font-display text-[17.5vw] lg:text-[215px] uppercase text-[#050505] text-center leading-[0.84] tracking-[-0.055em] select-none hover:text-[#11100f]"
            >
              ICT INT&apos;L
            </a>

            {/* Scroll-drawn red thread weaving across wrench & open ledger */}
            <svg
              viewBox="0 0 1200 320"
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
              fill="none"
            >
              <ScrollPath
                d="M 120 20 C 40 160, 260 220, 480 185 C 680 155, 760 220, 620 290 C 520 330, 660 320, 820 315"
                progress={p1}
                strokeWidth={1.8}
              />
            </svg>

            {/* Overlapping Open Ring-Bound Ledger (exact EIGNA notebook style) */}
            <div className="relative z-20 -mt-6 sm:-mt-16 flex flex-col md:flex-row items-center justify-between gap-8 px-2 sm:px-8">
              {/* Minimalist Wrench Line-Art */}
              <div className="hidden md:flex flex-col items-start">
                <svg viewBox="0 0 160 160" className="w-32 h-32" fill="none">
                  <path
                    d="M 118 28 C 102 22, 86 34, 88 52 L 32 108 C 24 116, 26 128, 34 134 C 42 140, 52 138, 60 130 L 114 76 C 132 78, 144 62, 136 46 L 122 58 L 106 42 Z"
                    stroke="#050505"
                    strokeWidth="1.2"
                    fill="#f1eee6"
                  />
                  <circle cx="44" cy="122" r="4" stroke="#050505" strokeWidth="1" />
                </svg>
                <div className="font-mono-meta text-[10px] text-[#66625b] uppercase mt-1">
                  NETWORK AUDIT<br />35+ DEPLOYMENTS<br />COMPLETED
                </div>
              </div>

              {/* Open 2-Page Ledger with interactive DUBAI / GLOBAL toggle */}
              <div className="w-full max-w-xl bg-[#f7f4ec] border border-[#050505]/30 shadow-md grid grid-cols-1 sm:grid-cols-2 rotate-1 font-mono-meta text-xs">
                <div className="p-4 sm:p-5 border-b sm:border-b-0 sm:border-r border-[#050505]/20 space-y-2.5">
                  <div className="text-[10px] text-[#66625b] uppercase">OPS / FY26</div>
                  <div className="flex justify-between pt-2">
                    <span>UPTIME</span>
                    <span className="font-semibold">{region === 'DUBAI' ? '99.98%' : '99.99%'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>NODES</span>
                    <span>{region === 'DUBAI' ? '42 ACTIVE' : '128 ACTIVE'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>FIREWALL</span>
                    <span>ZERO-TRUST</span>
                  </div>
                  <div className="flex justify-between border-t border-[#050505]/20 pt-2.5 font-bold">
                    <span>STATUS</span>
                    <span>100% LIVE</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-[#66625b]">SCOPE / UAE</span>
                    <div className="inline-flex gap-1.5">
                      {(['DUBAI', 'GLOBAL'] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRegion(r)}
                          data-cursor="SWITCH"
                          className={`cursor-pointer transition-colors ${
                            region === r
                              ? 'underline font-bold text-[#ff3b12]'
                              : 'text-[#66625b] hover:text-[#050505]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span>CISCO / MIKROTIK</span>
                    <span>ACTIVE</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CLOUDFLARE</span>
                    <span>LINKED</span>
                  </div>
                  <div className="flex justify-between">
                    <span>AD DS / GPO</span>
                    <span>VERIFIED</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#050505]/20 pt-2.5">
                    <span className="font-bold">RECORDED</span>
                    <span className="w-5 h-5 rounded-full border border-[#050505]/40 flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-right Explore Link */}
          <div className="mt-10 flex justify-end">
            <a
              href="https://ict-international.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#050505] pb-1 hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          02 / E-COMMERCE — VOKRE (DARK #050505, exact ORBIT layout)
         ================================================================= */}
      <section
        ref={w2Ref}
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-16 sm:py-24 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto relative">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#aaa79f]">
              02 / E-COMMERCE ARCHITECTURE
            </span>
            <p className="font-mono-meta text-xs sm:text-[13px] text-[#aaa79f] max-w-xs sm:text-right leading-relaxed">
              European fashion &amp; artisan leather commerce built for speed, conversion, and global checkout.
            </p>
          </div>

          {/* GIANT VOKRE behind floating white orchestration card & tilted dark satellite cards */}
          <div className="relative">
            <a
              href="https://vokre.pt/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="block font-display text-[19vw] lg:text-[230px] uppercase text-[#f1eee6] text-center leading-[0.84] tracking-[-0.055em] select-none"
            >
              VOKRE
            </a>

            {/* Connecting Red Threads */}
            <svg
              viewBox="0 0 1200 420"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10"
              fill="none"
            >
              <ScrollPath
                d="M 180 120 C 260 220, 420 260, 600 220 C 780 180, 960 220, 1020 140 M 600 220 C 590 320, 660 360, 920 330"
                progress={p2}
                strokeWidth={1.7}
              />
            </svg>

            {/* Satellite + Central White Card (exact ORBIT frame_13 layout) */}
            <div className="relative z-20 -mt-8 sm:-mt-16 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              {/* Left dark satellites */}
              <div className="lg:col-span-3 space-y-4">
                <div className="border border-[#f1eee6]/20 bg-[#11100f] p-4 -rotate-2 font-mono-meta">
                  <div className="text-[9px] text-[#aaa79f] uppercase">STOREFRONT</div>
                  <div className="text-xs font-semibold mt-1">Vokre Portugal</div>
                  <p className="text-[10px] text-[#aaa79f] mt-1">
                    Frictionless EU cart, localized shipping &amp; multi-currency checkout.
                  </p>
                </div>
                <div className="border border-[#f1eee6]/20 bg-[#11100f] p-4 rotate-1 font-mono-meta">
                  <div className="text-[9px] text-[#aaa79f] uppercase">ARTISAN COMMERCE</div>
                  <div className="text-xs font-semibold mt-1">Wasti.pk Leather</div>
                  <p className="text-[10px] text-[#aaa79f] mt-1">
                    Handcrafted collection UX with global ordering.
                  </p>
                </div>
              </div>

              {/* Center crisp WHITE orchestration card */}
              <div className="lg:col-span-6 bg-[#f7f4ec] text-[#050505] border border-[#050505]/15 shadow-2xl">
                <div className="flex items-center justify-between px-5 py-3 border-b border-[#050505]/15 font-mono-meta text-[10px]">
                  <span className="font-bold text-xs">VOKRE ENGINE</span>
                  <span className="text-[#66625b]">One storefront. Every currency ready.</span>
                </div>
                <div className="p-5 sm:p-6 space-y-4 font-mono-meta">
                  <div className="text-xs sm:text-sm leading-relaxed">
                    Engineer an ultra-fast European e-commerce checkout and optimize conversion rate across mobile &amp; desktop.
                  </div>
                  <div className="border-t border-[#050505]/10 pt-3">
                    <div className="text-xs font-semibold">Working across connected systems...</div>
                    <div className="text-[10px] text-[#66625b] uppercase mt-0.5">
                      CATALOG &bull; CHECKOUT &bull; PAYMENTS &bull; SEO
                    </div>
                  </div>
                  <div className="border-t border-[#050505]/10 pt-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold">Storefront Deployed</div>
                      <div className="text-[10px] text-[#66625b] uppercase">
                        CONVERSION BOOSTED +38%
                      </div>
                    </div>
                    <a
                      href="https://vokre.pt/"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#050505] text-[11px] font-semibold hover:bg-[#050505] hover:text-white transition-colors"
                    >
                      <Check className="w-3 h-3" />
                      <span>Visit Live &rarr;</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right dark satellite */}
              <div className="lg:col-span-3 space-y-4">
                <div className="border border-[#f1eee6]/20 bg-[#11100f] p-4 rotate-2 font-mono-meta">
                  <div className="text-[9px] text-[#aaa79f] uppercase">CONVERSION LIFT</div>
                  <div className="text-2xl font-bold text-[#f1eee6] mt-1">+38%</div>
                  <div className="text-[10px] text-[#aaa79f] mt-1">VERIFIED CLIENT METRIC</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-end gap-6">
            <a
              href="https://wasti.pk/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#f1eee6]/40 pb-1 text-[#aaa79f] hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>WASTI.PK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://vokre.pt/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#f1eee6] pb-1 hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          03 / AI PLATFORMS — ZILK.AI (LIGHT #f1eee6, exact MEALOPS layout)
         ================================================================= */}
      <section
        ref={w3Ref}
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-16 sm:py-24 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto relative">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#66625b]">
              03 / AI &amp; AUTOMATION PLATFORMS
            </span>
            <p className="font-mono-meta text-xs sm:text-[13px] text-[#050505]/80 max-w-xs sm:text-right leading-relaxed">
              High-impact AI engineering portals engineered for Zilk.ai and Caltor AI Labs.
            </p>
          </div>

          {/* Chat bubbles + Dark Status Pill above GIANT title (exact MEALOPS frame_08) */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 font-mono-meta relative z-20">
            <div className="bg-white border border-[#050505]/25 px-4 py-2.5 text-xs max-w-xs shadow-sm">
              Platform deployed.<br />Sub-second API routing active.
            </div>
            <div className="bg-[#050505] text-[#f1eee6] px-4 py-2.5 text-xs max-w-xs">
              Build an elite AI engineering presence for Zilk &amp; Caltor.
            </div>
            <div className="bg-[#050505] text-[#f1eee6] px-5 py-3 flex items-center gap-5 text-xs rounded-sm">
              <span className="text-[10px] text-[#aaa79f] uppercase">PAGESPEED</span>
              <span className="font-bold text-base">98/100</span>
              <span className="inline-flex items-center gap-1 text-[10px] uppercase">
                <Check className="w-3.5 h-3.5 text-[#ff3b12]" /> LIVE
              </span>
            </div>
          </div>

          <div className="relative my-2">
            <a
              href="https://zilk.ai/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="block font-display text-[18.5vw] lg:text-[220px] uppercase text-[#050505] text-center leading-[0.84] tracking-[-0.055em] select-none"
            >
              ZILK.AI
            </a>

            <svg
              viewBox="0 0 1200 260"
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
              fill="none"
            >
              <ScrollPath
                d="M 220 20 C 380 80, 620 40, 880 70 C 980 120, 760 220, 420 210 C 300 205, 580 250, 860 230"
                progress={p3}
                strokeWidth={1.7}
              />
            </svg>

            {/* Overlapping tilted Paper Receipt Card (exact MEALOPS receipt) */}
            <div className="relative z-20 -mt-10 sm:-mt-20 flex flex-col sm:flex-row items-center justify-around gap-6 px-4">
              <div className="bg-[#f8f6f0] border border-[#050505]/20 shadow-lg p-5 w-56 rotate-3 font-mono-meta text-[11px]">
                <div className="font-bold uppercase border-b border-dashed border-[#050505]/25 pb-2">
                  BUILD CONFIRMED
                </div>
                <div className="py-3 space-y-1.5 text-[#050505]/80">
                  <div className="flex justify-between"><span>Zilk.ai UI</span><span>OK</span></div>
                  <div className="flex justify-between"><span>Caltor.ai API</span><span>OK</span></div>
                  <div className="flex justify-between font-bold pt-1 border-t border-dashed border-[#050505]/20">
                    <span>Performance</span><span>98+</span>
                  </div>
                </div>
                <div className="text-[10px] text-[#66625b]">Shipped on schedule.</div>
              </div>

              <a
                href="https://caltor.ai/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="border border-[#050505]/25 bg-[#f1eee6] px-6 py-5 -rotate-2 font-mono-meta text-center hover:border-[#ff3b12] transition-colors"
              >
                <div className="text-xs font-bold uppercase">CALTOR.AI</div>
                <div className="text-[10px] text-[#66625b] mt-1">AI ENGINEERING LABS</div>
              </a>
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <a
              href="https://zilk.ai/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#050505] pb-1 hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          04 / INDUSTRIAL & TRADE — NEXTGEN (DARK #050505, exact PAPERTRAIL)
         ================================================================= */}
      <section
        ref={w4Ref}
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-16 sm:py-24 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto relative">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#aaa79f]">
              04 / INDUSTRIAL &amp; GLOBAL TRADE
            </span>
            <p className="font-mono-meta text-xs sm:text-[13px] text-[#aaa79f] max-w-xs sm:text-right leading-relaxed">
              Industrial fabrication portfolios (Nextgenfe) &amp; global commodity supply-chain portals (PJS Global).
            </p>
          </div>

          <div className="relative">
            <a
              href="https://nextgenfe.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="block font-display text-[17.5vw] lg:text-[215px] uppercase text-[#f1eee6] text-center leading-[0.84] tracking-[-0.055em] select-none"
            >
              NEXTGEN
            </a>

            <svg
              viewBox="0 0 1200 280"
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
              fill="none"
            >
              <ScrollPath
                d="M 160 20 C 340 160, 560 90, 740 180 C 860 240, 1020 140, 1060 260"
                progress={p4}
                strokeWidth={1.7}
              />
            </svg>

            {/* Overlapping rotated light paper invoice/spec sheets with red OCR box */}
            <div className="relative z-20 -mt-10 sm:-mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="bg-[#dfdcd3] text-[#050505] p-5 -rotate-2 shadow-xl font-mono-meta text-xs">
                <div className="flex justify-between text-[10px] text-[#66625b] border-b border-[#050505]/20 pb-2">
                  <span>SPEC // NEXTGENFE.AE</span>
                  <span>UAE</span>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="flex justify-between"><span>Fabrication Grid</span><span>ACTIVE</span></div>
                  <div className="flex justify-between"><span>B2B Pipeline</span><span>LIVE</span></div>
                </div>
                <div className="mt-3 border-2 border-[#ff3b12] p-2 flex justify-between text-[11px] font-bold">
                  <span>STATUS: VERIFIED</span>
                  <span className="text-[#ff3b12]">DEPLOYED</span>
                </div>
              </div>

              <div className="bg-[#d3d0c8] text-[#050505] p-5 rotate-2 shadow-xl font-mono-meta text-xs">
                <div className="flex justify-between text-[10px] text-[#66625b] border-b border-[#050505]/20 pb-2">
                  <span>MANIFEST // PJSGLOBAL.COM</span>
                  <span>INT&apos;L</span>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="flex justify-between"><span>Global Logistics</span><span>ACTIVE</span></div>
                  <div className="flex justify-between"><span>Trade Catalog</span><span>INDEXED</span></div>
                </div>
                <div className="mt-3 border border-[#050505]/25 p-2 flex justify-between text-[11px]">
                  <span>EXPORT / IMPORT</span>
                  <span>LIVE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-end gap-6">
            <a
              href="http://pjsglobal.com/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#f1eee6]/40 pb-1 text-[#aaa79f] hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>PJS GLOBAL</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://nextgenfe.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#f1eee6] pb-1 hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          05 / CORPORATE & REAL ESTATE — NEXTPATH (LIGHT #f1eee6, exact SCRIBE)
         ================================================================= */}
      <section
        ref={w5Ref}
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-16 sm:py-24 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto relative">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#66625b]">
              05 / CORPORATE &amp; REAL ESTATE
            </span>
            <p className="font-mono-meta text-xs sm:text-[13px] text-[#050505]/80 max-w-xs sm:text-right leading-relaxed">
              Turn executive requirements into live corporate portals: Nextpath.ae, Nexttech.ae, and Pasha1.com.
            </p>
          </div>

          {/* Waveform card -> Dark Analysis Box (exact SCRIBE frame_09) */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-4 relative z-20">
            <div className="bg-[#f8f6f0] border border-[#050505]/25 px-4 py-3 flex items-center gap-4 w-full max-w-xs">
              <span className="w-8 h-8 rounded-full bg-[#050505] text-white flex items-center justify-center shrink-0">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <div className="flex-1">
                <div className="flex justify-between font-mono-meta text-[10px] mb-1">
                  <span>Architecture_Brief.mp4</span>
                  <span className="text-[#66625b]">14:20</span>
                </div>
                <div className="flex items-center gap-[2px] h-5">
                  {[4, 12, 8, 16, 10, 18, 6, 14, 19, 9, 15, 7, 13, 17, 11, 8, 14, 6].map((h, i) => (
                    <span
                      key={i}
                      className={`w-[2px] ${i > 13 ? 'bg-[#ff3b12]' : 'bg-[#050505]'}`}
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#050505] text-[#f1eee6] px-5 py-3.5 flex items-center gap-4 font-mono-meta">
              <Sparkles className="w-4 h-4 text-[#f1eee6]" />
              <div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-[#aaa79f]">
                  SYSTEM ARCHITECTURE / COMPLETE
                </div>
                <div className="text-xs mt-0.5">Nextpath &bull; Nexttech &bull; Pasha1</div>
              </div>
              <Check className="w-4 h-4 text-[#ff3b12]" />
            </div>
          </div>

          {/* GIANT NEXTPATH + Overlapping Project Charter Document (exact SCRIBE frame_12) */}
          <div className="relative">
            <a
              href="https://nextpath.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="block font-display text-[17vw] lg:text-[210px] uppercase text-[#050505] text-center leading-[0.84] tracking-[-0.055em] select-none"
            >
              NEXTPATH
            </a>

            <svg
              viewBox="0 0 1200 320"
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
              fill="none"
            >
              <ScrollPath
                d="M 280 10 C 480 90, 740 80, 900 180 C 980 230, 820 290, 720 315"
                progress={p5}
                strokeWidth={1.7}
              />
            </svg>

            <div className="relative z-20 -mt-8 sm:-mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-2 sm:px-10">
              {/* Crisp Project Charter Sheet */}
              <div className="bg-[#f8f6f0] border border-[#050505]/25 shadow-lg p-5 w-full max-w-sm font-mono-meta text-xs space-y-3">
                <div className="flex justify-between text-[10px] border-b border-[#050505]/20 pb-2">
                  <span className="font-bold">PROJECT CHARTER</span>
                  <span className="text-[#66625b]">UAE / LIVE</span>
                </div>
                <div>
                  <div className="font-bold text-[11px]">1. NEXTPATH.AE</div>
                  <p className="text-[11px] text-[#66625b]">Corporate consulting &amp; high-conversion lead funnel.</p>
                </div>
                <div>
                  <div className="font-bold text-[11px]">2. NEXTTECH.AE</div>
                  <p className="text-[11px] text-[#66625b]">Managed IT service catalog &amp; server-level DNS security.</p>
                </div>
                <div>
                  <div className="font-bold text-[11px]">3. PASHA1.COM</div>
                  <p className="text-[11px] text-[#66625b]">Luxury residential &amp; commercial real estate showcase.</p>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3 font-mono-meta">
                <div className="bg-[#050505] text-[#f1eee6] px-4 py-2.5 text-xs">
                  Add Cloudflare Zero-Trust &amp; SEO schema.
                </div>
                <div className="bg-white border border-[#050505]/25 px-4 py-2 text-xs inline-flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Updated in v2.</span>
                  <Check className="w-3.5 h-3.5 text-[#ff3b12]" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-end gap-6">
            <a href="https://nexttech.ae/" target="_blank" rel="noopener noreferrer" data-cursor="OPEN" className="font-mono-meta text-[11px] uppercase border-b border-[#050505]/40 pb-1 text-[#66625b] hover:text-[#ff3b12]">
              NEXTTECH.AE ↗
            </a>
            <a href="https://pasha1.com/" target="_blank" rel="noopener noreferrer" data-cursor="OPEN" className="font-mono-meta text-[11px] uppercase border-b border-[#050505]/40 pb-1 text-[#66625b] hover:text-[#ff3b12]">
              PASHA1.COM ↗
            </a>
            <a
              href="https://nextpath.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#050505] pb-1 hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          06 / HIGH-VOLUME RETAIL — KIRAD (DARK #050505, exact CREDIFLOW)
         ================================================================= */}
      <section
        ref={w6Ref}
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-16 sm:py-24 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto relative">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-10">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#aaa79f]">
              06 / HIGH-VOLUME RETAIL &amp; SCALE
            </span>
            <p className="font-mono-meta text-xs sm:text-[13px] text-[#aaa79f] max-w-xs sm:text-right leading-relaxed">
              Scale retail marketplaces from instant search indexing to resilient high-traffic order routing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
            {/* Left stacked crisp white audit sheets (exact CREDIFLOW frame_10) */}
            <div className="lg:col-span-6 relative flex items-center justify-center py-4">
              <div className="bg-[#dfdcd3] text-[#050505] p-5 w-64 -rotate-3 shadow-xl font-mono-meta text-[10px]">
                <div className="font-display text-xl uppercase mb-2">KIRAD.PK</div>
                <div className="border-t border-[#050505]/20 pt-2 space-y-1.5">
                  <div className="flex justify-between"><span>INDEXING</span><span>INSTANT</span></div>
                  <div className="flex justify-between"><span>TRAFFIC</span><span>HIGH-VOL</span></div>
                  <div className="flex justify-between"><span>ROUTING</span><span>OPTIMIZED</span></div>
                </div>
              </div>
              <div className="bg-[#f1eee6] text-[#050505] p-5 w-60 rotate-2 -ml-10 mt-10 shadow-2xl font-mono-meta text-[10px]">
                <div className="font-display text-xl uppercase mb-2">SLA LOG</div>
                <div className="border-t border-[#050505]/20 pt-2 space-y-1.5">
                  <div className="flex justify-between"><span>PROJECTS</span><span>35+ LIVE</span></div>
                  <div className="flex justify-between"><span>UPTIME</span><span>99.98%</span></div>
                  <div className="flex justify-between"><span>SECURITY</span><span>VERIFIED</span></div>
                </div>
              </div>
            </div>

            {/* Right Crediflow-style Giant Readout & Verification Chain */}
            <div className="lg:col-span-6 font-mono-meta space-y-5 relative z-20">
              <div className="flex justify-between border-b border-[#f1eee6]/15 pb-3 text-xs">
                <span className="text-[#aaa79f]">DEPLOYMENT / 0035</span>
                <span className="font-bold text-base">{counted ? '35+ LIVE' : '00'}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[10px]">
                <div><span className="text-[#aaa79f] block">UPTIME</span><strong className="text-sm">{counted ? '99.98%' : '0%'}</strong></div>
                <div><span className="text-[#aaa79f] block">SPEED</span><strong className="text-sm">{counted ? '95+' : '00'}</strong></div>
                <div><span className="text-[#aaa79f] block">DOMAINS</span><strong className="text-sm">3 IN 1</strong></div>
                <div><span className="text-[#aaa79f] block">CERTS</span><strong className="text-sm">12 PRO</strong></div>
              </div>

              <div className="pt-2">
                <div className="text-[10px] text-[#aaa79f] uppercase">ENTERPRISE RELIABILITY</div>
                <div className="font-display text-6xl sm:text-8xl uppercase text-[#f1eee6] leading-none mt-1">
                  {counted ? '99.98%' : '00.00%'}
                </div>
                <div className="mt-4 space-y-1 text-[11px] text-[#aaa79f] uppercase">
                  <div>INFRASTRUCTURE VERIFIED</div>
                  <div>SECURITY AUDITED</div>
                  <div className="text-[#f1eee6]">PRODUCTION DEPLOYED</div>
                </div>
              </div>
            </div>

            {/* Red exit thread descending right into About Fingerprint */}
            <svg
              viewBox="0 0 1200 320"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10"
              fill="none"
            >
              <ScrollPath
                d="M 960 20 C 900 120, 740 160, 760 240 C 780 290, 820 315, 840 320"
                progress={p6}
                strokeWidth={1.8}
              />
            </svg>
          </div>

          <div className="mt-10 flex justify-end">
            <a
              href="https://kirad.pk/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] border-b border-[#f1eee6] pb-1 hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
