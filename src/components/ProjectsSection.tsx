import { useState } from 'react';
import { ArrowUpRight, FileText, Github } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { getProjectById, hasVerifiedLiveDemo } from '../utils/portfolioLogic';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

export function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const activeProject: ProjectCaseStudy | null = getProjectById(
    PROJECTS,
    selectedProjectId,
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/[0.06] bg-[#090D16] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#60A5FA]">
              03. Featured Engineering Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Deployable AI systems built end to end.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#94A3B8]">
              Each project pairs LLM orchestration or Retrieval-Augmented Generation with structured backend APIs, evaluation workflows, and cloud hosting. Open any case study for the full architecture and engineering trade-offs.
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-10">
          {PROJECTS.map((project) => {
            const hasDemo = hasVerifiedLiveDemo(project);

            return (
              <article
                key={project.id}
                className="rounded-xl border border-white/[0.09] bg-[#0C1220] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                  {/* Left: Project narrative & engineering highlights */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#7C8BA1]">
                        <span className="font-mono text-[#60A5FA]">
                          Project {project.index}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#94A3B8]">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-[15px] leading-[1.7] text-[#B4C0D3]">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Clean unboxed technology line */}
                      <p className="mt-6 border-t border-white/[0.07] pt-4 font-mono text-xs leading-relaxed text-[#7C8BA1]">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    {/* Action row */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        View Case Study
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0F172A] px-4 py-2 text-xs font-medium text-[#E6ECF5] whitespace-nowrap shrink-0 transition-colors hover:border-white/[0.24] hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>

                      {hasDemo ? (
                        <a
                          href={project.liveDemoUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.04] hover:text-[#93C5FD]"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="px-2 text-xs text-[#64748B]">
                          Demo link coming soon
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right: System architecture diagram & deployment note */}
                  <div className="flex flex-col gap-4 lg:col-span-6">
                    <div className="flex items-center justify-between text-xs text-[#7C8BA1]">
                      <span className="font-medium text-[#CBD5E1]">
                        System Architecture
                      </span>
                      <span className="font-mono">{project.deploymentInfo.platform}</span>
                    </div>
                    <ArchitectureDiagram projectId={project.id} compact />
                    <div className="border-t border-white/[0.07] pt-3.5 text-xs leading-relaxed text-[#94A3B8]">
                      <span className="font-semibold text-[#CBD5E1]">
                        Deployment:{' '}
                      </span>
                      {project.deploymentInfo.summary}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
