import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const HERO_ANCHORS = [
  {
    label: 'Current Role',
    value: 'Project Engineer — Wipro (Client: HP)',
  },
  {
    label: 'Recognition',
    value: 'Wipro FDE Championship',
  },
  {
    label: 'Program Badge',
    value: 'Microsoft Frontier — TITAN Badge',
  },
  {
    label: 'Core Focus',
    value: 'Multi-Agent Systems & RAG on Azure',
  },
];

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const showPortraitImage = Boolean(PROFILE.profileImageUrl && !imageError);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#07090F]"
    >
      {/* Subtle architectural grid + restrained top atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-radial-backdrop"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy & primary actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#94A3B8]">
                <span className="text-[#CBD5E1]">{PROFILE.roleLine}</span>
                <span aria-hidden="true" className="text-[#475569]">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-[2.25rem] font-bold leading-[1.09] tracking-[-0.03em] text-white sm:text-[2.85rem] lg:text-[3.35rem]">
                {PROFILE.heroHeading}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#B4C0D3] sm:text-[1.0625rem]">
                {PROFILE.heroSupporting}
              </p>

              {/* Focus disciplines as clean unboxed typographic strip */}
              <p className="mt-5 font-mono text-xs tracking-wide text-[#7C8BA1]">
                {PROFILE.focusAreas.join('  |  ')}
              </p>

              {/* Primary & secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
                >
                  Explore My Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0E1320] px-5 py-2.5 text-sm font-medium text-[#E6ECF5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/[0.24] hover:bg-[#131A2C] hover:text-white"
                >
                  <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  Download Resume
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-medium text-[#CBD5E1] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/[0.1] hover:bg-white/[0.03] hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  Contact Me
                </a>
              </div>
            </div>

            {/* Direct social links */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.07] pt-6 text-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#CBD5E1] transition-colors hover:text-white"
              >
                <Github className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                <span>github.com/yogetrx</span>
              </a>
              <span aria-hidden="true" className="text-[#334155]">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#CBD5E1] transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Replaceable professional portrait frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B101C] p-6 sm:p-7">
              {showPortraitImage ? (
                <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-lg bg-[#0E1424]">
                  <img
                    src={PROFILE.profileImageUrl!}
                    alt="Yogendran N — Project Engineer and AI Systems Builder"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07090F]/90 via-[#07090F]/45 to-transparent p-5">
                    <p className="font-display text-base font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-[#CBD5E1]">
                      {PROFILE.roleLine} · {PROFILE.location}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Subtle top technical label */}
                  <div className="flex items-center justify-between text-xs text-[#7C8BA1]">
                    <span className="font-mono">Profile Portrait</span>
                    <span className="font-mono tabular-nums">11.94° N, 79.81° E</span>
                  </div>

                  {/* Intentional architectural monogram visual slot */}
                  <div className="my-8 flex flex-1 flex-col items-center justify-center">
                    <div className="relative flex h-44 w-44 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#0F1627]">
                      <svg
                        viewBox="0 0 180 180"
                        className="absolute inset-0 h-full w-full opacity-55"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id="portraitGridGrad"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.15" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="90"
                          cy="90"
                          r="68"
                          fill="none"
                          stroke="url(#portraitGridGrad)"
                          strokeWidth="1"
                          strokeDasharray="3 5"
                        />
                        <circle
                          cx="90"
                          cy="90"
                          r="48"
                          fill="none"
                          stroke="#3B82F6"
                          strokeOpacity="0.22"
                          strokeWidth="1"
                        />
                        <line
                          x1="20"
                          y1="90"
                          x2="160"
                          y2="90"
                          stroke="#94A3B8"
                          strokeOpacity="0.09"
                          strokeWidth="1"
                        />
                        <line
                          x1="90"
                          y1="20"
                          x2="90"
                          y2="160"
                          stroke="#94A3B8"
                          strokeOpacity="0.09"
                          strokeWidth="1"
                        />
                      </svg>
                      <span className="relative font-display text-5xl font-bold tracking-tight text-white">
                        Y<span className="text-[#3B82F6]">N</span>
                      </span>
                    </div>

                    <p className="mt-5 font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 text-center text-xs text-[#94A3B8]">
                      AI Systems · Multi-Agent Orchestration · Cloud Automation
                    </p>
                  </div>

                  {/* Clean portrait slot footer */}
                  <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4 text-xs text-[#7C8BA1]">
                    <span>Profile Portrait Area</span>
                    <span className="font-mono text-[#94A3B8]">
                      Replaceable Image Slot
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-width anchor strip below the hero split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/[0.07] border-t border-white/[0.08] pt-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HERO_ANCHORS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-4 sm:py-3 ${
                idx === 0 ? 'lg:pr-6' : 'lg:px-6'
              }`}
            >
              <p className="text-xs font-medium text-[#7C8BA1]">{item.label}</p>
              <p className="mt-1.5 text-sm font-medium text-[#E6ECF5]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
