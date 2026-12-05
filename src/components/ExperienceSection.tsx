import { Award } from 'lucide-react';
import { ACHIEVEMENTS, EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-white/[0.06] bg-[#090D16] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Professional Experience */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#60A5FA]">
              05. Professional Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Engineering automation and AI workflow integration.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Applying software automation, AI workflow integration, and test engineering in an enterprise client environment.
            </p>
          </div>

          <div className="lg:col-span-8">
            {EXPERIENCE.map((item) => (
              <article
                key={`${item.company}-${item.role}`}
                className="rounded-xl border border-white/[0.09] bg-[#0C1220] p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-white/[0.07] pb-5 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
                      {item.company}{' '}
                      <span className="text-[#64748B]">·</span> Client:{' '}
                      {item.client}
                    </p>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-[#60A5FA]">
                    {item.period}
                  </p>
                </div>

                <p className="mt-5 text-[15px] leading-[1.7] text-[#B4C0D3]">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                      />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Achievements & Recognition */}
        <div className="mt-20 border-t border-white/[0.08] pt-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#A78BFA]">
              06. Achievements &amp; Recognition
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Program honors and forward-deployed recognition.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ACHIEVEMENTS.map((achievement) => (
              <div
                key={achievement.title}
                className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0C1220] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#94A3B8]">
                      {achievement.classification}
                    </span>
                    <Award
                      className="h-4 w-4 shrink-0 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#7C8BA1]">
                    {achievement.issuer}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#B4C0D3]">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
