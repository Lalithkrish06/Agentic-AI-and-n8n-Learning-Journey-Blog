import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Github,
  Images,
  Maximize2,
  X,
} from 'lucide-react';
import {
  AUTHOR_PROFILE,
  DAY_ENTRIES,
  PROJECT_REPOSITORIES,
  type ProjectImage,
} from '../data/journalData';
import { ImageLightbox } from './ImageLightbox';

interface DayArticleModalProps {
  day: 1 | 2 | 3 | 4 | null;
  onClose: () => void;
  onSelectDay: (day: 1 | 2 | 3 | 4) => void;
}

export function DayArticleModal({ day, onClose, onSelectDay }: DayArticleModalProps) {
  const [lightboxState, setLightboxState] = useState<{
    images: ProjectImage[];
    index: number;
    projectTitle: string;
  } | null>(null);

  useEffect(() => {
    setLightboxState(null);
  }, [day]);

  useEffect(() => {
    if (day === null) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxState) onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [day, lightboxState, onClose]);

  if (day === null) return null;

  const entry = DAY_ENTRIES.find((d) => d.day === day);
  if (!entry) return null;

  const dayRepos = PROJECT_REPOSITORIES.filter((r) => r.day === day);
  const totalImages = dayRepos.reduce((sum, r) => sum + r.images.length, 0);
  const totalVideos = dayRepos.reduce((sum, r) => sum + r.videos.length, 0);
  const prevDay = day > 1 ? ((day - 1) as 1 | 2 | 3 | 4) : null;
  const nextDay = day < 4 ? ((day + 1) as 1 | 2 | 3 | 4) : null;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="day-article-title"
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#FAF7F0] text-[#2C2830]"
      >
        {/* Sticky Article Header */}
        <div className="sticky top-0 z-10 border-b border-[#E2D9C8] bg-[#FAF7F0]/95 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#16284C] transition-colors hover:text-[#1E345F] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Journal</span>
            </button>

            <p className="hidden font-mono text-xs text-[#5C5662] tabular-nums sm:block whitespace-nowrap">
              {entry.label} · {dayRepos.length} {dayRepos.length === 1 ? 'Repo' : 'Repos'} · {totalImages} {totalImages === 1 ? 'Image' : 'Images'} · {totalVideos} {totalVideos === 1 ? 'Video' : 'Videos'}
            </p>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#16284C] transition-colors hover:bg-[#E2D9C8]/60 shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Article Body */}
        <article className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
          <header className="border-b border-[#E2D9C8] pb-10">
            <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/75">
              {entry.label} · Training Monograph
            </p>
            <h1
              id="day-article-title"
              className="mt-4 font-serif text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#16284C]"
            >
              {entry.title}
            </h1>
            <div className="mt-5 flex items-center gap-3 text-sm text-[#5C5662]">
              <img
                src={AUTHOR_PROFILE.profileImage}
                alt={AUTHOR_PROFILE.name}
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full border border-[#E2D9C8] bg-white object-cover object-top shrink-0"
              />
              <p>
                By <span className="font-medium text-[#2C2830]">{AUTHOR_PROFILE.name}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{AUTHOR_PROFILE.role}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>VCET</span>
              </p>
            </div>
          </header>

          <div className="mt-10 space-y-12">
            {/* 01 Overview & Introduction */}
            <section className="max-w-3xl">
              <h2 className="font-serif text-2xl font-medium text-[#16284C]">
                01. Overview &amp; Introduction
              </h2>
              <div className="mt-4 space-y-4 rounded-xl border border-[#E2D9C8] bg-white p-6 sm:p-8">
                {entry.overviewParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-[68ch] text-[15px] leading-[1.72] text-[#2C2830]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* 02 Topics Explored */}
            <section className="max-w-3xl">
              <h2 className="font-serif text-2xl font-medium text-[#16284C]">
                02. Topics Explored
              </h2>
              <div className="mt-4 rounded-xl border border-[#E2D9C8] bg-white p-6 sm:p-8">
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#2C2830]">
                  {entry.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 03 Practical Workflow & Implementation */}
            <section>
              <h2 className="font-serif text-2xl font-medium text-[#16284C]">
                03. Practical Workflow &amp; Implementation
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5C5662]">
                Each Day {entry.day} implementation combines its verified workflow sequence and technical notes with the linked GitHub repository, uploaded screenshots, and demonstration recordings.
              </p>

              <div className="mt-6 space-y-10">
                {dayRepos.map((repo) => {
                  const implementation = entry.implementations.find(
                    (item) => item.repoId === repo.id,
                  );

                  return (
                    <section
                      key={repo.id}
                      className="rounded-xl border border-[#E2D9C8] bg-white p-6 sm:p-8"
                    >
                      <div className="flex flex-col justify-between gap-4 border-b border-[#E8E0D1] pb-6 md:flex-row md:items-start">
                        <div className="max-w-2xl">
                          <p className="font-mono text-xs text-[#5C5662]">
                            Day 0{repo.day}
                            {repo.tags.map((tag) => (
                              <span key={tag}>
                                <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
                                <span>{tag}</span>
                              </span>
                            ))}
                          </p>
                          <h3 className="mt-2 font-serif text-2xl font-medium text-[#16284C]">
                            {implementation?.title ?? repo.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5662]">
                            {implementation?.summary ?? repo.description}
                          </p>
                        </div>
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md bg-[#16284C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E345F] whitespace-nowrap shrink-0"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#FFB547]" aria-hidden="true" />
                        </a>
                      </div>

                      {/* Structured Workflow Sequence & Implementation Notes */}
                      {implementation && (
                        <div className="mt-6 space-y-5 border-b border-[#E8E0D1] pb-6">
                          {implementation.workflowSequences &&
                            implementation.workflowSequences.length > 0 && (
                              <div className="space-y-3">
                                {implementation.workflowSequences.map((seq, idx) => (
                                  <div
                                    key={idx}
                                    className="rounded-lg border border-[#E2D9C8] bg-[#FAF7F0] px-4 py-3"
                                  >
                                    {seq.label && (
                                      <p className="text-[11px] font-semibold tracking-wide text-[#16284C]/80">
                                        {seq.label}
                                      </p>
                                    )}
                                    <p className="mt-1 overflow-x-auto font-mono text-xs leading-relaxed text-[#16284C] sm:text-[13px]">
                                      {seq.flow}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                          {implementation.details && implementation.details.length > 0 && (
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#2C2830]">
                              {implementation.details.map((detail) => (
                                <li key={detail}>{detail}</li>
                              ))}
                            </ul>
                          )}

                          {implementation.agents && implementation.agents.length > 0 && (
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {implementation.agents.map((agent) => (
                                <div
                                  key={agent.name}
                                  className="rounded-lg border border-[#E2D9C8] bg-[#FAF7F0]/75 p-4"
                                >
                                  <p className="font-serif text-base font-medium text-[#16284C]">
                                    {agent.name}
                                  </p>
                                  <p className="mt-1 font-mono text-[11px] text-[#5C5662]">
                                    {agent.model}
                                  </p>
                                  <p className="mt-2 text-xs leading-relaxed text-[#2C2830]">
                                    {agent.description}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {implementation.closingNote && (
                            <p className="text-sm leading-relaxed text-[#5C5662]">
                              {implementation.closingNote}
                            </p>
                          )}
                        </div>
                      )}

                    {/* Screenshot Gallery */}
                    <div className="mt-6">
                      <h4 className="flex items-center gap-2 text-xs font-semibold text-[#16284C]">
                        <Images className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          Screenshots ({repo.images.length})
                        </span>
                      </h4>

                      {repo.images.length > 0 ? (
                        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                          {repo.images.map((img, idx) => (
                            <figure
                              key={img.id}
                              className="group overflow-hidden rounded-lg border border-[#E2D9C8] bg-[#FAF7F0]"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setLightboxState({
                                    images: repo.images,
                                    index: idx,
                                    projectTitle: repo.title,
                                  })
                                }
                                aria-label={`Enlarge ${img.title}`}
                                className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#E8E0D1] bg-white p-2"
                              >
                                <img
                                  src={img.src}
                                  alt={`${img.title} — ${img.caption}`}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="max-h-full w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                                />
                                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded bg-[#16284C]/90 px-2 py-1 text-[10px] font-medium text-white group-hover:bg-[#FFB547] group-hover:text-[#16284C]">
                                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                                  <span>Enlarge</span>
                                </span>
                              </button>
                              <figcaption className="p-3.5">
                                <p className="font-medium text-xs text-[#16284C]">
                                  {img.title}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#5C5662]">
                                  {img.caption}
                                </p>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-[#5C5662] italic">
                          No screenshots uploaded for this project.
                        </p>
                      )}
                    </div>

                    {/* Demonstration Videos */}
                    <div className="mt-8 border-t border-[#E8E0D1] pt-6">
                      <h4 className="flex items-center gap-2 text-xs font-semibold text-[#16284C]">
                        <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          Demonstration Videos ({repo.videos.length})
                        </span>
                      </h4>

                      {repo.videos.length > 0 ? (
                        <div className="mt-4 space-y-5">
                          {repo.videos.map((vid) => (
                            <figure
                              key={vid.id}
                              className="overflow-hidden rounded-lg border border-[#E2D9C8] bg-[#16284C] text-white"
                            >
                              <div className="flex items-center justify-center bg-[#0F1D38] p-2 sm:p-3">
                                <video
                                  controls
                                  preload="metadata"
                                  playsInline
                                  poster={vid.poster}
                                  className="max-h-[65vh] w-full rounded bg-black object-contain"
                                >
                                  <source src={vid.src} type={vid.mimeType} />
                                  Your browser does not support HTML5 video playback.
                                </video>
                              </div>
                              <figcaption className="p-4">
                                <p className="font-serif text-base font-medium text-white">
                                  {vid.title}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-white/80">
                                  {vid.description}
                                </p>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-[#5C5662] italic">
                          No demonstration video uploaded for this project yet.
                        </p>
                      )}
                    </div>
                  </section>
                  );
                })}
              </div>
            </section>

            {/* 04 Key Learning Outcomes */}
            <section className="max-w-3xl">
              <h2 className="font-serif text-2xl font-medium text-[#16284C]">
                04. Key Learning Outcomes
              </h2>
              <div className="mt-4 rounded-xl border border-[#E2D9C8] bg-white p-6 sm:p-8">
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#2C2830]">
                  {entry.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Previous / Next Day Chapter Rail */}
          <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-[#E2D9C8] pt-8 sm:flex-row sm:items-center">
            <div>
              {prevDay ? (
                <button
                  type="button"
                  onClick={() => onSelectDay(prevDay)}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#16284C] transition-colors hover:text-[#1E345F]"
                >
                  <ArrowLeft className="h-4 w-4 text-[#FFB547]" aria-hidden="true" />
                  <span>Previous: Day {prevDay}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#5C5662] transition-colors hover:text-[#16284C]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Return to Overview</span>
                </button>
              )}
            </div>

            <div>
              {nextDay ? (
                <button
                  type="button"
                  onClick={() => onSelectDay(nextDay)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#16284C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E345F]"
                >
                  <span>Next: Day {nextDay}</span>
                  <ArrowRight className="h-4 w-4 text-[#FFB547]" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#16284C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E345F]"
                >
                  <span>Finish &amp; Return</span>
                </button>
              )}
            </div>
          </footer>
        </article>
      </div>

      {lightboxState && (
        <ImageLightbox
          images={lightboxState.images}
          currentIndex={lightboxState.index}
          projectTitle={lightboxState.projectTitle}
          dayLabel={entry.label}
          onClose={() => setLightboxState(null)}
          onNavigate={(nextIndex) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
        />
      )}
    </>
  );
}
