import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  DEFAULT_TRAINING_NOTES_COPY,
  TECHNICAL_INSIGHTS_CONTENT,
} from '../data/insightsData';

export function InsightsSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>(['generative-ai']);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === TECHNICAL_INSIGHTS_CONTENT.length;

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(TECHNICAL_INSIGHTS_CONTENT.map((item) => item.id));
    }
  };

  return (
    <section id="insights" className="bg-[#FAF7F0] py-20 text-[#2C2830] sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2D9C8] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/70">
              Chapter 03 · Conceptual Reference
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#16284C]">
              Technical Insights
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5C5662]">
              Twelve foundational and applied AI engineering concepts organized as expandable editorial entries, separating general technical knowledge from personal training notes.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex min-h-[40px] items-center self-start rounded-md border border-[#16284C]/25 bg-white px-4 py-2 text-xs font-semibold text-[#16284C] transition-colors hover:border-[#16284C] hover:bg-[#16284C] hover:text-white md:self-end whitespace-nowrap shrink-0"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        {/* Two-column editorial expandable ledger preserving original layout */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 lg:grid-cols-2">
          {TECHNICAL_INSIGHTS_CONTENT.map((item) => {
            const isOpen = expandedIds.includes(item.id);
            return (
              <div key={item.id} className="border-b border-[#E2D9C8]">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`insight-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#16284C]"
                >
                  <div className="flex min-w-0 items-baseline gap-4">
                    <span className="font-mono text-xs text-[#5C5662] tabular-nums shrink-0">
                      {item.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-lg font-medium text-[#16284C]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#5C5662]">
                        {item.group}
                        {item.hasVerifiedConnection && (
                          <>
                            <span aria-hidden="true" className="mx-1.5 text-[#C8BEAC]">·</span>
                            <span>Project connection noted</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#16284C]/70 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#FFB547]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`insight-panel-${item.id}`}
                    className="pb-7 pl-8 pr-1 text-sm leading-relaxed text-[#2C2830]"
                  >
                    <div className="space-y-5 rounded-xl border border-[#E2D9C8] bg-white p-5 sm:p-6">
                      {/* Concept Explanation */}
                      <section>
                        <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#16284C]">
                          Concept Explanation
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#2C2830]/90">
                          {item.explanation}
                        </p>
                      </section>

                      {/* How It Works */}
                      <section className="border-t border-[#ECE4D5] pt-4">
                        <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#16284C]">
                          How It Works
                        </h4>
                        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[#5C5662]">
                          {item.howItWorks.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </section>

                      {/* Key Components */}
                      <section className="border-t border-[#ECE4D5] pt-4">
                        <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#16284C]">
                          Key Components
                        </h4>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#5C5662]">
                          {item.keyComponents.map((comp) => (
                            <li key={comp}>{comp}</li>
                          ))}
                        </ul>
                      </section>

                      {/* Practical Example + Optional Code Block */}
                      <section className="border-t border-[#ECE4D5] pt-4">
                        <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#16284C]">
                          Practical Example
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#5C5662]">
                          {item.practicalExample}
                        </p>
                        {item.codeSnippet && (
                          <div className="mt-3 overflow-hidden rounded-lg border border-[#16284C]/15 bg-[#0F1D38] text-white">
                            <p className="border-b border-white/10 px-3.5 py-2 font-mono text-[10px] text-[#FFB547]">
                              {item.codeSnippet.label}
                            </p>
                            <pre className="overflow-x-auto px-3.5 py-3 font-mono text-xs leading-relaxed text-white/90">
                              <code>{item.codeSnippet.content}</code>
                            </pre>
                          </div>
                        )}
                      </section>

                      {/* Real-World Applications */}
                      <section className="border-t border-[#ECE4D5] pt-4">
                        <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#16284C]">
                          Real-World Applications
                        </h4>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#5C5662]">
                          {item.realWorldApplications.map((app) => (
                            <li key={app}>{app}</li>
                          ))}
                        </ul>
                      </section>

                      {/* Connection to My Projects */}
                      <section className="border-t border-[#ECE4D5] pt-4">
                        <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#16284C]">
                          Connection to My Projects
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#2C2830]/85">
                          {item.projectConnection}
                        </p>
                      </section>

                      {/* Notes from Training (Kept strictly separate) */}
                      <section className="rounded-lg border border-dashed border-[#CBBFA8] bg-[#FAF7F0] p-4">
                        <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#16284C]">
                          Notes from Training
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5C5662] italic">
                          {item.trainingNotes ?? DEFAULT_TRAINING_NOTES_COPY}
                        </p>
                      </section>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
