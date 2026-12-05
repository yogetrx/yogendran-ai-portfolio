import { ABOUT_CONTENT } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.06] bg-[#090D16] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Section title */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#60A5FA]">01. About Me</p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Practical AI engineering grounded in software reliability.
            </h2>
          </div>

          {/* Right column: Narrative */}
          <div className="lg:col-span-8">
            <p className="text-lg font-medium leading-relaxed text-[#E6ECF5]">
              {ABOUT_CONTENT.lead}
            </p>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#A8B5C9]">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Clean 3-column summary pillars with hairline separators */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-10 md:grid-cols-3">
          {ABOUT_CONTENT.pillars.map((pillar) => (
            <div key={pillar.label}>
              <p className="text-xs font-medium text-[#7C8BA1]">{pillar.label}</p>
              <p className="mt-2 font-display text-base font-semibold text-white">
                {pillar.value}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
