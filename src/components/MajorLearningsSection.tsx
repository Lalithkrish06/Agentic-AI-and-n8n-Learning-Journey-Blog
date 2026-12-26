import { MAJOR_LEARNINGS_SLOTS } from '../data/journalData';

const PLACEHOLDER_COPY =
  'Reserved for a verified takeaway from the four-day training once provided.';

export function MajorLearningsSection() {
  return (
    <section
      id="learnings"
      aria-labelledby="major-learnings-heading"
      className="border-b border-[#E2D9C8] bg-[#F2EDE2] py-20 text-[#2C2830] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#DCD2BF] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/75">
              Chapter 06 · Reflections
            </p>
            <h2
              id="major-learnings-heading"
              className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#16284C]"
            >
              Major Learnings
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5C5662]">
              A concise editorial space reserved for the key technical and practical lessons gathered across the four-day training.
            </p>
          </div>
        </div>

        {/* Four Curated Editorial Reflection Entries */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {MAJOR_LEARNINGS_SLOTS.map((slot) => (
            <article
              key={slot.index}
              className="flex h-full flex-col justify-between rounded-xl border border-[#DCD2BF] bg-white p-7 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#EAE2D3] pb-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#16284C] font-serif text-xl font-medium text-[#FFB547] tabular-nums shrink-0"
                  >
                    {slot.index}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-xl font-medium leading-snug text-[#16284C] sm:text-2xl">
                  <span className="sr-only">{slot.index} — </span>
                  {slot.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#5C5662] sm:text-[15px]">
                  {slot.body ? (
                    slot.body
                  ) : (
                    <em className="italic">{PLACEHOLDER_COPY}</em>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
