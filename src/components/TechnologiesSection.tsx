import { useState, type ComponentType } from 'react';
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Github,
  Globe,
  Layers,
  Plug,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  PROJECT_REPOSITORIES,
  TECHNOLOGIES_LIST,
  type TechnologyIconKey,
} from '../data/journalData';

type ToolFilter = 'all' | 'verified' | 'to-confirm';

const ICON_MAP: Record<TechnologyIconKey, ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  workflow: Workflow,
  plug: Plug,
  layers: Layers,
  github: Github,
  sparkles: Sparkles,
  bot: Bot,
  cpu: Cpu,
  database: Database,
  globe: Globe,
  terminal: Terminal,
  wrench: Wrench,
  clipboard: ClipboardCheck,
  activity: Activity,
  webhook: Webhook,
  code: Code2,
  'file-code': FileCode2,
};

export function TechnologiesSection() {
  const [filter, setFilter] = useState<ToolFilter>('all');

  const totalCount = TECHNOLOGIES_LIST.length;
  const verifiedCount = TECHNOLOGIES_LIST.filter((t) => t.status === 'verified').length;
  const toConfirmCount = TECHNOLOGIES_LIST.filter((t) => t.status === 'to-confirm').length;

  const filteredTools = TECHNOLOGIES_LIST.filter((item) => {
    if (filter === 'verified') return item.status === 'verified';
    if (filter === 'to-confirm') return item.status === 'to-confirm';
    return true;
  });

  const repoMap = new Map(PROJECT_REPOSITORIES.map((repo) => [repo.id, repo]));

  return (
    <section
      id="technologies"
      className="border-b border-[#E2D9C8] bg-[#FAF7F0] py-20 text-[#2C2830] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading & Summary Counts */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2D9C8] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#16284C]/70">
              Chapter 05 · Stack &amp; Ecosystem
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#16284C]">
              Technologies &amp; Tools
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5C5662]">
              An evidence-based inventory of the models, frameworks, protocols, and platforms across this learning journal — clearly separating verified implementation tools from entries awaiting confirmation.
            </p>
            <p className="mt-4 font-mono text-xs text-[#16284C]/80 tabular-nums">
              <span>{totalCount} total</span>
              <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
              <span>{verifiedCount} verified</span>
              <span aria-hidden="true" className="mx-2 text-[#C8BEAC]">·</span>
              <span>{toConfirmCount} to confirm</span>
            </p>
          </div>

          {/* Functional Segmented Filters */}
          <div
            role="tablist"
            aria-label="Filter technologies by verification status"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#EAE3D5] p-1 lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB547] ${
                filter === 'all'
                  ? 'bg-[#16284C] text-white shadow-xs'
                  : 'text-[#2C2830]/80 hover:text-[#16284C]'
              }`}
            >
              All ({totalCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'verified'}
              onClick={() => setFilter('verified')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB547] ${
                filter === 'verified'
                  ? 'bg-[#16284C] text-white shadow-xs'
                  : 'text-[#2C2830]/80 hover:text-[#16284C]'
              }`}
            >
              Verified ({verifiedCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'to-confirm'}
              onClick={() => setFilter('to-confirm')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB547] ${
                filter === 'to-confirm'
                  ? 'bg-[#16284C] text-white shadow-xs'
                  : 'text-[#2C2830]/80 hover:text-[#16284C]'
              }`}
            >
              To Confirm ({toConfirmCount})
            </button>
          </div>
        </div>

        {/* Technology Cards Grid */}
        {filteredTools.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const Icon = ICON_MAP[tool.iconKey];
              const isVerified = tool.status === 'verified';
              const linkedRepos = (tool.projectIds ?? [])
                .map((id) => repoMap.get(id))
                .filter((repo): repo is NonNullable<typeof repo> => Boolean(repo));

              return (
                <article
                  key={tool.id}
                  className={`flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 ${
                    isVerified
                      ? 'border-[#16284C]/20 bg-white hover:border-[#16284C]/40 hover:shadow-xs'
                      : 'border-dashed border-[#CFC4B0] bg-[#F2EDE2]/70 hover:border-[#A99D88]'
                  }`}
                >
                  <div>
                    {/* Top Row: Neutral Icon + Accessible Verification Status */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border shrink-0 ${
                          isVerified
                            ? 'border-[#16284C]/15 bg-[#16284C] text-[#FFB547]'
                            : 'border-[#CFC4B0] bg-white/80 text-[#5C5662]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden={true} />
                      </div>

                      {isVerified ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#16284C]/8 px-2.5 py-1 text-[11px] font-semibold text-[#16284C]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#16284C]" aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E4DDD0] px-2.5 py-1 text-[11px] font-semibold text-[#4B4650]">
                          <Clock className="h-3.5 w-3.5 text-[#5C5662]" aria-hidden="true" />
                          <span>To Confirm</span>
                        </span>
                      )}
                    </div>

                    {/* Category & Name */}
                    <p className="mt-4 font-mono text-[11px] font-medium text-[#5C5662]">
                      {tool.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-medium leading-snug text-[#16284C]">
                      {tool.name}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5662]">
                      {tool.description}
                    </p>
                  </div>

                  {/* Evidence & Supported Project Connections */}
                  <div className="mt-5 space-y-3 border-t border-[#E6DEC9] pt-4 text-xs">
                    <div>
                      <p className="font-semibold text-[#16284C]">
                        {isVerified ? 'Evidence' : 'Status'}
                      </p>
                      <p className="mt-0.5 leading-relaxed text-[#5C5662]">
                        {isVerified ? `${tool.trainingDays} — ${tool.evidence}` : tool.evidence}
                      </p>
                    </div>

                    {isVerified && tool.projectConnectionLabel && (
                      <div>
                        <p className="font-semibold text-[#16284C]">
                          Project Connection
                        </p>
                        <p className="mt-0.5 text-[#5C5662]">
                          {tool.projectConnectionLabel}
                        </p>
                        {linkedRepos.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                            {linkedRepos.slice(0, 2).map((repo) => (
                              <a
                                key={repo.id}
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-[#16284C] underline decoration-[#CFC4B0] underline-offset-4 transition-colors hover:decoration-[#FFB547]"
                              >
                                <span className="max-w-[190px] truncate">{repo.title}</span>
                                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                              </a>
                            ))}
                            {linkedRepos.length > 2 && (
                              <a
                                href="#projects"
                                className="font-medium text-[#5C5662] underline decoration-[#CFC4B0] underline-offset-4 transition-colors hover:text-[#16284C] hover:decoration-[#FFB547]"
                              >
                                +{linkedRepos.length - 2} more in Code Index
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-dashed border-[#CBBFA8] bg-[#F2EDE2] p-10 text-center">
            <p className="font-serif text-lg font-medium text-[#16284C]">
              No matching technologies found
            </p>
            <p className="mt-1 text-sm text-[#5C5662]">
              Switch back to All to inspect the complete ecosystem inventory.
            </p>
          </div>
        )}

        {/* Explanatory Accuracy Note */}
        <p className="mt-8 border-t border-[#E2D9C8] pt-5 text-xs leading-relaxed text-[#5C5662]">
          <span className="font-semibold text-[#16284C]">Verification note:</span>{' '}
          Entries marked <span className="font-medium text-[#16284C]">Verified</span> are backed directly by uploaded workflow screenshots, demonstration recordings, or linked GitHub repositories. Entries marked <span className="font-medium text-[#16284C]">To Confirm</span> remain listed for transparency until direct training notes or implementation artifacts confirm their usage. Neutral icons are used where official brand logos are not bundled locally.
        </p>
      </div>
    </section>
  );
}
