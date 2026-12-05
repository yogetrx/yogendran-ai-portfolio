import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolio';
import { hasVerifiedLiveDemo } from '../utils/portfolioLogic';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasDemo = hasVerifiedLiveDemo(project);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060B]/82 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B101C]">
        {/* Sticky modal header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#090D16] px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-xs text-[#60A5FA]">
              Case Study {project.index} · {project.category}
            </p>
            <h3
              id="case-study-modal-title"
              className="mt-1.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8]">{project.subtitle}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} case study`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0E1526] text-[#CBD5E1] transition-colors hover:border-white/[0.22] hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable case study body */}
        <div className="overflow-y-auto px-6 py-7 sm:px-8">
          <div className="space-y-9">
            {/* 1. Problem Statement */}
            <div>
              <h4 className="font-display text-sm font-semibold text-white">
                01. Problem Statement
              </h4>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-[#B4C0D3]">
                {project.problemStatement}
              </p>
            </div>

            {/* 2. Architecture Overview & Diagram */}
            <div className="border-t border-white/[0.07] pt-8">
              <h4 className="font-display text-sm font-semibold text-white">
                02. Architecture Overview
              </h4>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-[#B4C0D3]">
                {project.architectureOverview}
              </p>
              <div className="mt-5">
                <ArchitectureDiagram projectId={project.id} />
              </div>
            </div>

            {/* 3. Technologies Used */}
            <div className="border-t border-white/[0.07] pt-8">
              <h4 className="font-display text-sm font-semibold text-white">
                03. Technologies Used
              </h4>
              <p className="mt-3 font-mono text-xs leading-loose text-[#CBD5E1]">
                {project.technologies.join('  ·  ')}
              </p>
            </div>

            {/* 4. Key Engineering Decisions */}
            <div className="border-t border-white/[0.07] pt-8">
              <h4 className="font-display text-sm font-semibold text-white">
                04. Key Engineering Decisions
              </h4>
              <div className="mt-4 space-y-5">
                {project.engineeringDecisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="rounded-lg border border-white/[0.07] bg-[#0E1422] p-4 sm:p-5"
                  >
                    <p className="font-display text-sm font-semibold text-white">
                      {decision.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Implementation Details */}
            <div className="border-t border-white/[0.07] pt-8">
              <h4 className="font-display text-sm font-semibold text-white">
                05. Implementation Details
              </h4>
              <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#B4C0D3]">
                {project.implementationDetails.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 6. Deployment Information */}
            <div className="border-t border-white/[0.07] pt-8">
              <h4 className="font-display text-sm font-semibold text-white">
                06. Deployment Information
              </h4>
              <p className="mt-2 font-mono text-xs text-[#60A5FA]">
                {project.deploymentInfo.platform}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B4C0D3]">
                {project.deploymentInfo.summary}
              </p>
              <ul className="mt-3.5 space-y-2 text-sm text-[#94A3B8]">
                {project.deploymentInfo.components.map((component) => (
                  <li key={component} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                    />
                    <span>{component}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Modal footer with verified links */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] bg-[#090D16] px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0E1526] px-4 py-2 text-xs font-semibold text-[#E6ECF5] whitespace-nowrap shrink-0 transition-colors hover:border-white/[0.24] hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Source Code on GitHub
            </a>

            {hasDemo ? (
              <a
                href={project.liveDemoUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
              >
                Open Live Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs font-medium text-[#7C8BA1]">
                Demo link coming soon
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
