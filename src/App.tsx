import React, { useEffect, useState } from 'react';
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
import { ContinuousThread } from './components/ContinuousThread';
import { SiteHeader } from './components/SiteHeader';
import { ProjectWorlds } from './components/ProjectWorlds';
import { UntangleModal } from './components/UntangleModal';
import { CvModal } from './components/CvModal';

export function App() {
  const [isLightHeader, setIsLightHeader] = useState(false);
  const [aboutTab, setAboutTab] = useState<'bio' | 'reviews' | 'plans'>('bio');
  const [showCerts, setShowCerts] = useState(false);
  const [untangling, setUntangling] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  // Header light/dark auto-contrast observer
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

    // Blur-to-sharp reveal observer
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
      <ContinuousThread />
      <SiteHeader isLightSection={isLightHeader} onOpenCv={() => setCvOpen(true)} />

      {/* ================= 1. HERO (DARK #050505) ================= */}
      <section
        data-theme-section="dark"
        className="relative min-h-[100svh] bg-[#050505] text-[#f1eee6] px-5 sm:px-10 pt-28 pb-10 flex flex-col justify-between"
      >
        <div className="max-w-6xl mx-auto w-full my-auto pt-6">
          <div className="font-mono-meta text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#ff3b12] mb-5">
            SHARIFUL ISLAM RAYHAN // DUBAI, UAE
          </div>
          <h1 className="font-display text-[13vw] sm:text-[10.5vw] lg:text-[124px] uppercase tracking-[-0.045em] leading-[0.92]">
            I ARCHITECT
            <br />
            SYSTEMS THAT
            <br />
            SCALE<span className="text-[#ff3b12]">.</span>
          </h1>
        </div>

        <div className="max-w-6xl mx-auto w-full pt-10 border-t border-[#f1eee6]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="font-mono-meta text-xs sm:text-sm text-[#aaa79f] max-w-md leading-relaxed">
            Senior IT Leadership at ICT International LLC. Working across enterprise networks, cloud infrastructure &amp; full-stack platforms.
          </p>

          <a
            href="#work"
            data-cursor="SCROLL"
            className="inline-flex items-center gap-2 font-mono-meta text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#f1eee6] hover:text-[#ff3b12] transition-colors shrink-0"
          >
            <span>SCROLL TO FOLLOW THE THREAD</span>
            <ArrowDown className="w-4 h-4 text-[#ff3b12]" />
          </a>
        </div>
      </section>

      {/* ================= 2. PHILOSOPHY / LIGHTBULB (LIGHT #f1eee6) ================= */}
      <section
        id="work"
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-24 sm:py-32 px-5 sm:px-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="blur-reveal">
            <h2 className="font-display text-[10vw] sm:text-[7vw] lg:text-[82px] uppercase max-w-4xl">
              FROM INFRASTRUCTURE TO WHAT FEELS RIGHT<span className="text-[#ff3b12]">.</span>
            </h2>
            <p className="font-mono-meta text-xs sm:text-sm text-[#66625b] max-w-lg mt-5">
              I connect human intent, resilient network engineering, and modern full-stack software underneath.
            </p>
          </div>

          {/* Central Vermilion SVG Lightbulb Diagram */}
          <div className="mt-14 sm:mt-20 flex justify-center">
            <svg viewBox="0 0 460 280" className="w-full max-w-lg h-auto" fill="none">
              <circle cx="230" cy="120" r="76" stroke="#ff3b12" strokeWidth="1.75" />
              <path
                d="M 198 186 L 262 186 M 204 202 L 256 202 M 214 218 L 246 218"
                stroke="#050505"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Filament thread */}
              <path
                d="M 212 186 L 212 128 C 212 104, 248 104, 248 128 L 248 186"
                stroke="#ff3b12"
                strokeWidth="1.75"
              />
              {/* Node Labels */}
              <circle cx="154" cy="120" r="4.5" fill="#ff3b12" />
              <text x="58" y="124" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">INTENT</text>

              <circle cx="230" cy="44" r="4.5" fill="#ff3b12" />
              <text x="190" y="26" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">INTERACTION</text>

              <circle cx="306" cy="120" r="4.5" fill="#ff3b12" />
              <text x="322" y="124" fill="#050505" fontFamily="IBM Plex Mono" fontSize="11">SYSTEMS</text>
            </svg>
          </div>
        </div>
      </section>

      {/* ================= 3. CAPABILITIES & 12 CERTIFICATIONS (DARK #050505) ================= */}
      <section
        id="capabilities"
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-24 sm:py-32 px-5 sm:px-10 border-t border-[#f1eee6]/15"
      >
        <div className="max-w-6xl mx-auto">
          <div className="blur-reveal">
            <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#ff3b12] block mb-4">
              CAPABILITIES
            </span>
            <h2 className="font-display text-[10vw] sm:text-[6.8vw] lg:text-[78px] uppercase max-w-5xl">
              I DESIGN THE EXPERIENCE. AND THE SYSTEMS BEHIND IT<span className="text-[#ff3b12]">.</span>
            </h2>
          </div>

          {/* Two Parallel Vertical Vermilion Thread Tracks */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
            {/* Column 1: Full-Stack & Cloud */}
            <div>
              <div className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#ff3b12] mb-6">
                01 // FULL-STACK &amp; CLOUD ARCHITECTURE
              </div>
              <ul className="relative pl-7 border-l border-[#ff3b12]/60 space-y-7">
                {[
                  ['Full-Stack Platforms', 'React, Next.js, TypeScript, Astro & high-speed UI systems'],
                  ['E-Commerce Engineering', 'Multi-currency storefronts, checkout funnels & inventory'],
                  ['Google Cloud Architect', 'Professional Cloud Architect (GCP), Kubernetes & IAM'],
                  ['API & Automation', 'Node.js REST APIs, CI/CD pipelines & Cloudflare edge'],
                  ['Technical SEO & Perf', '95+ Core Web Vitals, structured schema & indexing'],
                ].map(([title, desc]) => (
                  <li key={title} className="relative blur-reveal">
                    <span className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-[#050505] border-2 border-[#ff3b12]" />
                    <strong className="font-display text-xl sm:text-2xl uppercase block text-[#f1eee6]">
                      {title}
                    </strong>
                    <small className="font-mono-meta text-xs text-[#aaa79f] block mt-1">
                      {desc}
                    </small>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Network & IT Infrastructure */}
            <div>
              <div className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#ff3b12] mb-6">
                02 // ENTERPRISE NETWORK &amp; SYSTEMS
              </div>
              <ul className="relative pl-7 border-l border-[#ff3b12]/60 space-y-7">
                {[
                  ['Cisco Routing & Switching', 'CCNA, VLAN segmentation, OSPF/BGP & multi-switch core'],
                  ['MikroTik RouterOS', 'MTCNA, QoS queues, IPsec/WireGuard site-to-site VPN'],
                  ['Windows Server & AD DS', 'MCP/MCSA domain controllers, GPOs & Hyper-V clusters'],
                  ['VMware Virtualization', 'VCP 6.5 ESXi hosts, vCenter HA/DRS & data center'],
                  ['Zero-Trust Security', 'Cisco Cybersecurity, Cloudflare WAF & disaster recovery'],
                ].map(([title, desc]) => (
                  <li key={title} className="relative blur-reveal">
                    <span className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-[#050505] border-2 border-[#ff3b12]" />
                    <strong className="font-display text-xl sm:text-2xl uppercase block text-[#f1eee6]">
                      {title}
                    </strong>
                    <small className="font-mono-meta text-xs text-[#aaa79f] block mt-1">
                      {desc}
                    </small>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Expandable 12 Verified Certifications Drawer */}
          <div className="mt-14 pt-8 border-t border-[#f1eee6]/15">
            <button
              type="button"
              onClick={() => setShowCerts((prev) => !prev)}
              data-cursor="CERTS"
              className="inline-flex items-center gap-2.5 font-mono-meta text-xs uppercase tracking-[0.12em] px-4 py-2.5 border border-[#f1eee6]/25 hover:border-[#ff3b12] hover:text-[#ff3b12] transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#ff3b12]" />
              <span>
                {showCerts ? 'HIDE' : 'VIEW ALL'} {CERTIFICATIONS.length} VERIFIED CERTIFICATIONS
              </span>
            </button>

            {showCerts && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono-meta">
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

      {/* ================= 4. SELECTED PROJECTS (6 ALTERNATING WORLDS) ================= */}
      <ProjectWorlds />

      {/* ================= 5. ABOUT, REVIEWS, PRICING & FINGERPRINT (LIGHT #f1eee6) ================= */}
      <section
        id="about"
        data-theme-section="light"
        className="relative bg-[#f1eee6] text-[#050505] py-24 sm:py-32 px-5 sm:px-10 border-t border-[#050505]/10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="blur-reveal">
              <h2 className="font-display text-[10vw] sm:text-[6.2vw] lg:text-[72px] uppercase">
                EVERY SYSTEM CARRIES A HUMAN IMPRINT<span className="text-[#ff3b12]">.</span>
              </h2>
            </div>

            {/* Clean Mode Tabs: Bio / Reviews / Pricing Plans */}
            <div className="inline-flex border border-[#050505]/25 font-mono-meta text-[11px] uppercase">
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
                  className={`px-3.5 py-1.5 transition-colors cursor-pointer ${
                    aboutTab === key
                      ? 'bg-[#050505] text-[#f1eee6]'
                      : 'text-[#050505] hover:bg-[#050505]/5'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {aboutTab === 'bio' && (
              <div className="space-y-6">
                <p className="text-lg sm:text-2xl leading-relaxed text-[#050505]/90 font-medium">
                  {PERSONAL_INFO.extendedBio}
                </p>

                <div className="pt-5 border-t border-[#050505]/20 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-2xl uppercase">
                      {PERSONAL_INFO.name}<span className="text-[#ff3b12]">.</span>
                    </div>
                    <div className="font-mono-meta text-xs text-[#66625b] mt-1">
                      Senior IT Leadership &bull; Systems Architect &bull; Dubai, UAE
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    data-cursor="CV"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#050505] text-[#f1eee6] font-mono-meta text-xs uppercase tracking-[0.1em] hover:bg-[#ff3b12] transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>VIEW / PRINT CV</span>
                  </button>
                </div>
              </div>
            )}

            {aboutTab === 'reviews' && (
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {TESTIMONIALS.map((rev) => (
                  <div key={rev.id} className="border border-[#050505]/20 bg-white p-4">
                    <div className="flex items-center justify-between mb-1.5">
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
                      plan.popular
                        ? 'border-[#ff3b12] bg-white'
                        : 'border-[#050505]/20 bg-[#e9e5dc]'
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
                      <p className="text-[11px] text-[#66625b] mt-2 line-clamp-3">
                        {plan.tagline}
                      </p>
                    </div>
                    <a
                      href={PERSONAL_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-[11px] uppercase underline hover:text-[#ff3b12]"
                    >
                      <span>BOOK NOW</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Continuous Vermilion SVG Fingerprint */}
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox="0 0 320 380" className="w-full max-w-[320px] h-auto" fill="none">
              {[24, 42, 60, 78, 96, 114, 132].map((r, i) => (
                <path
                  key={r}
                  d={`M ${160 - r} ${220 + (i % 2) * 8} C ${160 - r} ${190 - r * 1.1}, ${
                    160 + r
                  } ${190 - r * 1.1}, ${160 + r} ${220 - (i % 2) * 6} C ${160 + r} ${
                    260 + r * 0.45
                  }, ${160 + r * 0.4} ${300 + r * 0.25}, ${160 - r * 0.25} ${320 + i * 3}`}
                  stroke="#ff3b12"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  opacity={1 - i * 0.08}
                />
              ))}
              <circle cx="160" cy="190" r="4" fill="#ff3b12" />
            </svg>
          </div>
        </div>
      </section>

      {/* ================= 6. CONTACT FINALE & THREAD KNOT (DARK #050505) ================= */}
      <footer
        id="contact"
        data-theme-section="dark"
        className="relative bg-[#050505] text-[#f1eee6] py-24 sm:py-32 px-5 sm:px-10 border-t border-[#f1eee6]/15"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Finale Copy & Links */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-[11vw] sm:text-[7vw] lg:text-[84px] uppercase leading-[0.94]">
              HAVE A PROBLEM WORTH UNTANGLING<span className="text-[#ff3b12]">?</span>
            </h2>

            <button
              type="button"
              onClick={triggerUntangle}
              data-cursor="TALK"
              className="inline-flex items-center gap-2 font-display text-3xl sm:text-5xl uppercase text-[#ff3b12] hover:underline underline-offset-8 cursor-pointer"
            >
              <span>LET&apos;S TALK.</span>
              <ArrowUpRight className="w-8 h-8" />
            </button>

            <div className="pt-4 font-mono-meta text-xs text-[#aaa79f] space-y-1.5">
              <div>
                EMAIL:{' '}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#f1eee6] hover:text-[#ff3b12]">
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div>
                WHATSAPP:{' '}
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f1eee6] hover:text-[#ff3b12]"
                >
                  {PERSONAL_INFO.whatsappNumber}
                </a>
              </div>
            </div>

            {/* All 11 Verified Social Links */}
            <div className="flex flex-wrap gap-2 pt-2 font-mono-meta text-[11px] uppercase">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  data-cursor="OPEN"
                  className="px-2.5 py-1 border border-[#f1eee6]/20 text-[#aaa79f] hover:border-[#ff3b12] hover:text-[#ff3b12] transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right Tangled Knot & Pull Handle */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 320 260"
              className={`w-full max-w-[300px] h-auto transition-transform duration-700 ${
                untangling ? 'scale-x-125 scale-y-50 opacity-40' : 'knot-pulse'
              }`}
              fill="none"
            >
              <path
                d="M 40 130 C 90 30, 230 230, 270 110 C 300 20, 70 30, 90 150 C 110 250, 250 190, 210 80 C 180 10, 60 110, 140 190 C 200 245, 285 155, 260 130"
                stroke="#ff3b12"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 65 95 C 145 220, 240 40, 155 55 C 75 70, 125 225, 235 165"
                stroke="#ff3b12"
                strokeWidth="1.5"
                opacity="0.7"
                strokeLinecap="round"
              />
            </svg>

            <button
              type="button"
              onClick={triggerUntangle}
              data-cursor="UNTANGLE"
              className="mt-4 inline-flex items-center gap-3 px-5 py-2.5 border border-[#ff3b12] text-[#f1eee6] font-mono-meta text-xs uppercase tracking-[0.14em] hover:bg-[#ff3b12] hover:text-white transition-colors cursor-pointer"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff3b12] border border-white/60" />
              <span>{untangling ? 'UNTANGLING...' : 'PULL TO UNTANGLE'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="max-w-6xl mx-auto mt-16 pt-6 border-t border-[#f1eee6]/15 flex flex-wrap items-center justify-between gap-4 font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#aaa79f]">
          <span>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name} &bull; ICT INTERNATIONAL LLC
          </span>
          <a
            href="#top"
            data-cursor="TOP"
            className="inline-flex items-center gap-1.5 text-[#f1eee6] hover:text-[#ff3b12] transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>

      {/* Untangled Contact Modal & CV Modal */}
      <UntangleModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
