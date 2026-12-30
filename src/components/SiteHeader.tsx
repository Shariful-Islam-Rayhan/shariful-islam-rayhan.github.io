import React, { useState } from 'react';

interface SiteHeaderProps {
  isLightSection: boolean;
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { href: '#capabilities', label: 'CAPABILITIES' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#about', label: 'ABOUT' },
  { href: '#contact', label: 'CONTACT' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  isLightSection,
  onOpenCv,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const inkClass = isLightSection ? 'text-[#050505]' : 'text-[#f1eee6]';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[120] px-5 sm:px-10 py-6 flex items-center justify-between transition-colors duration-300 pointer-events-none ${inkClass}`}
      >
        {/* Top-left SR monogram (exact DG style) */}
        <a
          href="#top"
          data-cursor="HOME"
          className="pointer-events-auto font-display text-xl sm:text-2xl tracking-[-0.07em] font-black select-none"
        >
          SR
        </a>

        {/* Desktop Links (pure monospace, zero boxes) */}
        <nav className="hidden md:flex items-center gap-8 pointer-events-auto font-mono-meta text-[11px] uppercase tracking-[0.12em]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="GO"
              className="hover:text-[#ff3b12] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile MENU trigger */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="md:hidden pointer-events-auto font-mono-meta text-xs uppercase tracking-[0.14em] font-medium cursor-pointer"
        >
          MENU
        </button>
      </header>

      {/* Mobile Full-Screen Ivory Drawer */}
      <div
        className={`fixed inset-0 z-[300] bg-[#f1eee6] text-[#050505] flex flex-col justify-between p-6 transition-all duration-300 md:hidden ${
          drawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-xl tracking-[-0.07em] font-black">
            SR
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#ff3b12] font-semibold cursor-pointer"
          >
            CLOSE
          </button>
        </div>

        <nav className="flex flex-col gap-3 my-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              className="font-display text-5xl uppercase tracking-tight text-[#050505] hover:text-[#ff3b12] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onOpenCv();
            }}
            className="text-left font-display text-5xl uppercase tracking-tight text-[#ff3b12] mt-2 cursor-pointer"
          >
            VIEW CV
          </button>
        </nav>

        <div className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#66625b] border-t border-[#050505]/15 pt-4">
          Shariful Islam Rayhan &bull; Dubai, UAE
        </div>
      </div>
    </>
  );
};
