import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ENGINEERING_WORKFLOW } from '../data/portfolio';

export function EngineeringApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = ENGINEERING_WORKFLOW[activeIndex];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-b border-white/[0.06] bg-[#07090F] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#60A5FA]">
            04. Engineering Approach
          </p>
          <h2
            id="approach-heading"
            className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            How I Engineer AI Solutions
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#94A3B8]">
            Prototyping a prompt takes minutes; shipping an AI system that stays reliable under real inputs takes structured architecture, evaluation tests, and cloud observability. I build AI systems designed to hold up in practical environments—not just isolated demos.
          </p>
        </div>

        {/* Interactive 8-step workflow pipeline */}
        <div
          role="tablist"
          aria-label="AI engineering workflow stages"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8"
        >
          {ENGINEERING_WORKFLOW.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                id={`workflow-tab-${stage.step}`}
                aria-selected={isSelected}
                aria-controls="workflow-stage-panel"
                onClick={() => setActiveIndex(idx)}
                className={`group flex min-h-[74px] flex-col justify-between rounded-lg border px-3.5 py-3 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#101B33] text-white'
                    : 'border-white/[0.08] bg-[#0C111D] text-[#94A3B8] hover:border-white/[0.18] hover:text-[#E6ECF5]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-[#60A5FA]' : 'text-[#64748B]'
                  }`}
                >
                  {stage.step}
                </span>
                <span className="mt-2 text-xs font-semibold leading-snug">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Full pipeline breadcrumb strip */}
        <div
          aria-hidden="true"
          className="mt-4 hidden items-center justify-between overflow-x-auto px-1 font-mono text-[11px] text-[#64748B] lg:flex"
        >
          {ENGINEERING_WORKFLOW.map((stage, idx) => (
            <div key={stage.step} className="flex items-center gap-2">
              <span
                className={
                  idx === activeIndex ? 'text-[#60A5FA]' : 'text-[#64748B]'
                }
              >
                {stage.shortLabel}
              </span>
              {idx < ENGINEERING_WORKFLOW.length - 1 && (
                <ChevronRight className="h-3.5 w-3.5 text-[#334155]" />
              )}
            </div>
          ))}
        </div>

        {/* Active stage detail panel */}
        <div
          id="workflow-stage-panel"
          role="tabpanel"
          aria-labelledby={`workflow-tab-${activeStage.step}`}
          className="mt-6 rounded-xl border border-white/[0.08] bg-[#0C111D] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tabular-nums text-[#60A5FA]">
                Stage {activeStage.step} of 08
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#B4C0D3]">
                {activeStage.summary}
              </p>
            </div>

            <div className="border-t border-white/[0.07] pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-xs font-semibold text-[#94A3B8]">
                Applied Engineering Practices
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
                {activeStage.practices.map((practice) => (
                  <li key={practice} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                    />
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
