import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, ArrowUp, FileText, Star, Award } from 'lucide-react';
import {
  PERSONAL_INFO,
  CERTIFICATIONS,
  TESTIMONIALS,
  PRICING_PLANS,
  SOCIAL_LINKS,
} from './data/portfolioData';
import { ThreadPreloader } from './components/ThreadPreloader';
import { CustomCursor } from './components/CustomCursor';
import { SiteHeader } from './components/SiteHeader';
import { ProjectWorlds } from './components/ProjectWorlds';
import { UntangleModal } from './components/UntangleModal';
import { CvModal } from './components/CvModal';
import { ScrollPath } from './components/ScrollPath';
import { useScrollProgress } from './hooks/useScrollProgress';

const LEFT_CAPS = [
  ['Full-Stack Platforms', 'React, Next.js, TypeScript & modern web architecture.'],
  ['E-Commerce Systems', 'High-conversion storefronts & global payment flows.'],
  ['Google Cloud Architect', 'Professional Cloud Architect (GCP), GKE & IAM.'],
  ['API & Automation', 'Node.js REST APIs, CI/CD & Cloudflare Workers.'],
  ['Technical SEO & Perf', '95+ Core Web Vitals, schema & indexing systems.'],
];

const RIGHT_CAPS = [
  ['Cisco Networking', 'CCNA routing, switching, VLANs, OSPF & BGP core.'],
  ['MikroTik RouterOS', 'MTCNA queues, firewall hardening & site VPNs.'],
  ['Windows Server & AD', 'Active Directory, GPOs, DNS/DHCP & Hyper-V.'],
  ['VMware Virtualization', 'VCP 6.5 ESXi hosts, vCenter HA & data centers.'],
  ['Zero-Trust Security', 'Cisco Cybersecurity, Cloudflare WAF & DR plans.'],
];

export function App() {
  const [isLightHeader, setIsLightHeader] = useState(false);
  const [aboutTab, setAboutTab] = useState<'bio' | 'reviews' | 'plans'>('bio');
  const [showCerts, setShowCerts] = useState(false);
  const [untangling, setUntangling] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const workRef = useRef<HTMLElement>(null);
  const capRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const workProgress = useScrollProgress(workRef, 0.9, 0.15);
  const capProgress = useScrollProgress(capRef, 0.9, 0.15);
  const aboutProgress = useScrollProgress(aboutRef, 0.9, 0.15);
  const contactProgress = useScrollProgress(contactRef, 0.95, 0.15);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll('[data-theme-section]')
    ) as HTMLElement[];

    const headerObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-theme-section');
            setIsLightHeader(theme === 'light');
          }
        }
      },
      { rootMargin: '-4% 0px -88% 0px', threshold: 0 }
    );
    sections.forEach((sec) => headerObs.observe(sec));

    const reveals = Array.from(document.querySelectorAll('.blur-reveal'));
    const revealObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    return () => {
      headerObs.disconnect();
      revealObs.disconnect();
    };
  }, []);

  const triggerUntangle = () => {
    if (untangling) return;
    setUntangling(true);
    window.setTimeout(() => {
      setUntangling(false);
      setContactOpen(true);
    }, 650);
  };

  return (
    <div id="top" className="relative bg-[#050505] text-[#f1eee6] min-h-screen overflow-x-clip">
      <ThreadPreloader />
      <CustomCursor />
      <SiteHeader isLightSection={isLightHeader} onOpenCv={() => setCvOpen(true)} />

      {/* =================================================================
          1. HERO (DARK #050505 — exact frame_00 / frame_03 composition)
         ================================================================= */}
      <section
        data-theme-section="dark"
        className="relative min-h-[100svh] bg-[#050505] text-[#f1eee6] px-5 sm:px-10 pt-24 pb-10 flex flex-col justify-between overflow-hidden"
      >
        {/* Iconic Hero Red Thread weaving from SR across giant letters to target dot */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 88 92
               C 110 210, 260 280, 460 320
               C 310 380, 75 410, 42 465
               C 25 495, 110 515, 290 515
               L 1110 515
               C 1185 515, 1170 598, 1085 604
               C 995 610, 995 510, 1075 515
               C 1135 520, 1115 620, 1075 648
               C 1045 668, 1085 680, 1052 708"
            stroke="#ff3b12"
            strokeWidth="1.9"
            strokeLinecap="round"
            className="animate-hero-thread"
          />
          <circle cx="1048" cy="714" r="10" stroke="#ff3b12" strokeWidth="1.6" />
          <circle cx="1048" cy="714" r="3" fill="#ff3b12" />
        </svg>

        <div className="max-w-[1360px] mx-auto w-full my-auto relative z-10">
          <h1 className="font-display text-[14vw] sm:text-[13.2vw] xl:text-[182px] uppercase tracking-[-0.055em] leading-[0.86] text-[#f1eee6] select-none">
            I ARCHITECT
            <br />
            SYSTEMS
            <br />
            THAT SCALE.
          </h1>
        </div>

        <div className="max-w-[1360px] mx-auto w-full pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 relative z-20">
          <p className="font-mono-meta text-xs sm:text-[13px] text-[#f1eee6]/85 max-w-md leading-relaxed">
            Senior IT Leadership working across enterprise networks, cloud infrastructure, and full-stack platforms in Dubai, UAE.
          </p>

          <a
            href="#work"
            data-cursor="SCROLL"
            className="inline-flex items-center gap-2 font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#aaa79f] hover:text-[#f1eee6] transition-colors shrink-0"
          >
            <span>SCROLL TO FOLLOW THE THREAD</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#ff3b12]" />
          </a>
        </div>
      </section>

      {/* =================================================================
          2. PHILOSOPHY / LIGHTBULB (LIGHT #f1eee6 — exact frame_04 layout)
         ================================================================= */}
      <section
        id="work"
        ref={workRef}
        data-theme-section="light"
        className="relative min-h-[95svh] bg-[#f1eee6] text-[#050505] px-5 sm:px-10 py-20 sm:py-28 flex items-center overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 4-line giant display heading (exact frame_04) */}
          <div className="lg:col-span-7 blur-reveal">
            <h2 className="font-display text-[12.5vw] sm:text-[8.5vw] lg:text-[106px] uppercase tracking-[-0.055em] leading-[0.87]">
              FROM WHAT
              <br />
              <span className="inline-block pl-5 sm:pl-10">TEAMS NEED</span>
              <br />
              TO WHAT
              <br />
              <span className="inline-block pl-4 sm:pl-8">SCALES RIGHT.</span>
            </h2>
            <p className="font-mono-meta text-xs sm:text-sm text-[#66625b] max-w-md mt-8">
              I connect human intent, resilient infrastructure, and modern software systems underneath.
            </p>
          </div>

          {/* Right continuous scroll-drawn organic Lightbulb SVG (exact frame_04) */}
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox="0 0 420 520" className="w-full max-w-[380px] h-auto overflow-visible" fill="none">
              <ScrollPath
                d="M 210 -40
                   L 210 155
                   C 210 265, 222 292, 236 292
                   C 254 292, 252 252, 274 220
                   C 314 172, 344 134, 344 92
                   C 344 26, 286 -12, 210 -12
                   C 134 -12, 76 26, 76 92
                   C 76 146, 118 186, 152 222
                   C 168 240, 174 256, 174 282
                   L 174 338
                   C 174 356, 190 364, 214 364
                   L 280 364
                   C 310 364, 316 408, 282 408
                   L 184 408
                   C 150 408, 144 436, 166 456
                   L 166 500"
                progress={workProgress}
                strokeWidth={1.85}
              />
              {/* Node Labels matching frame_04 */}
              <text x="358" y="102" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">INTENT</text>
              <text x="322" y="392" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">INTERACTION</text>
              <text x="190" y="492" fill="#66625b" fontFamily="IBM Plex Mono" fontSize="11">SYSTEMS</text>
            </svg>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. CAPABILITIES GIANT RED CIRCLE (DARK #050505 — exact frame_05 & 06)
         ================================================================= */}
      <section
        id="capabilities"
        ref={capRef}
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-24 sm:py-32 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto relative">
          {/* Exact 3-line heading with red 3rd line BEHIND IT. */}
          <div className="blur-reveal mb-12 sm:mb-20">
            <h2 className="font-display text-[10vw] sm:text-[6.8vw] lg:text-[92px] uppercase tracking-[-0.05em] leading-[0.89]">
              I DESIGN THE EXPERIENCE.
              <br />
              <span className="inline-block pl-4 sm:pl-8">AND THE INFRASTRUCTURE</span>
              <br />
              <span className="text-[#ff3b12]">BEHIND IT.</span>
            </h2>
          </div>

          {/* Desktop: Exact Giant Red Circle Ring with 5 left & 5 right arc nodes */}
          <div className="relative">
            {/* Top label bar matching PRODUCT DESIGN / AI SYSTEMS */}
            <div className="grid grid-cols-2 max-w-4xl mx-auto mb-8 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#aaa79f]">
              <div className="text-left sm:text-center">FULL-STACK &amp; CLOUD</div>
              <div className="text-right sm:text-center">ENTERPRISE SYSTEMS</div>
            </div>

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[540px]">
              {/* Left Semicircle Items (Right-aligned on desktop) */}
              <div className="lg:col-span-4 space-y-8 lg:text-right relative z-20">
                {LEFT_CAPS.map(([title, desc], i) => (
                  <div
                    key={title}
                    className={`blur-reveal ${
                      i === 0 || i === 4 ? 'lg:pr-0' : i === 1 || i === 3 ? 'lg:pr-8' : 'lg:pr-12'
                    }`}
                  >
                    <h3 className="text-xl sm:text-2xl font-medium text-[#f1eee6] tracking-tight">
                      {title}
                    </h3>
                    <p className="font-mono-meta text-[11px] text-[#aaa79f] mt-1 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Center Giant Scroll-Drawn Red Circle SVG */}
              <div className="hidden lg:flex lg:col-span-4 justify-center items-center relative z-10">
                <svg viewBox="0 0 460 620" className="w-[460px] h-[620px] overflow-visible" fill="none">
                  {/* Top incoming stem */}
                  <ScrollPath
                    d="M 230 -40 L 230 60"
                    progress={Math.min(1, capProgress * 3.5)}
                    strokeWidth={1.8}
                    showTip={false}
                  />
                  {/* Left Semicircle Arc */}
                  <ScrollPath
                    d="M 230 60 A 230 230 0 0 0 230 520"
                    progress={Math.min(1, Math.max(0, (capProgress - 0.1) * 1.45))}
                    strokeWidth={1.8}
                  />
                  {/* Right Semicircle Arc */}
                  <ScrollPath
                    d="M 230 60 A 230 230 0 0 1 230 520"
                    progress={Math.min(1, Math.max(0, (capProgress - 0.1) * 1.45))}
                    strokeWidth={1.8}
                  />
                  {/* Bottom exit stem descending to Project 01 */}
                  <ScrollPath
                    d="M 230 520 L 230 625 C 230 645, 212 652, 200 662"
                    progress={Math.min(1, Math.max(0, (capProgress - 0.72) * 3.5))}
                    strokeWidth={1.8}
                  />
                  {/* 5 Left Arc Nodes + 5 Right Arc Nodes */}
                  {[-62, -31, 0, 31, 62].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const lx = 230 - 230 * Math.cos(rad);
                    const rx = 230 + 230 * Math.cos(rad);
                    const y = 290 + 230 * Math.sin(rad);
                    return (
                      <g key={deg}>
                        <circle cx={lx} cy={y} r="6.5" stroke="#ff3b12" strokeWidth="1.4" fill="#050505" />
                        <circle cx={lx} cy={y} r="2.2" fill="#ff3b12" />
                        <circle cx={rx} cy={y} r="6.5" stroke="#ff3b12" strokeWidth="1.4" fill="#050505" />
                        <circle cx={rx} cy={y} r="2.2" fill="#ff3b12" />
                      </g>
                    );
                  })}
                  <circle cx="230" cy="520" r="3.5" fill="#ff3b12" />
                </svg>
              </div>

              {/* Right Semicircle Items (Left-aligned on desktop) */}
              <div className="lg:col-span-4 space-y-8 lg:text-left relative z-20">
                {RIGHT_CAPS.map(([title, desc], i) => (
                  <div
                    key={title}
                    className={`blur-reveal ${
                      i === 0 || i === 4 ? 'lg:pl-0' : i === 1 || i === 3 ? 'lg:pl-8' : 'lg:pl-12'
                    }`}
                  >
                    <h3 className="text-xl sm:text-2xl font-medium text-[#f1eee6] tracking-tight">
                      {title}
                    </h3>
                    <p className="font-mono-meta text-[11px] text-[#aaa79f] mt-1 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Expandable 12 Verified Certifications Drawer */}
          <div className="mt-16 text-center">
            <button
              type="button"
              onClick={() => setShowCerts((prev) => !prev)}
              data-cursor="CERTS"
              className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#aaa79f] hover:text-[#ff3b12] border-b border-[#f1eee6]/25 hover:border-[#ff3b12] pb-1 transition-colors cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-[#ff3b12]" />
              <span>
                {showCerts ? 'HIDE' : 'INSPECT ALL'} {CERTIFICATIONS.length} VERIFIED CERTIFICATIONS
              </span>
            </button>

            {showCerts && (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono-meta text-left">
                {CERTIFICATIONS.map((c) => (
                  <div key={c.id} className="border border-[#f1eee6]/15 bg-[#11100f] p-4">
                    <div className="text-[10px] text-[#ff3b12] uppercase">
                      {c.code} // {c.issuer}
                    </div>
                    <div className="text-xs font-semibold text-[#f1eee6] mt-1">
                      {c.title}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. SELECTED PROJECTS (6 ALTERNATING WORLDS)
         ================================================================= */}
      <ProjectWorlds />

      {/* =================================================================
          5. ABOUT & INTRICATE FINGERPRINT (LIGHT #f1eee6 — exact frame_10 & 11)
         ================================================================= */}
      <section
        id="about"
        ref={aboutRef}
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-20 sm:py-28 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (exact frame_11 editorial hierarchy) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="blur-reveal">
              <h2 className="font-display text-[11.5vw] sm:text-[7vw] lg:text-[84px] uppercase tracking-[-0.05em] leading-[0.88]">
                EVERY SYSTEM
                <br />
                CARRIES A
                <br />
                HUMAN IMPRINT.
              </h2>
            </div>

            {aboutTab === 'bio' && (
              <>
                <p className="text-lg sm:text-2xl leading-[1.55] text-[#66625b] max-w-xl font-normal">
                  Mine comes from orchestrating resilient enterprise networks, shaping modern web experiences, and engineering systems that never fail under pressure.
                </p>

                <div className="pt-6 border-t border-[#050505]/15">
                  <div className="font-display text-2xl sm:text-3xl uppercase tracking-[-0.03em]">
                    SHARIFUL ISLAM RAYHAN.
                  </div>
                  <div className="font-mono-meta text-xs text-[#66625b] mt-1">
                    Senior IT Leadership. Full-Stack Architect. Dubai, UAE.
                  </div>
                </div>
              </>
            )}

            {aboutTab === 'reviews' && (
              <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                {TESTIMONIALS.map((rev) => (
                  <div key={rev.id} className="border border-[#050505]/20 bg-[#f8f6f0] p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono-meta text-[11px] font-semibold uppercase">
                        {rev.clientName} — {rev.company}
                      </span>
                      <span className="flex items-center gap-0.5 text-[#ff3b12]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </span>
                    </div>
                    <p className="font-mono-meta text-xs text-[#66625b] leading-relaxed">
                      &quot;{rev.review}&quot;
                    </p>
                  </div>
                ))}
              </div>
            )}

            {aboutTab === 'plans' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono-meta">
                {PRICING_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`border p-4 flex flex-col justify-between ${
                      plan.popular ? 'border-[#ff3b12] bg-white' : 'border-[#050505]/20 bg-[#e9e5dc]'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] uppercase text-[#ff3b12]">
                        {plan.popular ? 'POPULAR' : plan.deliveryTime}
                      </div>
                      <div className="font-display text-xl uppercase mt-1">{plan.name}</div>
                      <div className="text-lg font-bold mt-1">
                        {plan.currency} {plan.price.toLocaleString()}
                      </div>
                    </div>
                    <a
                      href={PERSONAL_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-[10px] uppercase underline hover:text-[#ff3b12]"
                    >
                      <span>BOOK</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            )}

            {/* Minimal inline switcher (zero visual clutter) */}
            <div className="flex flex-wrap items-center gap-5 pt-2 font-mono-meta text-[11px] uppercase tracking-[0.12em]">
              {(
                [
                  ['bio', 'BIO'],
                  ['reviews', `REVIEWS (${TESTIMONIALS.length})`],
                  ['plans', 'PLANS (AED 2K–10K)'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAboutTab(key)}
                  data-cursor="TAB"
                  className={`cursor-pointer pb-0.5 transition-colors ${
                    aboutTab === key
                      ? 'text-[#ff3b12] border-b border-[#ff3b12] font-semibold'
                      : 'text-[#66625b] hover:text-[#050505]'
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                data-cursor="CV"
                className="inline-flex items-center gap-1.5 text-[#050505] hover:text-[#ff3b12] border-b border-[#050505] hover:border-[#ff3b12] pb-0.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>VIEW CV</span>
              </button>
            </div>
          </div>

          {/* Right Column: Massive Intricate Scroll-Drawn Red Fingerprint (exact frame_10 & 11) */}
          <div className="lg:col-span-6 flex justify-center">
            <svg viewBox="0 0 420 520" className="w-full max-w-[420px] h-auto overflow-visible" fill="none">
              {/* Outer top entry strand flowing down into concentric organic fingerprint ridges */}
              <ScrollPath
                d="M 190 -40 C 175 18, 210 38, 210 56
                   C 295 56, 362 128, 362 232
                   C 362 340, 315 418, 240 448
                   L 96 520"
                progress={aboutProgress}
                strokeWidth={1.7}
              />
              {[
                'M 122 108 C 165 62, 268 62, 318 128 C 352 178, 344 282, 298 358 C 266 408, 206 430, 148 418',
                'M 96 168 C 110 102, 186 78, 252 94 C 318 110, 336 188, 314 274 C 296 344, 246 394, 172 396',
                'M 86 238 C 86 156, 142 102, 214 106 C 282 110, 312 174, 294 256 C 278 326, 224 374, 152 366',
                'M 94 294 C 98 202, 134 132, 204 128 C 264 124, 288 182, 272 252 C 258 310, 206 348, 148 336',
                'M 118 324 C 112 246, 138 158, 198 152 C 248 148, 266 196, 250 256 C 236 300, 194 322, 158 308',
                'M 142 300 C 138 238, 154 178, 196 176 C 232 174, 242 212, 228 256 C 218 286, 186 298, 166 278',
                'M 168 270 C 166 234, 174 202, 198 202 C 216 202, 220 226, 208 252',
                'M 192 252 C 192 232, 198 220, 202 224',
              ].map((d, idx) => (
                <ScrollPath
                  key={idx}
                  d={d}
                  progress={Math.min(1, Math.max(0, (aboutProgress - idx * 0.05) * 1.45))}
                  strokeWidth={1.6}
                  showTip={false}
                />
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. CONTACT FINALE & TANGLED KNOT (DARK #050505 — exact final_step_45)
         ================================================================= */}
      <footer
        id="contact"
        ref={contactRef}
        data-theme-section="dark"
        className="relative min-h-[100svh] bg-[#050505] text-[#f1eee6] pt-24 pb-10 px-5 sm:px-10 flex flex-col justify-between overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-20">
          {/* Left staggered poster typography */}
          <div className="lg:col-span-7 space-y-10">
            <h2 className="font-display text-[12.5vw] sm:text-[7.5vw] lg:text-[96px] uppercase tracking-[-0.05em] leading-[0.88]">
              HAVE A
              <br />
              <span className="inline-block pl-6 sm:pl-10">PROBLEM</span>
              <br />
              WORTH
              <br />
              UNTANGLING?
            </h2>

            <div>
              <button
                type="button"
                onClick={triggerUntangle}
                data-cursor="TALK"
                className="inline-flex items-center gap-2 font-display text-3xl sm:text-4xl uppercase text-[#f1eee6] border-b-2 border-[#f1eee6] pb-1.5 hover:text-[#ff3b12] hover:border-[#ff3b12] transition-colors cursor-pointer"
              >
                <span>LET&apos;S TALK.</span>
                <ArrowUpRight className="w-7 h-7" />
              </button>
            </div>
          </div>

          {/* Right giant scroll-drawn looping red knot + open circle handle */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <button
              type="button"
              onClick={triggerUntangle}
              data-cursor="UNTANGLE"
              className="group flex flex-col items-center cursor-pointer focus:outline-none"
              aria-label="Pull to untangle contact dialog"
            >
              <svg
                viewBox="0 0 380 420"
                className={`w-full max-w-[360px] h-auto overflow-visible transition-transform duration-700 ${
                  untangling ? 'scale-x-125 scale-y-50 opacity-40' : ''
                }`}
                fill="none"
              >
                <ScrollPath
                  d="M 110 -50
                     C 190 10, 345 45, 340 165
                     C 335 285, 45 295, 40 175
                     C 35 55, 265 25, 285 155
                     C 305 285, 105 355, 90 225
                     C 75 95, 300 95, 310 235
                     C 318 330, 175 340, 210 295
                     C 235 262, 245 340, 245 376"
                  progress={Math.max(0.25, contactProgress)}
                  strokeWidth={1.85}
                  showTip={false}
                />
                <circle
                  cx="245"
                  cy="384"
                  r="7"
                  stroke="#ff3b12"
                  strokeWidth="1.9"
                  fill="#050505"
                  className="group-hover:fill-[#ff3b12] transition-colors"
                />
              </svg>
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#aaa79f] group-hover:text-[#ff3b12] transition-colors mt-1">
                {untangling ? 'UNTANGLING...' : 'PULL TO UNTANGLE'}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="max-w-[1360px] mx-auto w-full pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#aaa79f] relative z-20">
          <a
            href="#top"
            data-cursor="TOP"
            className="inline-flex items-center gap-2 text-[#f1eee6] hover:text-[#ff3b12] transition-colors w-fit"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-[#ff3b12] transition-colors">
              EMAIL
            </a>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ff3b12] transition-colors"
            >
              WHATSAPP
            </a>
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="me noopener noreferrer"
                className="hover:text-[#ff3b12] transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Untangled Contact Modal & CV Modal */}
      <UntangleModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
