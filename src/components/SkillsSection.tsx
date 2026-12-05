import { SKILL_CATEGORIES } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/[0.06] bg-[#07090F] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#60A5FA]">
            02. Technical Expertise
          </p>
          <h2
            id="skills-heading"
            className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Tools and architectures across the AI application lifecycle.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#94A3B8]">
            Skills organized by engineering layer—reflecting hands-on implementation across multi-agent orchestration, RAG services, backend APIs, test automation, and Azure cloud deployment.
          </p>
        </div>

        {/* Clean hairline matrix without misleading percentage bars or pill clutter */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              className={`flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0C111D] p-6 ${
                idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
                  <h3 className="font-display text-base font-semibold text-white">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#64748B]">
                    {String(category.items.length).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#7C8BA1]">
                  {category.context}
                </p>

                <ul className="mt-5 flex flex-wrap gap-x-2.5 gap-y-2 text-sm text-[#E2E8F0]">
                  {category.items.map((skill, skillIdx) => (
                    <li key={skill} className="inline-flex items-center gap-2.5">
                      <span className="font-medium text-[#E2E8F0]">{skill}</span>
                      {skillIdx < category.items.length - 1 && (
                        <span aria-hidden="true" className="text-[#3B82F6]/60">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
