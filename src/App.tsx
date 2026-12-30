import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Award,
  Star,
  FileText,
  Mail,
  MessageCircle,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  SKILL_PILLARS,
  PRICING_PLANS,
  PROJECTS,
  CERTIFICATIONS,
  TESTIMONIALS,
  SOCIAL_LINKS,
} from './data/portfolioData';
import { CurtainPreloader } from './components/CurtainPreloader';
import { GremlinEyes } from './components/GremlinEyes';
import { ScrollMorphHero } from './components/ScrollMorphHero';
import { CvModal } from './components/CvModal';

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#packages', label: 'Packages' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

const PROJECT_CATEGORIES = [
  'All',
  'Enterprise & IT',
  'E-Commerce',
  'AI & Innovation',
  'Global Trade',
] as const;

const CMY_BORDERS = [
  'border-t-[#ec008c]',
  'border-t-[#f5d800]',
  'border-t-[#2bb6e8]',
];

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  // Silky Awwwards-grade smooth scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation with Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl as HTMLElement, { offset: -72, duration: 1.1 });
      }
    };

    document.addEventListener('click', onAnchorClick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
    };
  }, []);

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#f4f2ed] text-[#0b0b0c] overflow-x-clip">
      {/* Dark Slide-Up Curtain Preloader (exact f_02 / f_06) */}
      <CurtainPreloader />

      {/* Top Dark Announcement Bar (single-line compact on mobile) */}
      <div className="bg-[#0b0b0c] text-[#f4f2ed] px-3 sm:px-8 py-2 font-mono-meta text-[9px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.08em]">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ec008c] animate-pulse shrink-0" />
            <span className="truncate">NOW TAKING ON NEW PROJECTS</span>
          </div>
          <div className="hidden md:block text-[#f4f2ed]/80">
            PACKAGES FROM <span className="text-[#ec008c] font-semibold">AED 2,000</span> &bull; DUBAI, UAE
          </div>
          <div className="flex items-center gap-4 text-[#f4f2ed]/90 shrink-0">
            <a href={PERSONAL_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#ec008c] transition-colors">
              {PERSONAL_INFO.whatsappNumber}
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hidden sm:inline hover:text-[#ec008c] transition-colors">
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-[120] bg-[#f4f2ed]/95 backdrop-blur-md border-b border-[#0b0b0c]/10 px-3 sm:px-8 py-2.5 sm:py-3.5">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-4">
          {/* Left Logo: 3 Mini Interactive CMY Eyes + Wordmark */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <GremlinEyes size="sm" animated={false} />
            <span className="font-display text-sm sm:text-base uppercase tracking-tight text-[#0b0b0c]">
              SHARIFUL RAYHAN
            </span>
          </a>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#0b0b0c]/75">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#0b0b0c] transition-colors flex items-center gap-1.5"
              >
                {idx === 0 && <span className="w-1.5 h-1.5 rounded-full bg-[#ec008c]" />}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Pill CTAs (Hot Pink + Solid Black, exact f_00) */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="px-4 py-2 rounded-full bg-[#ec008c] text-white text-xs font-bold hover:bg-[#d1007b] transition-colors cursor-pointer"
            >
              View CV
            </button>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0b0b0c] text-white text-xs font-bold hover:bg-[#0b0b0c]/85 transition-colors"
            >
              <span>Get a quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg border border-[#0b0b0c]/15 cursor-pointer"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenu && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#0b0b0c]/10 flex flex-col gap-2.5 pb-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="text-sm font-bold py-1 hover:text-[#ec008c]"
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenu(false);
                  setCvOpen(true);
                }}
                className="flex-1 py-2.5 rounded-full bg-[#ec008c] text-white text-xs font-bold cursor-pointer"
              >
                View CV
              </button>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded-full bg-[#0b0b0c] text-white text-xs font-bold text-center"
              >
                Get a quote &rarr;
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= 1. SCROLL-MORPHING HERO ================= */}
      <ScrollMorphHero />

      {/* ================= 2. SERVICES (3 CMY PILLARS) ================= */}
      <section id="services" className="py-14 sm:py-28 px-4 sm:px-8 border-t border-[#0b0b0c]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#ec008c]" />
            <span className="w-2 h-2 rounded-full bg-[#f5d800]" />
            <span className="w-2 h-2 rounded-full bg-[#2bb6e8]" />
            <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#66635c]">
              CORE SERVICES
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-6xl uppercase tracking-tight max-w-3xl">
            THREE DOMAINS. ONE ARCHITECT.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {SKILL_PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                className={`rounded-xl bg-[#e9e6de] border border-[#0b0b0c]/15 border-t-[5px] ${CMY_BORDERS[i % 3]} p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="font-mono-meta text-xs uppercase text-[#66635c] mb-2">
                    0{i + 1} // CAPABILITY
                  </div>
                  <h3 className="font-display text-2xl uppercase text-[#0b0b0c]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#66635c] leading-relaxed mt-3">
                    {pillar.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-6">
                  {pillar.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#f4f2ed] border border-[#0b0b0c]/10 font-mono-meta text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. PACKAGES (AED 2K / 5K / 10K) ================= */}
      <section id="packages" className="py-14 sm:py-28 px-4 sm:px-8 bg-[#e9e6de]/60 border-t border-[#0b0b0c]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#ec008c] font-semibold">
                TRANSPARENT PRICING
              </span>
              <h2 className="font-display text-3xl sm:text-6xl uppercase tracking-tight mt-2">
                BUILT PROPERLY. PRICED FAIRLY.
              </h2>
            </div>
            <p className="text-sm text-[#66635c] max-w-sm">
              Clear deliverables, enterprise SLA standards, and direct engineering support in Dubai &amp; globally.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_PLANS.map((plan, idx) => (
              <div
                key={plan.id}
                className={`rounded-2xl p-7 flex flex-col justify-between border ${
                  plan.popular
                    ? 'bg-[#0b0b0c] text-[#f4f2ed] border-[#0b0b0c] shadow-xl'
                    : `bg-[#f4f2ed] text-[#0b0b0c] border-[#0b0b0c]/15 border-t-[5px] ${CMY_BORDERS[idx % 3]}`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-xs uppercase tracking-wider opacity-70">
                      {plan.deliveryTime}
                    </span>
                    {plan.popular && (
                      <span className="px-3 py-1 rounded-full bg-[#ec008c] text-white font-mono-meta text-[10px] font-bold uppercase">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl uppercase mt-3">{plan.name}</h3>
                  <div className="font-display text-4xl sm:text-5xl mt-2">
                    {plan.currency} {plan.price.toLocaleString()}
                  </div>
                  <p className={`text-xs sm:text-sm mt-3 leading-relaxed ${plan.popular ? 'text-[#f4f2ed]/75' : 'text-[#66635c]'}`}>
                    {plan.tagline}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-xs sm:text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#ec008c] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-xs font-bold transition-colors ${
                    plan.popular
                      ? 'bg-[#ec008c] text-white hover:bg-[#d1007b]'
                      : 'bg-[#0b0b0c] text-white hover:bg-[#ec008c]'
                  }`}
                >
                  <span>Book {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. PORTFOLIO (11 LIVE DEPLOYMENTS) ================= */}
      <section id="portfolio" className="py-20 sm:py-28 px-4 sm:px-8 border-t border-[#0b0b0c]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#66635c]">
                SELECTED DEPLOYMENTS ({PROJECTS.length})
              </span>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight mt-2">
                WORK THAT SHIPS.
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0b0b0c] text-white'
                      : 'bg-[#e9e6de] text-[#0b0b0c]/75 hover:bg-[#0b0b0c]/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-xl bg-[#e9e6de] border border-[#0b0b0c]/15 border-t-[4px] ${CMY_BORDERS[idx % 3]} overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all`}
              >
                <div>
                  {/* Mini browser chrome strip */}
                  <div className="px-4 py-2 bg-[#f4f2ed] border-b border-[#0b0b0c]/10 flex items-center justify-between font-mono-meta text-[10px] text-[#66635c]">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#ec008c]" />
                      <span className="w-2 h-2 rounded-full bg-[#f5d800]" />
                      <span className="w-2 h-2 rounded-full bg-[#2bb6e8]" />
                    </div>
                    <span className="truncate ml-2">{project.category}</span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl sm:text-2xl uppercase text-[#0b0b0c] group-hover:text-[#ec008c] transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-[#0b0b0c]/50 group-hover:text-[#ec008c] shrink-0" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#66635c] leading-relaxed mt-2.5">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-[#f4f2ed] font-mono-meta text-[10px] text-[#0b0b0c]/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. CREDENTIALS (12 CERTIFICATIONS) ================= */}
      <section id="credentials" className="py-14 sm:py-28 px-4 sm:px-8 bg-[#e9e6de]/60 border-t border-[#0b0b0c]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.14em] text-[#ec008c] font-semibold">
            <Award className="w-4 h-4" />
            <span>VERIFIED ACCREDITATIONS ({CERTIFICATIONS.length})</span>
          </div>
          <h2 className="font-display text-3xl sm:text-6xl uppercase tracking-tight mt-2 mb-8 sm:mb-10">
            CERTIFIED ACROSS CLOUD &amp; NETWORKS.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={cert.id}
                className={`rounded-xl bg-[#f4f2ed] border border-[#0b0b0c]/15 border-t-[3px] ${CMY_BORDERS[i % 3]} p-5`}
              >
                <div className="font-mono-meta text-[10px] uppercase text-[#66635c] flex justify-between gap-2">
                  <span>{cert.issuer}</span>
                  <span className="font-semibold text-[#0b0b0c]">{cert.code}</span>
                </div>
                <h3 className="font-bold text-sm sm:text-base mt-2 text-[#0b0b0c] leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-[#66635c] mt-2 line-clamp-2">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. ABOUT & VERIFIED REVIEWS ================= */}
      <section id="about" className="py-20 sm:py-28 px-4 sm:px-8 border-t border-[#0b0b0c]/10">
        <div className="max-w-[1320px] mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="pink-stripes rounded-2xl p-4 sm:p-5">
                <img
                  src="/Rayhan.jpg"
                  alt="Shariful Islam Rayhan"
                  className="w-full aspect-[4/5] object-cover object-top rounded-xl shadow-xl"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#ec008c] font-semibold">
                ABOUT THE ARCHITECT
              </span>
              <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight">
                {PERSONAL_INFO.name}
              </h2>
              <p className="text-base sm:text-lg text-[#0b0b0c]/85 leading-relaxed">
                {PERSONAL_INFO.extendedBio}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCvOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ec008c] text-white text-xs font-bold hover:bg-[#d1007b] transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View / Print Full CV</span>
                </button>
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b0b0c] text-white text-xs font-bold hover:bg-[#0b0b0c]/85 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </div>
          </div>

          {/* Verified Client Reviews */}
          <div>
            <h3 className="font-display text-3xl sm:text-4xl uppercase mb-6">
              VERIFIED CLIENT REVIEWS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TESTIMONIALS.map((rev, i) => (
                <div
                  key={rev.id}
                  className={`rounded-xl bg-[#e9e6de] border border-[#0b0b0c]/15 border-t-[4px] ${CMY_BORDERS[i % 3]} p-6 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#ec008c] mb-3">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-[#0b0b0c]/80 leading-relaxed">
                      &quot;{rev.review}&quot;
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#0b0b0c]/10">
                    <div className="font-bold text-sm">{rev.clientName}</div>
                    <div className="font-mono-meta text-[11px] text-[#66635c]">
                      {rev.clientRole} &bull; {rev.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. DARK EDITORIAL FOOTER (MATCHING CURTAIN) ================= */}
      <footer id="contact" className="bg-[#0b0b0c] text-[#f4f2ed] pt-20 pb-8 px-4 sm:px-8 overflow-hidden">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <GremlinEyes size="sm" animated={false} />
                <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#ec008c]">
                  LET&apos;S BUILD SOMETHING THAT WORKS HARDER
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.92]">
                READY TO START YOUR PROJECT?
              </h2>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#ec008c] text-white text-xs font-bold hover:bg-[#d1007b] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp {PERSONAL_INFO.whatsappNumber}</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/25 text-white text-xs font-bold hover:border-[#ec008c] hover:text-[#ec008c] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <div className="font-mono-meta text-xs uppercase tracking-[0.14em] text-white/50 mb-3">
                  VERIFIED SOCIAL PROFILES (11)
                </div>
                <div className="flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#ec008c] text-xs font-semibold transition-colors"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono-meta text-xs text-white/60">
                <MapPin className="w-4 h-4 text-[#ec008c]" />
                <span>{PERSONAL_INFO.location} &bull; {PERSONAL_INFO.company}</span>
              </div>
            </div>
          </div>

          {/* Full Name Editorial Watermark (SVG auto-scales edge-to-edge with zero clipping) */}
          <div className="pt-8 select-none">
            <svg viewBox="0 0 1340 116" className="w-full h-auto block" role="img" aria-label="Shariful Islam Rayhan">
              <text
                x="670"
                y="95"
                textAnchor="middle"
                fill="#2c2c33"
                fontFamily="Archivo, sans-serif"
                fontWeight="900"
                fontSize="94"
                letterSpacing="-3"
              >
                SHARIFUL ISLAM RAYHAN
              </text>
            </svg>
          </div>
        </div>
      </footer>

      {/* Printable / Copyable CV Modal */}
      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
