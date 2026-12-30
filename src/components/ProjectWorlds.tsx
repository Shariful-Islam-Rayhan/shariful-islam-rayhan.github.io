import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const ProjectWorlds: React.FC = () => {
  const [region, setRegion] = useState<'DUBAI' | 'GLOBAL'>('DUBAI');
  const [counted, setCounted] = useState(false);
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = countRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCounted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div id="projects" className="relative">
      {/* ================= 01 / ENTERPRISE IT — ICT INT'L (LIGHT) ================= */}
      <section
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#050505]/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="font-mono-meta text-xs uppercase tracking-[0.1em] text-[#66625b]">
              01 / Enterprise IT &amp; Infrastructure
            </span>
            {/* Interactive Toggle matching EIGNA INDIA/US */}
            <div className="inline-flex border border-[#050505]/25 font-mono-meta text-[11px] uppercase">
              {(['DUBAI', 'GLOBAL'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRegion(tab)}
                  data-cursor="SWITCH"
                  className={`px-3 py-1 transition-colors cursor-pointer ${
                    region === tab
                      ? 'bg-[#ff3b12] text-white'
                      : 'bg-transparent text-[#050505] hover:bg-[#050505]/5'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <p className="font-mono-meta text-xs sm:text-sm text-[#66625b] max-w-md mb-4">
            Flagship enterprise IT portal &amp; mission-critical network architecture at ICT International LLC.
          </p>

          <a
            href="https://ict-international.ae/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="EXPLORE"
            className="block font-display text-[13vw] sm:text-[10vw] lg:text-[118px] uppercase text-[#050505] hover:text-[#ff3b12] transition-colors"
          >
            ICT INT&apos;L
          </a>

          {/* Architectural Blueprint + Live Telemetry SVG */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center world-breathe">
            <div className="lg:col-span-7 border border-[#050505]/20 p-5 sm:p-7 bg-[#e9e5dc]">
              <svg viewBox="0 0 520 200" className="w-full h-auto" fill="none">
                <rect x="12" y="16" width="140" height="72" stroke="#050505" strokeWidth="1.5" />
                <text x="24" y="42" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">CORE ROUTING</text>
                <text x="24" y="64" fill="#66625b" fontFamily="IBM Plex Mono" fontSize="10">CISCO / MIKROTIK</text>

                <rect x="190" y="16" width="140" height="72" stroke="#050505" strokeWidth="1.5" />
                <text x="202" y="42" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">ACTIVE DIR</text>
                <text x="202" y="64" fill="#66625b" fontFamily="IBM Plex Mono" fontSize="10">WINDOWS SERVER</text>

                <rect x="368" y="16" width="140" height="72" stroke="#ff3b12" strokeWidth="1.75" />
                <text x="380" y="42" fill="#ff3b12" fontFamily="IBM Plex Mono" fontSize="11">CLOUD EDGE</text>
                <text x="380" y="64" fill="#050505" fontFamily="IBM Plex Mono" fontSize="10">ZERO-TRUST WAF</text>

                <path d="M 152 52 L 190 52 M 330 52 L 368 52" stroke="#ff3b12" strokeWidth="2" />
                <path d="M 82 88 L 82 145 L 438 145 L 438 88" stroke="#050505" strokeWidth="1.2" strokeDasharray="5 5" />
                <circle cx="260" cy="145" r="6" fill="#ff3b12" />
                <text x="205" y="176" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">
                  {region === 'DUBAI' ? 'UAE SLA: 99.98% UPTIME' : 'GLOBAL: 35+ DEPLOYMENTS'}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 font-mono-meta">
              <div className="border border-[#050505]/20 p-4 bg-[#f1eee6]">
                <div className="text-[10px] text-[#66625b] uppercase">Network Uptime</div>
                <div className="text-2xl sm:text-3xl font-bold mt-1 text-[#050505]">
                  {region === 'DUBAI' ? '99.98%' : '99.99%'}
                </div>
              </div>
              <div className="border border-[#050505]/20 p-4 bg-[#f1eee6]">
                <div className="text-[10px] text-[#66625b] uppercase">Managed Nodes</div>
                <div className="text-2xl sm:text-3xl font-bold mt-1 text-[#ff3b12]">
                  {region === 'DUBAI' ? '42+' : '120+'}
                </div>
              </div>
              <div className="col-span-2 border border-[#050505]/20 p-4 bg-[#f1eee6] flex items-center justify-between">
                <span className="text-xs uppercase">Role: Senior IT Leadership</span>
                <span className="text-xs text-[#ff3b12] font-semibold">LIVE</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="https://ict-international.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= 02 / E-COMMERCE — VOKRE & WASTI (DARK) ================= */}
      <section
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#f1eee6]/15"
      >
        <div className="max-w-6xl mx-auto">
          <span className="font-mono-meta text-xs uppercase tracking-[0.1em] text-[#aaa79f] block mb-4">
            02 / E-Commerce Engineering
          </span>
          <p className="font-mono-meta text-xs sm:text-sm text-[#aaa79f] max-w-md mb-4">
            High-conversion storefronts engineered for European fashion (Vokre Portugal) &amp; artisan leather (Wasti).
          </p>

          <a
            href="https://vokre.pt/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="EXPLORE"
            className="block font-display text-[13vw] sm:text-[10vw] lg:text-[118px] uppercase text-[#f1eee6] hover:text-[#ff3b12] transition-colors"
          >
            VOKRE
          </a>

          {/* Orbit-style Prompt & Branch Telemetry Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            <div className="border border-[#f1eee6]/25 p-5 bg-[#11100f] -rotate-1">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#ff3b12] mb-2">
                CHECKOUT · CURRENCY · SEO
              </div>
              <div className="font-display text-xl uppercase">VOKRE.PT</div>
              <p className="font-mono-meta text-xs text-[#aaa79f] mt-2">
                +38% conversion boost, multi-currency EU checkout, mobile-first UX.
              </p>
            </div>

            <div className="hidden md:flex justify-center">
              <svg viewBox="0 0 180 80" className="w-40 h-20" fill="none">
                <path d="M 0 40 L 180 40" stroke="#ff3b12" strokeWidth="2" />
                <circle cx="90" cy="40" r="10" stroke="#ff3b12" strokeWidth="2" fill="#050505" />
                <circle cx="90" cy="40" r="3" fill="#ff3b12" />
              </svg>
            </div>

            <div className="border border-[#f1eee6]/25 p-5 bg-[#11100f] rotate-1">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#ff3b12] mb-2">
                ARTISAN · GLOBAL ORDERING
              </div>
              <div className="font-display text-xl uppercase">WASTI.PK</div>
              <p className="font-mono-meta text-xs text-[#aaa79f] mt-2">
                Bespoke handcrafted leather storefront with fast asset optimization.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href="https://vokre.pt/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE VOKRE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://wasti.pk/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE WASTI</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= 03 / AI & INNOVATION — ZILK & CALTOR (LIGHT) ================= */}
      <section
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#050505]/10"
      >
        <div className="max-w-6xl mx-auto">
          <span className="font-mono-meta text-xs uppercase tracking-[0.1em] text-[#66625b] block mb-4">
            03 / AI &amp; Futuristic Platforms
          </span>
          <p className="font-mono-meta text-xs sm:text-sm text-[#66625b] max-w-md mb-4">
            Next-generation AI engineering portals with sleek interactive motion &amp; sub-second API pipelines.
          </p>

          <a
            href="https://zilk.ai/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="EXPLORE"
            className="block font-display text-[13vw] sm:text-[10vw] lg:text-[118px] uppercase text-[#050505] hover:text-[#ff3b12] transition-colors"
          >
            ZILK.AI
          </a>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-5 border border-[#050505]/20 bg-white p-5">
              <div className="font-mono-meta text-[10px] text-[#66625b] uppercase mb-2">
                AGENTIC PROMPT PIPELINE
              </div>
              <p className="font-mono-meta text-xs sm:text-sm text-[#050505]">
                &quot;Deploy scalable AI web interface with 95+ Lighthouse performance.&quot;
              </p>
            </div>

            <div className="md:col-span-7 border border-[#050505]/20 bg-[#e9e5dc] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono-meta text-[10px] text-[#66625b] uppercase">
                  PLATFORM STACK
                </div>
                <div className="font-display text-2xl uppercase mt-1">
                  ZILK.AI + CALTOR.AI
                </div>
              </div>
              <div className="font-mono-meta text-right">
                <div className="text-[10px] text-[#66625b] uppercase">Benchmark</div>
                <div className="text-xl font-bold text-[#ff3b12]">98 / 100</div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href="https://zilk.ai/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE ZILK.AI</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://caltor.ai/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE CALTOR.AI</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= 04 / INDUSTRIAL & TRADE — NEXTGEN & PJS (DARK) ================= */}
      <section
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#f1eee6]/15"
      >
        <div className="max-w-6xl mx-auto">
          <span className="font-mono-meta text-xs uppercase tracking-[0.1em] text-[#aaa79f] block mb-4">
            04 / Industrial &amp; Global Trade
          </span>
          <p className="font-mono-meta text-xs sm:text-sm text-[#aaa79f] max-w-md mb-4">
            Heavy-industry engineering catalogs &amp; international export-import logistics portals.
          </p>

          <a
            href="https://nextgenfe.ae/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="EXPLORE"
            className="block font-display text-[13vw] sm:text-[10vw] lg:text-[118px] uppercase text-[#f1eee6] hover:text-[#ff3b12] transition-colors"
          >
            NEXTGEN
          </a>

          {/* Papertrail-style Overlapping Specification Sheets */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div className="border border-[#f1eee6]/25 bg-[#11100f] p-6 -rotate-1 relative">
              <div className="font-mono-meta text-[10px] text-[#aaa79f] uppercase">
                SPECIFICATION SHEET // UAE
              </div>
              <div className="font-display text-2xl uppercase mt-2">NEXTGENFE.AE</div>
              <div className="mt-4 border border-[#ff3b12] p-3 font-mono-meta text-xs flex justify-between">
                <span>STATUS: VERIFIED</span>
                <span className="text-[#ff3b12]">INDUSTRIAL B2B</span>
              </div>
            </div>

            <div className="border border-[#f1eee6]/25 bg-[#11100f] p-6 rotate-1">
              <div className="font-mono-meta text-[10px] text-[#aaa79f] uppercase">
                TRADE MANIFEST // GLOBAL
              </div>
              <div className="font-display text-2xl uppercase mt-2">PJSGLOBAL.COM</div>
              <div className="mt-4 border border-[#f1eee6]/20 p-3 font-mono-meta text-xs flex justify-between text-[#aaa79f]">
                <span>SUPPLY CHAIN</span>
                <span>EXPORT / IMPORT</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href="https://nextgenfe.ae/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE NEXTGEN</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="http://pjsglobal.com/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE PJS GLOBAL</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= 05 / CORPORATE & LUXURY REAL ESTATE (LIGHT) ================= */}
      <section
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#050505]/10"
      >
        <div className="max-w-6xl mx-auto">
          <span className="font-mono-meta text-xs uppercase tracking-[0.1em] text-[#66625b] block mb-4">
            05 / Corporate &amp; Real Estate
          </span>
          <p className="font-mono-meta text-xs sm:text-sm text-[#66625b] max-w-md mb-4">
            Executive consulting hubs (Nextpath, Nexttech) &amp; luxury property showcase (Pasha1).
          </p>

          <a
            href="https://nextpath.ae/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="EXPLORE"
            className="block font-display text-[13vw] sm:text-[10vw] lg:text-[118px] uppercase text-[#050505] hover:text-[#ff3b12] transition-colors"
          >
            NEXTPATH
          </a>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-meta">
            {[
              { name: 'NEXTPATH.AE', tag: 'Consulting & Strategy', url: 'https://nextpath.ae/' },
              { name: 'NEXTTECH.AE', tag: 'Managed IT Portal', url: 'https://nexttech.ae/' },
              { name: 'PASHA1.COM', tag: 'Luxury Real Estate', url: 'https://pasha1.com/' },
            ].map((site) => (
              <a
                key={site.name}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                className="border border-[#050505]/20 bg-white p-5 hover:border-[#ff3b12] transition-colors group"
              >
                <div className="text-[10px] text-[#66625b] uppercase">{site.tag}</div>
                <div className="font-display text-2xl uppercase mt-2 flex items-center justify-between">
                  <span>{site.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#ff3b12] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 06 / HIGH-VOLUME RETAIL — KIRAD (DARK) ================= */}
      <section
        ref={countRef}
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-20 sm:py-28 px-5 sm:px-10 border-t border-[#f1eee6]/15"
      >
        <div className="max-w-6xl mx-auto">
          <span className="font-mono-meta text-xs uppercase tracking-[0.1em] text-[#aaa79f] block mb-4">
            06 / High-Volume Retail &amp; Scale
          </span>
          <p className="font-mono-meta text-xs sm:text-sm text-[#aaa79f] max-w-md mb-4">
            High-traffic retail marketplace with instant search indexing, order routing, &amp; server tuning.
          </p>

          <a
            href="https://kirad.pk/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="EXPLORE"
            className="block font-display text-[13vw] sm:text-[10vw] lg:text-[118px] uppercase text-[#f1eee6] hover:text-[#ff3b12] transition-colors"
          >
            KIRAD
          </a>

          {/* Crediflow-style Counting Metrics */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono-meta">
            {[
              { label: 'TOTAL DEPLOYMENTS', val: counted ? '35+' : '00' },
              { label: 'NETWORK SLA', val: counted ? '99.98%' : '0.00%' },
              { label: 'SPEED SCORE', val: counted ? '95+' : '00' },
              { label: 'PIPELINE STATUS', val: counted ? 'DEPLOYED' : 'QUEUED' },
            ].map((m) => (
              <div key={m.label} className="border border-[#f1eee6]/20 bg-[#11100f] p-5">
                <div className="text-[10px] text-[#aaa79f] uppercase">{m.label}</div>
                <div className="text-2xl sm:text-3xl font-bold mt-2 text-[#ff3b12] transition-all duration-700">
                  {m.val}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="https://kirad.pk/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#ff3b12] transition-colors"
            >
              <span>EXPLORE KIRAD</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
