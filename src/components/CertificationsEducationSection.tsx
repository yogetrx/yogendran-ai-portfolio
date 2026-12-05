import { useState } from 'react';
import {
  CERTIFICATION_CATEGORIES,
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  type CertificationCategory,
} from '../data/portfolio';
import {
  countCertificationsByCategory,
  filterCertifications,
} from '../utils/portfolioLogic';

export function CertificationsEducationSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<CertificationCategory>('All');

  const counts = countCertificationsByCategory(CERTIFICATIONS);
  const visibleCertifications = filterCertifications(
    CERTIFICATIONS,
    selectedCategory,
  );

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-white/[0.06] bg-[#07090F] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Certifications */}
        <div>
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#60A5FA]">
              07. Certifications
            </p>
            <h2
              id="certifications-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Verified credentials across AI, cloud, and engineering fundamentals.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Exact certification and program titles listed from my resume across Microsoft AI, AWS, software engineering, networking, and cybersecurity.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter certifications by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CERTIFICATION_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'border-[#3B82F6] bg-[#101B33] text-white'
                      : 'border-white/[0.08] bg-[#0C111D] text-[#94A3B8] hover:border-white/[0.18] hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#60A5FA]' : 'text-[#64748B]'
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Certifications Grid */}
          <div
            data-testid="certifications-grid"
            className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {visibleCertifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0C111D] p-5"
              >
                <div className="flex items-center justify-between gap-3 text-xs text-[#7C8BA1]">
                  <span>{cert.category}</span>
                  <span className="font-mono text-[#64748B]">{cert.issuer}</span>
                </div>
                <h3 className="mt-2.5 font-display text-[15px] font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Languages */}
        <div className="mt-20 grid grid-cols-1 gap-14 border-t border-white/[0.08] pt-16 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#60A5FA]">08. Education</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
              Academic foundation
            </h2>

            <ol className="mt-8 space-y-6">
              {EDUCATION.map((item) => (
                <li
                  key={`${item.institution}-${item.period}`}
                  className="grid grid-cols-1 gap-2 border-b border-white/[0.07] pb-6 last:border-b-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <p className="font-mono text-xs tabular-nums text-[#60A5FA]">
                      {item.period}
                    </p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-[#94A3B8]">
                      {item.score}
                    </p>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-sm text-[#CBD5E1]">
                      {item.qualification}
                      {item.note ? (
                        <span className="text-[#7C8BA1]"> · {item.note}</span>
                      ) : null}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Languages */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#A78BFA]">09. Languages</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
              Communication
            </h2>

            <div className="mt-8 space-y-5">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.language}
                  className="rounded-lg border border-white/[0.08] bg-[#0C111D] p-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-base font-semibold text-white">
                      {lang.language}
                    </h3>
                    <span className="font-mono text-xs text-[#60A5FA]">
                      {lang.proficiency}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {lang.levelNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
