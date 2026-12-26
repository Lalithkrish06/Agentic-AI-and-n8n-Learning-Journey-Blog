import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { ARCHITECTURE_BLUEPRINTS } from '../data/journalData';
import { ImageLightbox } from './ImageLightbox';

const CATEGORIES = ['All', 'n8n', 'RAG', 'MCP', 'Multi-Agent', 'Projects'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function ArchitectureShowcase() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    activeCategory === 'All'
      ? ARCHITECTURE_BLUEPRINTS
      : ARCHITECTURE_BLUEPRINTS.filter((b) => b.category === activeCategory);

  const lightboxImages = items.map((item) => ({
    id: item.id,
    src: item.imageSrc,
    filename: item.sourceLabel,
    title: item.title,
    caption: item.caption,
    kind: 'Workflow Screenshot' as const,
  }));

  return (
    <section
      id="architecture"
      className="bg-[#16284C] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#FFB547]">
              Chapter 04 · Visual Documentation
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-white">
              Architecture &amp; Workflow Showcase
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
              Curated actual captures across n8n automation, RAG pipelines, MCP integrations, multi-agent orchestration, and MCP Inspector verification. Click any frame to inspect full size.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter architecture screenshots"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#0F1D38] p-1 lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FFB547] text-[#16284C]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Real Architecture Screenshots Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/12 bg-[#1E345F]/55 text-left transition-all duration-200 hover:border-[#FFB547]/65"
            >
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[#FAF7F0] p-2">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="max-h-full w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="absolute top-2.5 left-2.5 rounded bg-[#16284C]/90 px-2 py-0.5 font-mono text-[10px] text-[#FFB547]">
                  {item.figureNumber}
                </span>
                <span className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#16284C]/90 text-white transition-colors group-hover:bg-[#FFB547] group-hover:text-[#16284C]">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-xs text-white/60">
                    {item.dayScope}
                    <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                    <span>{item.category}</span>
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <ImageLightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          projectTitle={items[lightboxIndex]?.repoTitle ?? 'Architecture Showcase'}
          dayLabel={items[lightboxIndex]?.dayScope ?? 'Showcase'}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
