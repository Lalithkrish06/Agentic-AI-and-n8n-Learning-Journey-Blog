import { useState } from 'react';
import { ArrowDown, Github } from 'lucide-react';
import { AUTHOR_PROFILE, HERO_IMAGE_PATH, MEDIA_STATS } from '../data/journalData';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#16284C] text-white"
    >
      {/* Background editorial architecture visual with fallback */}
      <div className="pointer-events-none absolute inset-0">
        {!imageError ? (
          <img
            src={HERO_IMAGE_PATH}
            alt="Abstract connected AI agent node architecture in navy and warm amber"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center opacity-85"
          />
        ) : (
          <div className="h-full w-full journal-grid-dark bg-gradient-to-br from-[#0F1D38] via-[#16284C] to-[#1E345F]" />
        )}
        {/* Measured scrim ensuring strong WCAG contrast behind left typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F1D38]/95 via-[#16284C]/82 to-[#16284C]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F1D38] via-transparent to-[#0F1D38]/35"
        />
      </div>

      {/* Main Hero Canvas */}
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-5 pt-16 pb-10 sm:px-8 sm:pt-24 lg:pt-28">
        <div className="max-w-2xl">
          {/* Quiet unboxed kicker metadata */}
          <p className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#FFB547] sm:text-sm">
            <span>{AUTHOR_PROFILE.name}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="text-white/85">AI &amp; Data Science Student</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="text-white/85">Four-Day Training Journey</span>
          </p>

          <h1 className="font-serif text-[clamp(2.35rem,5vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
            Four Days. One Journey. A World of AI Possibilities.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Exploring Agentic AI, intelligent automation, retrieval systems, Model Context Protocol, and multi-agent architectures through practical implementations.
          </p>

          {/* Primary & secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#journey"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FFB547] px-5 py-2.5 text-sm font-semibold text-[#16284C] transition-colors hover:bg-[#F5A32E] whitespace-nowrap shrink-0"
            >
              <span>Explore My Journey</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/30 bg-[#0F1D38]/40 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:border-[#FFB547] hover:text-[#FFB547] whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View GitHub Projects</span>
            </a>
          </div>

          {/* College context */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
            <span>{AUTHOR_PROFILE.college}</span>
          </div>
        </div>

        {/* Full-width editorial index strip anchored cleanly at hero bottom */}
        <div className="mt-16 border-t border-white/15 pt-6">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-white/60">Training Span</dt>
              <dd className="mt-1 font-serif text-xl font-medium text-white tabular-nums">
                04 Days
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-white/60">Linked Repositories</dt>
              <dd className="mt-1 font-serif text-xl font-medium text-white tabular-nums">
                {String(MEDIA_STATS.totalRepos).padStart(2, '0')} GitHub Projects
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-white/60">Actual Screenshots</dt>
              <dd className="mt-1 font-serif text-xl font-medium text-white tabular-nums">
                {String(MEDIA_STATS.totalImages).padStart(2, '0')} Captures
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-white/60">Demo Recordings</dt>
              <dd className="mt-1 font-serif text-xl font-medium text-[#FFB547] tabular-nums">
                {String(MEDIA_STATS.totalVideos).padStart(2, '0')}{' '}
                {MEDIA_STATS.totalVideos === 1 ? 'Video' : 'Videos'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
