import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Folder,
  FolderOpen,
  FileText,
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Download,
  Linkedin,
  Github,
  Instagram,
  Facebook,
  Youtube,
  User,
  Code2,
  Briefcase,
  Award,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECTS,
  CERTIFICATIONS,
  SKILL_PILLARS,
  SOCIAL_LINKS,
} from './data/portfolioData';
import { PuppetStage, SectionId } from './components/PuppetStage';
import { NavOverlay } from './components/NavOverlay';
import { TornBriefModal, BriefData } from './components/TornBriefModal';
import { CardDeck } from './components/CardDeck';
import { CvModal } from './components/CvModal';

const CATEGORY_ORDER = [
  'Enterprise & IT',
  'E-Commerce',
  'AI & Innovation',
  'Global Trade',
] as const;

export function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    'Enterprise & IT': true,
    'E-Commerce': false,
    'AI & Innovation': false,
    'Global Trade': false,
  });
  const [activeBrief, setActiveBrief] = useState<BriefData | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [cvLoading, setCvLoading] = useState(false);

  const groupedProjects = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: PROJECTS.filter((p) => p.category === category),
    }));
  }, []);

  useEffect(() => {
    const root = stageRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll('[data-section]')
    ) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            const id = entry.target.getAttribute('data-section') as SectionId;
            if (id) setActiveSection(id);
          }
        }
      },
      { root, threshold: [0.45, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      const maxScroll = Math.max(1, root.scrollHeight - root.clientHeight);
      const ratio = Math.min(1, Math.max(0, root.scrollTop / maxScroll));
      setScrollProgress(ratio * 4);
    };

    handleScroll();
    root.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      root.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: SectionId) => {
    const el = stageRef.current?.querySelector<HTMLElement>(`[data-section="${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleFolder = (category: string) => {
    setOpenFolders((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const handleOpenCv = () => {
    if (cvLoading) return;
    setCvLoading(true);
    window.setTimeout(() => {
      setCvLoading(false);
      setCvOpen(true);
    }, 450);
  };

  const renderSocialIcon = (name: string) => {
    switch (name) {
      case 'LinkedIn':
        return <Linkedin className="w-4 h-4" />;
      case 'GitHub':
        return <Github className="w-4 h-4" />;
      case 'Instagram':
        return <Instagram className="w-4 h-4" />;
      case 'Facebook':
        return <Facebook className="w-4 h-4" />;
      case 'YouTube':
        return <Youtube className="w-4 h-4" />;
      case 'About.me':
        return <User className="w-4 h-4" />;
      case 'DEV':
        return <Code2 className="w-4 h-4" />;
      case 'Crunchbase':
        return <Briefcase className="w-4 h-4" />;
      case 'TikTok':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.84 4.84 0 0 1-1-.1z" />
          </svg>
        );
      case 'X':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      case 'Medium':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
          </svg>
        );
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  return (
    <div className="relative bg-[#f5f5f5] text-[#1c1c1c] min-h-screen overflow-hidden">
      {/* Fixed Left / Bottom Crossfading 3D Character Stage */}
      <PuppetStage activeSection={activeSection} scrollProgress={scrollProgress} />

      {/* Top-Right Menu + Right Progress Dots */}
      <NavOverlay
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenCv={handleOpenCv}
      />

      {/* Scroll-Snap Content Column */}
      <main ref={stageRef} className="snap-stage relative z-20">
        {/* ================= 1. HERO ================= */}
        <section
          id="home"
          data-section="home"
          className="snap-section flex flex-col justify-start lg:justify-center lg:ml-[46%] lg:w-[54%] px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 pb-[44svh] lg:py-16"
        >
          <div className="max-w-xl pr-10 lg:pr-14">
            <p className="text-lg sm:text-xl font-medium text-black/55 mb-2">Hi,</p>
            <h1 className="text-4xl sm:text-6xl xl:text-[64px] font-bold tracking-tight leading-[1.06] text-[#1c1c1c]">
              I architect.
              <br />
              Systems scale.
              <br />
              Simple.
            </h1>

            <p className="mt-5 text-sm sm:text-base text-black/65 leading-relaxed max-w-md">
              {PERSONAL_INFO.shortBio}
            </p>

            {/* Designer Identity (Visible on BOTH Mobile & Desktop) */}
            <div className="mt-6 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <a
                  href="https://www.linkedin.com/in/shariful-is-rayhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg font-bold text-[#1c1c1c] hover:underline"
                >
                  {PERSONAL_INFO.name}
                </a>
                <p className="text-xs sm:text-sm text-black/55 font-medium">
                  Full-Stack Developer &bull; Network Engineer &bull; Dubai, UAE
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('works')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/10 shadow-sm text-xs font-bold text-[#1c1c1c] hover:bg-[#1c1c1c] hover:text-white transition-colors cursor-pointer"
              >
                <span>Explore Works</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ================= 2. WORKS (OS FOLDER TREE) ================= */}
        <section
          id="works"
          data-section="works"
          className="snap-section flex flex-col justify-start lg:justify-center lg:ml-[46%] lg:w-[54%] px-6 sm:px-10 lg:px-14 pt-14 sm:pt-16 pb-[44svh] lg:py-12"
        >
          <div className="max-w-xl pr-8 lg:pr-12">
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Works</h2>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/5 text-black/60">
                {PROJECTS.length} Deployments
              </span>
            </div>

            <div className="bg-white/85 backdrop-blur-sm rounded-2xl border border-black/10 shadow-[0_12px_36px_rgba(0,0,0,0.06)] p-4 sm:p-5 max-h-[52svh] lg:max-h-[64svh] overflow-y-auto clean-scroll space-y-2">
              {groupedProjects.map(({ category, items }) => {
                const isOpen = !!openFolders[category];
                return (
                  <div key={category} className="border-b border-black/5 last:border-b-0 pb-2 last:pb-0">
                    <button
                      type="button"
                      onClick={() => toggleFolder(category)}
                      className="w-full flex items-center justify-between py-2 px-2 rounded-xl hover:bg-black/5 transition-colors cursor-pointer text-left"
                    >
                      <span className="flex items-center gap-2.5 font-bold text-sm sm:text-base text-[#1c1c1c]">
                        {isOpen ? (
                          <FolderOpen className="w-4 h-4 text-black/75 shrink-0" />
                        ) : (
                          <Folder className="w-4 h-4 text-black/55 shrink-0" />
                        )}
                        <span>{category}</span>
                      </span>
                      <span className="text-xs font-semibold text-black/45">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="ml-4 pl-3 border-l border-black/15 mt-1 space-y-1.5">
                        {items.map((project) => (
                          <div
                            key={project.id}
                            className="flex flex-wrap items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg hover:bg-black/[0.03] transition-colors"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="w-3.5 h-3.5 text-black/40 shrink-0" />
                              <span className="text-xs sm:text-sm font-semibold text-[#1c1c1c] truncate">
                                {project.title}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveBrief({
                                    title: project.title,
                                    subtitle: `${project.category} • ${project.role}`,
                                    body: project.description,
                                    meta: project.highlights,
                                    tags: project.technologies,
                                    url: project.url,
                                    urlLabel: 'Visit Live Website',
                                  })
                                }
                                className="px-2.5 py-1 rounded-full bg-[#f4ebd0] border border-black/15 text-[11px] font-bold text-[#1c1c1c] hover:bg-[#eadcb5] transition-colors cursor-pointer"
                              >
                                brief
                              </button>
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1c1c1c] text-white text-[11px] font-bold hover:bg-black/80 transition-colors"
                              >
                                <span>Live</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-black/45 mt-2.5">
              Tap any folder to expand &bull; Click <strong>brief</strong> to open the torn-paper project note.
            </p>
          </div>
        </section>

        {/* ================= 3. JOURNEY & CREDENTIALS ================= */}
        <section
          id="timeline"
          data-section="timeline"
          className="snap-section flex flex-col justify-start lg:justify-center lg:ml-[46%] lg:w-[54%] px-6 sm:px-10 lg:px-14 pt-14 sm:pt-16 pb-[44svh] lg:py-12"
        >
          <div className="max-w-xl pr-8 lg:pr-12 space-y-5">
            <div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                The IT &amp; Design Journey
              </h2>
              <p className="text-xs sm:text-sm text-black/55 mt-1">
                {PERSONAL_INFO.company} &bull; Enterprise Networks &amp; Full-Stack Systems
              </p>
            </div>

            {/* Dashed S-Curve Journey Highlights */}
            <div className="relative bg-white/85 rounded-2xl border border-black/10 p-4 sm:p-5 shadow-sm">
              <svg
                className="hidden sm:block w-full h-10 mb-2 text-black/25"
                viewBox="0 0 420 44"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 34 C 95 4, 155 4, 210 22 C 265 40, 325 40, 408 10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="34" r="4" fill="#1c1c1c" />
                <circle cx="144" cy="14" r="4" fill="#1c1c1c" />
                <circle cx="276" cy="32" r="4" fill="#1c1c1c" />
                <circle cx="408" cy="10" r="4" fill="#1c1c1c" />
              </svg>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PERSONAL_INFO.stats.map((st) => (
                  <div key={st.label} className="rounded-xl bg-[#f5f5f5] p-2.5">
                    <div className="text-base sm:text-lg font-bold text-[#1c1c1c]">{st.value}</div>
                    <div className="text-[11px] font-bold text-black/75">{st.label}</div>
                    <div className="text-[10px] text-black/45">{st.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Skill Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SKILL_PILLARS.map((pillar) => (
                <button
                  key={pillar.title}
                  type="button"
                  onClick={() =>
                    setActiveBrief({
                      title: pillar.title,
                      subtitle: 'Core Engineering Pillar',
                      body: pillar.description,
                      tags: pillar.technologies,
                    })
                  }
                  className="text-left p-3 rounded-xl bg-white/80 border border-black/10 hover:border-black/30 hover:bg-white transition-all cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#1c1c1c]">{pillar.title}</div>
                  <div className="text-[10px] text-black/50 mt-1 line-clamp-2">
                    {pillar.technologies.slice(0, 4).join(' • ')}
                  </div>
                </button>
              ))}
            </div>

            {/* 12 Accredited Certifications (Click to inspect in Torn-Paper Modal) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-black/55 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Verified Certifications ({CERTIFICATIONS.length})</span>
                </span>
                <span className="text-[11px] text-black/45">Tap any badge</span>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-[120px] overflow-y-auto clean-scroll pr-1">
                {CERTIFICATIONS.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() =>
                      setActiveBrief({
                        title: cert.title,
                        subtitle: `${cert.issuer} • ${cert.code}`,
                        body: cert.description,
                        meta: [
                          `Category: ${cert.category}`,
                          ...(cert.date ? [`Issued: ${cert.date}`] : []),
                          ...(cert.validity ? [cert.validity] : []),
                        ],
                        tags: cert.skills,
                      })
                    }
                    className="px-2.5 py-1 rounded-full bg-white border border-black/10 text-[11px] font-semibold text-[#1c1c1c] hover:bg-[#1c1c1c] hover:text-white transition-colors cursor-pointer"
                  >
                    {cert.code} &bull; {cert.issuer}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 4. PERSONAL, REVIEWS & PRICING DECK ================= */}
        <section
          id="about"
          data-section="about"
          className="snap-section flex flex-col justify-start lg:justify-center lg:ml-[46%] lg:w-[54%] px-6 sm:px-10 lg:px-14 pt-14 sm:pt-16 pb-[44svh] lg:py-12"
        >
          <div className="max-w-xl pr-12 lg:pr-16">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-2">
              This Is Where It Gets Real.
            </h2>
            <p className="text-xs sm:text-sm text-black/55 mb-5">
              Client reviews, engagement plans (AED 2k / 5k / 10k), &amp; snapshots.
            </p>

            <CardDeck />
          </div>
        </section>

        {/* ================= 5. CONTACT & MACOS SOCIAL DOCK ================= */}
        <section
          id="contact"
          data-section="contact"
          className="snap-section flex flex-col justify-start lg:justify-center lg:ml-[46%] lg:w-[54%] px-6 sm:px-10 lg:px-14 pt-14 sm:pt-16 pb-[44svh] lg:py-12"
        >
          <div className="max-w-xl pr-10 lg:pr-14 space-y-6">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                You&apos;ve Reached The End.
              </h2>
              <p className="text-xl sm:text-2xl font-medium text-black/45 mt-1">
                Or The Beginning.
              </p>
            </div>

            <div className="space-y-2.5 text-sm sm:text-base font-medium">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2.5 text-[#1c1c1c] hover:underline w-fit"
              >
                <Mail className="w-4 h-4 text-black/60 shrink-0" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#1c1c1c] hover:underline w-fit"
              >
                <MessageCircle className="w-4 h-4 text-black/60 shrink-0" />
                <span>{PERSONAL_INFO.whatsappNumber} (WhatsApp Direct)</span>
              </a>

              <div className="flex items-center gap-2.5 text-black/65">
                <MapPin className="w-4 h-4 text-black/50 shrink-0" />
                <span>Meet me in {PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* macOS-style Social Dock (All 11 Verified Profiles) */}
            <div>
              <p className="text-xs uppercase tracking-wider font-bold text-black/45 mb-2.5">
                or stalk my verified profiles
              </p>
              <div className="inline-flex flex-wrap items-center gap-2 p-2.5 rounded-2xl bg-black/5 border border-black/5 max-w-full">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    title={social.name}
                    aria-label={`Visit ${social.name} profile`}
                    className="w-9 h-9 rounded-full bg-[#1c1c1c] text-white flex items-center justify-center hover:-translate-y-1 hover:scale-110 transition-all duration-200 shadow-sm"
                  >
                    {renderSocialIcon(social.name)}
                  </a>
                ))}
              </div>
            </div>

            {/* Morphing Download CV Pill Button */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleOpenCv}
                className="group relative inline-flex items-center gap-3 pl-2 pr-5 py-2 rounded-full bg-white border border-black/10 shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span className="relative w-9 h-9 rounded-full bg-[#1c1c1c] text-white flex items-center justify-center overflow-hidden">
                  <Download className={`w-4 h-4 transition-transform ${cvLoading ? 'animate-bounce' : 'group-hover:translate-y-0.5'}`} />
                </span>
                <span className="text-sm font-bold text-[#1c1c1c]">
                  {cvLoading ? 'Opening CV...' : 'Download / View CV'}
                </span>
              </button>

              <span className="text-[11px] text-black/40 font-medium">
                &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Floating WhatsApp Quick Button (Bottom-Left) */}
      <a
        href={PERSONAL_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[110] inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#1c1c1c] text-white text-xs font-bold shadow-lg hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-4 h-4 text-emerald-400" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Torn-Paper Typewriter Modal */}
      <TornBriefModal brief={activeBrief} onClose={() => setActiveBrief(null)} />

      {/* Printable / Copyable CV Modal */}
      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
