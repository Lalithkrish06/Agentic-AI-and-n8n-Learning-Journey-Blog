import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectImage } from '../data/journalData';

interface ImageLightboxProps {
  images: ProjectImage[];
  currentIndex: number;
  projectTitle: string;
  dayLabel: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  projectTitle,
  dayLabel,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const activeImage = images[currentIndex];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!activeImage) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeImage, currentIndex, hasMultiple, images.length, onClose, onNavigate]);

  if (!activeImage) return null;

  const handlePrev = () => onNavigate((currentIndex - 1 + images.length) % images.length);
  const handleNext = () => onNavigate((currentIndex + 1) % images.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot viewer: ${activeImage.title}`}
      className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#091224]/95 p-4 text-white backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-b border-white/12 pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="font-mono text-xs text-[#FFB547] tabular-nums">
            {dayLabel} · {activeImage.kind}
            {hasMultiple && (
              <>
                <span aria-hidden="true" className="mx-2 text-white/35">·</span>
                <span>
                  {currentIndex + 1} / {images.length}
                </span>
              </>
            )}
          </p>
          <h3 className="truncate font-serif text-lg font-medium text-white">
            {activeImage.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enlarged image"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white/85 transition-colors hover:bg-white/10 hover:text-white shrink-0"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center py-4"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous screenshot"
            className="absolute left-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#16284C]/90 text-white transition-colors hover:border-[#FFB547] hover:text-[#FFB547] sm:left-3"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={activeImage.src}
          alt={`${activeImage.title} — ${activeImage.caption}`}
          referrerPolicy="no-referrer"
          className="max-h-[72vh] w-auto max-w-full rounded-lg border border-white/15 bg-white object-contain shadow-2xl"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next screenshot"
            className="absolute right-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#16284C]/90 text-white transition-colors hover:border-[#FFB547] hover:text-[#FFB547] sm:right-3"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom Caption */}
      <div
        className="mx-auto w-full max-w-4xl border-t border-white/12 pt-3 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm leading-relaxed text-white/85">{activeImage.caption}</p>
        <p className="mt-1 font-mono text-[11px] text-white/50">
          {projectTitle} · {activeImage.filename}
        </p>
      </div>
    </div>
  );
}
