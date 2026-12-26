import { useState } from 'react';
import { ArrowUpRight, Github, Globe, Linkedin } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/journalData';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="bg-[#FAF7F0] py-20 text-[#2C2830] sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Author Portrait Frame */}
          <div className="lg:col-span-4">
            <figure className="overflow-hidden rounded-xl border border-[#E2D9C8] bg-white">
              {!imageError ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
                  <img
                    src={AUTHOR_PROFILE.profileImage}
                    alt={`${AUTHOR_PROFILE.name}, ${AUTHOR_PROFILE.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col justify-between bg-[#16284C] p-8 text-white">
                  <p className="font-mono text-xs tracking-wider text-[#FFB547]">
                    Author Profile
                  </p>
                  <p className="font-serif text-6xl font-medium tracking-tight text-white">
                    LK
                  </p>
                </div>
              )}
              <figcaption className="flex items-center justify-between border-t border-[#E2D9C8] bg-[#16284C] px-5 py-3.5 text-white">
                <span className="font-serif text-sm font-medium">
                  {AUTHOR_PROFILE.name}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Editorial Bio & Direct Profiles */}
          <div className="flex flex-col justify-center lg:col-span-8">
            <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/70">
              Chapter 07 · About the Author
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#16284C]">
              {AUTHOR_PROFILE.name}
            </h2>
            <p className="mt-2 text-base font-medium text-[#2C2830]">
              {AUTHOR_PROFILE.role}
            </p>
            <p className="mt-1 text-sm text-[#5C5662]">
              {AUTHOR_PROFILE.department}
              <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
              <span>{AUTHOR_PROFILE.college}</span>
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#2C2830]/90">
              {AUTHOR_PROFILE.bio}
            </p>

            <p className="mt-4 font-mono text-xs leading-relaxed text-[#5C5662]">
              {AUTHOR_PROFILE.focus}
            </p>

            {/* Primary Profile & Portfolio Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E2D9C8] pt-6">
              <a
                href={AUTHOR_PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#16284C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E345F] whitespace-nowrap"
              >
                <Globe className="h-4 w-4 text-[#FFB547]" aria-hidden="true" />
                <span>Personal Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={AUTHOR_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#16284C]/25 bg-white px-4 py-2 text-xs font-semibold text-[#16284C] transition-colors hover:border-[#16284C] hover:bg-[#16284C] hover:text-white whitespace-nowrap"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={AUTHOR_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#16284C]/25 bg-white px-4 py-2 text-xs font-semibold text-[#16284C] transition-colors hover:border-[#16284C] hover:bg-[#16284C] hover:text-white whitespace-nowrap"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-xs text-[#5C5662]">
              Existing portfolio source:{' '}
              <a
                href={AUTHOR_PROFILE.portfolioRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C8BEAC] underline-offset-4 transition-colors hover:text-[#16284C] hover:decoration-[#FFB547]"
              >
                github.com/Lalithkrish06/lalithkportfolio
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
