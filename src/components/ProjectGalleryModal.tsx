import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Film,
  Github,
  Images,
  Maximize2,
  X,
} from 'lucide-react';
import type { ProjectRepository } from '../data/journalData';
import { ImageLightbox } from './ImageLightbox';

interface ProjectGalleryModalProps {
  project: ProjectRepository | null;
  onClose: () => void;
}

export function ProjectGalleryModal({ project, onClose }: ProjectGalleryModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxIndex === null) onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, lightboxIndex, onClose]);

  if (!project) return null;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-gallery-title"
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#FAF7F0] text-[#2C2830]"
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 border-b border-[#E2D9C8] bg-[#FAF7F0]/95 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#16284C] transition-colors hover:text-[#1E345F] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </button>

            <p className="hidden font-mono text-xs text-[#5C5662] tabular-nums sm:block whitespace-nowrap">
              Day 0{project.day} · {project.images.length}{' '}
              {project.images.length === 1 ? 'Image' : 'Images'} · {project.videos.length}{' '}
              {project.videos.length === 1 ? 'Video' : 'Videos'}
            </p>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project gallery"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#16284C] transition-colors hover:bg-[#E2D9C8]/60 shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Gallery Content */}
        <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
          {/* Project Overview Header */}
          <header className="flex flex-col justify-between gap-6 border-b border-[#E2D9C8] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium text-[#16284C]/75">
                Day 0{project.day}
                {project.tags.map((tag) => (
                  <span key={tag}>
                    <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
                    <span>{tag}</span>
                  </span>
                ))}
              </p>
              <h1
                id="project-gallery-title"
                className="mt-3 font-serif text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#16284C]"
              >
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5C5662]">
                {project.description ??
                  'Project overview pending confirmation from author notes.'}
              </p>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md bg-[#16284C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E345F] lg:self-end whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[#FFB547]" aria-hidden="true" />
            </a>
          </header>

          {project.needsClarification && (
            <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#E2D9C8] bg-[#F2EDE2] px-4 py-3 text-sm text-[#2C2830]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#16284C]" aria-hidden="true" />
              <p>{project.needsClarification}</p>
            </div>
          )}

          {/* Dedicated Image Gallery Section */}
          <section className="mt-12" aria-labelledby="project-images-heading">
            <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
              <div className="flex items-center gap-2.5">
                <Images className="h-4 w-4 text-[#16284C]" aria-hidden="true" />
                <h2
                  id="project-images-heading"
                  className="font-serif text-2xl font-medium text-[#16284C]"
                >
                  Workflow &amp; Interface Screenshots
                </h2>
              </div>
              <span className="font-mono text-xs text-[#5C5662] tabular-nums">
                {project.images.length}{' '}
                {project.images.length === 1 ? 'screenshot' : 'screenshots'}
              </span>
            </div>

            {project.images.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.images.map((img, idx) => (
                  <figure
                    key={img.id}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2D9C8] bg-white transition-colors hover:border-[#16284C]/35"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#E8E0D1] bg-[#F7F4EE] p-2"
                      aria-label={`Enlarge ${img.title}`}
                    >
                      <img
                        src={img.src}
                        alt={`${img.title} — ${img.caption}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.015]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#16284C]/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 transition-colors group-hover:bg-[#FFB547] group-hover:text-[#16284C]">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Enlarge</span>
                      </span>
                    </button>
                    <figcaption className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="font-mono text-[11px] text-[#5C5662]">
                          {img.kind}
                          <span aria-hidden="true" className="mx-1.5 text-[#C8BEAC]">·</span>
                          <span className="tabular-nums">
                            {idx + 1} / {project.images.length}
                          </span>
                        </p>
                        <h3 className="mt-1.5 font-serif text-lg font-medium text-[#16284C]">
                          {img.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5C5662]">
                          {img.caption}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-[#CBBFA8] bg-[#F2EDE2] p-8 text-center text-sm text-[#5C5662]">
                No screenshots uploaded for this project yet.
              </div>
            )}
          </section>

          {/* Dedicated Demonstration Video Gallery Section */}
          <section className="mt-14" aria-labelledby="project-videos-heading">
            <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
              <div className="flex items-center gap-2.5">
                <Film className="h-4 w-4 text-[#16284C]" aria-hidden="true" />
                <h2
                  id="project-videos-heading"
                  className="font-serif text-2xl font-medium text-[#16284C]"
                >
                  Demonstration Videos
                </h2>
              </div>
              <span className="font-mono text-xs text-[#5C5662] tabular-nums">
                {project.videos.length} {project.videos.length === 1 ? 'video' : 'videos'}
              </span>
            </div>

            {project.videos.length > 0 ? (
              <div className="mt-6 space-y-6">
                {project.videos.map((vid) => (
                  <figure
                    key={vid.id}
                    className="overflow-hidden rounded-xl border border-[#E2D9C8] bg-[#16284C] text-white"
                  >
                    <div className="flex items-center justify-center bg-[#0F1D38] p-2 sm:p-4">
                      <video
                        controls
                        preload="metadata"
                        playsInline
                        poster={vid.poster}
                        className="max-h-[70vh] w-full max-w-4xl rounded-md bg-black object-contain"
                      >
                        <source src={vid.src} type={vid.mimeType} />
                        Your browser does not support HTML5 video playback.
                      </video>
                    </div>
                    <figcaption className="border-t border-white/12 p-5 sm:p-6">
                      <p className="font-mono text-[11px] text-[#FFB547]">
                        MP4 Recording · {vid.filename}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-medium text-white">
                        {vid.title}
                      </h3>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80">
                        {vid.description}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-[#CBBFA8] bg-[#F2EDE2] p-8 text-center">
                <p className="font-serif text-base font-medium text-[#16284C]">
                  No demonstration video uploaded for this project yet
                </p>
                <p className="mt-1.5 text-sm text-[#5C5662]">
                  Upload an MP4, WEBM, or browser-compatible recording for this repository to add it here.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      {lightboxIndex !== null && (
        <ImageLightbox
          images={project.images}
          currentIndex={lightboxIndex}
          projectTitle={project.title}
          dayLabel={`Day 0${project.day}`}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
