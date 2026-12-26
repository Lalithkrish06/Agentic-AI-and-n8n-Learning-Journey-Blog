import { ArrowUpRight } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/journalData';

export function Footer() {
  return (
    <footer className="bg-[#0F1D38] text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-2xl font-medium text-white">
              {AUTHOR_PROFILE.name}
            </p>
            <p className="mt-1.5 text-sm text-white/70">
              AI Engineering Learning Journal · Four-Day Agentic AI &amp; Automation Series
            </p>
          </div>

          <nav aria-label="Footer external links" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={AUTHOR_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-[#FFB547]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={AUTHOR_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-[#FFB547]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={AUTHOR_PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-[#FFB547]"
            >
              <span>Portfolio</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#home"
              className="text-white/60 transition-colors hover:text-white"
            >
              Back to top
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-end gap-3 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>{AUTHOR_PROFILE.college}</p>
        </div>
      </div>
    </footer>
  );
}
