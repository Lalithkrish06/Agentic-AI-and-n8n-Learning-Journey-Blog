import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { DAY_ENTRIES, PROJECT_REPOSITORIES, type DayEntry } from '../data/journalData';

interface JourneySectionProps {
  onOpenDay: (day: 1 | 2 | 3 | 4) => void;
}

export function JourneySection({ onOpenDay }: JourneySectionProps) {
  return (
    <section id="journey" className="bg-[#FAF7F0] py-20 text-[#2C2830] sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2D9C8] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/70">
              Chapter 01 · Learning Journal
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#16284C]">
              Four-Day Learning Journey
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5C5662]">
              A structured four-part publication documenting each day of Agentic AI and Automation training. Open any chapter to read the full monograph alongside linked repositories, screenshots, and demonstration recordings.
            </p>
          </div>
        </div>

        {/* 2x2 Asymmetric Editorial Day Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {DAY_ENTRIES.map((entry: DayEntry) => {
            const dayRepos = PROJECT_REPOSITORIES.filter((r) => r.day === entry.day);
            const dayImages = dayRepos.reduce((sum, r) => sum + r.images.length, 0);
            const dayVideos = dayRepos.reduce((sum, r) => sum + r.videos.length, 0);
            const isEvenAccent = entry.day === 2 || entry.day === 4;

            return (
              <article
                key={entry.day}
                className={`group flex h-full flex-col justify-between rounded-xl border border-[#E2D9C8] p-7 transition-all duration-200 hover:border-[#16284C]/35 sm:p-8 ${
                  isEvenAccent ? 'bg-[#F2EDE2]/65' : 'bg-white'
                }`}
              >
                <div>
                  {/* Day Numeral & Quiet Unboxed Metadata */}
                  <div className="flex items-start justify-between gap-4 border-b border-[#E2D9C8] pb-5">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#5C5662] tabular-nums">
                        {entry.label}
                        <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
                        <span>
                          {dayRepos.length} {dayRepos.length === 1 ? 'Repo' : 'Repos'}
                        </span>
                        <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
                        <span>
                          {dayImages} {dayImages === 1 ? 'Image' : 'Images'}
                        </span>
                        {dayVideos > 0 && (
                          <>
                            <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
                            <span>
                              {dayVideos} {dayVideos === 1 ? 'Video' : 'Videos'}
                            </span>
                          </>
                        )}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#16284C]">
                        {entry.title}
                      </h3>
                    </div>
                    <span className="font-serif text-4xl font-medium leading-none text-[#16284C]/18 tabular-nums transition-colors group-hover:text-[#FFB547]">
                      {entry.numeral}
                    </span>
                  </div>

                  {/* Overview Summary */}
                  <div className="mt-5">
                    <p className="text-sm leading-relaxed text-[#5C5662]">
                      {entry.introduction}
                    </p>
                  </div>

                  {/* Concise Topic & Outcome Previews */}
                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E2D9C8]/80 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-[#16284C]">Topics Explored</p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#5C5662]">
                        {entry.topics.slice(0, 3).map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                      {entry.topics.length > 3 && (
                        <p className="mt-2 font-mono text-[11px] text-[#16284C]/65">
                          +{entry.topics.length - 3} more in monograph
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#16284C]">Key Learning Outcomes</p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#5C5662]">
                        {entry.outcomes.slice(0, 2).map((outcome) => (
                          <li key={outcome}>{outcome}</li>
                        ))}
                      </ul>
                      {entry.outcomes.length > 2 && (
                        <p className="mt-2 font-mono text-[11px] text-[#16284C]/65">
                          +{entry.outcomes.length - 2} more in monograph
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Related GitHub Repositories */}
                  <div className="mt-6 border-t border-[#E2D9C8]/80 pt-5">
                    <p className="text-xs font-semibold text-[#16284C]">
                      Practical Implementations &amp; Repositories
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {dayRepos.map((repo) => (
                        <li key={repo.id}>
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex max-w-full items-start gap-1.5 text-sm text-[#2C2830] transition-colors hover:text-[#16284C]"
                          >
                            <span className="underline decoration-[#D2C7B4] underline-offset-4 transition-colors group-hover/link:decoration-[#FFB547]">
                              {repo.title}
                            </span>
                            <ArrowUpRight
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5C5662] transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#16284C]"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Read More Action */}
                <div className="mt-8 flex items-center justify-between border-t border-[#E2D9C8] pt-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5662]">
                    <BookOpen className="h-3.5 w-3.5 text-[#16284C]/70" aria-hidden="true" />
                    <span>Training monograph</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDay(entry.day)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#16284C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E345F] whitespace-nowrap shrink-0"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FFB547]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
