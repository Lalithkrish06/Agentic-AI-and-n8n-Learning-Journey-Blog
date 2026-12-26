import { useState } from 'react';
import { ArrowUpRight, Film, Github, Images } from 'lucide-react';
import {
  PROJECT_REPOSITORIES,
  type ProjectRepository,
} from '../data/journalData';
import { ProjectGalleryModal } from './ProjectGalleryModal';

type FilterValue = 'all' | 1 | 2 | 3 | 4;

const FILTER_OPTIONS: { label: string; value: FilterValue; count: number }[] = [
  { label: 'All Projects', value: 'all', count: PROJECT_REPOSITORIES.length },
  { label: 'Day 1', value: 1, count: PROJECT_REPOSITORIES.filter((r) => r.day === 1).length },
  { label: 'Day 2', value: 2, count: PROJECT_REPOSITORIES.filter((r) => r.day === 2).length },
  { label: 'Day 3', value: 3, count: PROJECT_REPOSITORIES.filter((r) => r.day === 3).length },
  { label: 'Day 4', value: 4, count: PROJECT_REPOSITORIES.filter((r) => r.day === 4).length },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [activeProject, setActiveProject] = useState<ProjectRepository | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECT_REPOSITORIES
      : PROJECT_REPOSITORIES.filter((repo) => repo.day === filter);

  const allVideos = PROJECT_REPOSITORIES.flatMap((repo) =>
    repo.videos.map((video) => ({ video, repo }))
  );

  return (
    <section
      id="projects"
      className="border-y border-[#E2D9C8] bg-[#F2EDE2] py-20 text-[#2C2830] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Interactive Day Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#DCD2BF] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/70">
              Chapter 02 · Code &amp; Media Index
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#16284C]">
              Day-Wise GitHub Repositories
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5C5662]">
              All nine authentic repositories with their uploaded workflow screenshots and demonstration recordings. Open any project gallery to inspect screenshots full-size or play recorded demos.
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by training day"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#E6DFD1] p-1 lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.value)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    isActive
                      ? 'bg-[#16284C] text-white shadow-xs'
                      : 'text-[#2C2830]/80 hover:text-[#16284C]'
                  }`}
                >
                  {option.label} ({option.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Repository Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((repo, idx) => {
            const coverImage = repo.images[0];
            return (
              <article
                key={repo.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCD2BF] bg-white transition-all duration-200 hover:border-[#16284C]/40"
              >
                {/* Real Screenshot Preview Thumbnail */}
                {coverImage && (
                  <button
                    type="button"
                    onClick={() => setActiveProject(repo)}
                    aria-label={`Open gallery for ${repo.title}`}
                    className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-[#E8E0D1] bg-[#FAF7F0] p-2"
                  >
                    <img
                      src={coverImage.src}
                      alt={coverImage.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-full w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Clean unboxed Day & Tag Metadata */}
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#5C5662] tabular-nums">
                      <span className="font-medium text-[#16284C]">Day 0{repo.day}</span>
                      <span aria-hidden="true" className="text-[#C8BEAC]">·</span>
                      <span>Repo {String(idx + 1).padStart(2, '0')}</span>
                      {repo.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          <span aria-hidden="true" className="text-[#C8BEAC]">·</span>
                          <span>{tag}</span>
                        </span>
                      ))}
                    </p>

                    <h3 className="mt-2.5 font-serif text-xl font-medium leading-snug text-[#16284C]">
                      {repo.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5662]">
                      {repo.description}
                    </p>

                    {/* Clean unboxed Media Counts */}
                    <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#16284C]/80 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Images className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {repo.images.length}{' '}
                          {repo.images.length === 1 ? 'Screenshot' : 'Screenshots'}
                        </span>
                      </span>
                      <span aria-hidden="true" className="text-[#C8BEAC]">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {repo.videos.length}{' '}
                          {repo.videos.length === 1 ? 'Video' : 'Videos'}
                        </span>
                      </span>
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E8E0D1] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(repo)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#16284C] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E345F] whitespace-nowrap shrink-0"
                    >
                      <Images className="h-3.5 w-3.5 text-[#FFB547]" aria-hidden="true" />
                      <span>Open Gallery</span>
                    </button>

                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#16284C]/20 bg-[#FAF7F0] px-3 py-1.5 text-xs font-semibold text-[#16284C] transition-colors hover:border-[#16284C] hover:bg-[#16284C] hover:text-white whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Video Demonstration Section */}
        <div className="mt-16 border-t border-[#DCD2BF] pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/70">
                Recorded Demonstrations
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#16284C] sm:text-3xl">
                Project Demonstration Videos
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {allVideos.map(({ video, repo }) => (
              <figure
                key={video.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DCD2BF] bg-[#16284C] text-white"
              >
                <div className="flex aspect-[16/9] items-center justify-center bg-[#0F1D38] p-2">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={video.poster}
                    className="h-full w-full rounded-md bg-black object-contain"
                  >
                    <source src={video.src} type={video.mimeType} />
                    Your browser does not support HTML5 video playback.
                  </video>
                </div>
                <figcaption className="flex flex-1 flex-col justify-between gap-4 border-t border-white/12 p-5">
                  <div>
                    <p className="font-mono text-[11px] text-[#FFB547]">
                      Day 0{repo.day} · {video.filename}
                    </p>
                    <h4 className="mt-1.5 font-serif text-lg font-medium leading-snug text-white">
                      {video.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/80">
                      {video.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(repo)}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-white/25 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#FFB547] hover:text-[#FFB547] whitespace-nowrap"
                    >
                      <span>Project Gallery</span>
                    </button>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#FFB547] px-3.5 py-1.5 text-xs font-semibold text-[#16284C] transition-colors hover:bg-[#F5A32E] whitespace-nowrap"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#5C5662]">
            Demonstration recordings are live for 8 of 9 projects across Days 1–4. Only the Day 4 Zomato MCP Server food ordering assistant does not have a video recording uploaded yet.
          </p>
        </div>
      </div>

      <ProjectGalleryModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
