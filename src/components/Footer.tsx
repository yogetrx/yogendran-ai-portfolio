import { Download } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#07090F] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.07] pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-semibold text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[#7C8BA1]">
              {PROFILE.roleLine} · {PROFILE.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#94A3B8]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>© {year} {PROFILE.name}. Built with React, TypeScript, and Tailwind CSS.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#CBD5E1]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#CBD5E1]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume PDF
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
