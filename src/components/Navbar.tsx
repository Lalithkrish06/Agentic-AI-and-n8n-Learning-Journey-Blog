import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Menu, X } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/journalData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Learning Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technical Insights', href: '#insights' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'About Me', href: '#about' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0F1D38]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#16284C]/95 backdrop-blur-sm border-b border-white/8'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="font-serif text-lg font-medium tracking-tight text-white transition-colors hover:text-[#FFB547] whitespace-nowrap shrink-0"
        >
          {AUTHOR_PROFILE.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-white/80 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#FFB547] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: LinkedIn | Portfolio | GitHub */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={AUTHOR_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white/80 transition-colors hover:text-[#FFB547] whitespace-nowrap shrink-0"
          >
            LinkedIn
          </a>
          <span aria-hidden="true" className="text-white/25 select-none">
            |
          </span>
          <a
            href={AUTHOR_PROFILE.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-white/80 transition-colors hover:text-[#FFB547] whitespace-nowrap shrink-0"
          >
            <span>Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
          <span aria-hidden="true" className="text-white/25 select-none">
            |
          </span>
          <a
            href={AUTHOR_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#FFB547] px-3.5 py-2 text-xs font-semibold text-[#16284C] transition-colors hover:bg-[#F5A32E] whitespace-nowrap shrink-0"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 lg:hidden shrink-0"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0F1D38] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-white/90 transition-colors hover:text-[#FFB547]"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={AUTHOR_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/25 px-4 py-2 text-sm font-medium text-white hover:border-[#FFB547] hover:text-[#FFB547]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-white/25 select-none">
                |
              </span>
              <a
                href={AUTHOR_PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/25 px-4 py-2 text-sm font-medium text-white hover:border-[#FFB547] hover:text-[#FFB547]"
              >
                Portfolio
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-white/25 select-none">
                |
              </span>
              <a
                href={AUTHOR_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FFB547] px-4 py-2 text-sm font-semibold text-[#16284C]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
