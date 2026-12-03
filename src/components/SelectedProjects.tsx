import React, { useState } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { PROJECTS } from '../data/projects.ts';
import { SystemDiagram } from './SystemDiagram.tsx';

export const SelectedProjects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('brochureiq');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="work" className="py-20 sm:py-28 md:py-36 border-b border-[#1C1E1D]/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-9 mb-14 border-b border-[#1C1E1D]/8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#476655] font-medium">
              Featured Engineering
            </span>
            <h2 className="text-3xl sm:text-[2.5rem] font-serif font-light text-[#1C1E1D] mt-2.5 leading-[1.18]">
              Selected Projects
            </h2>
          </div>
          <p className="text-sm text-[#797E7A] max-w-md font-sans leading-[1.618]">
            Verified production systems and full-stack applications spanning document intelligence,
            hybrid semantic search, knowledge pipelines, and real-time safety telemetry.
          </p>
        </div>

        {/* Streamlined Project List */}
        <div className="space-y-12 sm:space-y-14">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <article
                key={project.id}
                className="p-6 sm:p-10 rounded-2xl border border-[#1C1E1D]/10 bg-[#FAF7F1] dusk-card calm-transition calm-lift hover:border-[#1C1E1D]/18"
              >
                {/* Meta Bar */}
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-6 border-b border-[#1C1E1D]/6">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#797E7A]">0{idx + 1}</span>
                    <span aria-hidden="true" className="text-[#1C1E1D]/20">
                      /
                    </span>
                    <span className="text-xs font-mono text-[#476655] font-medium">
                      {project.category}
                    </span>
                    <span aria-hidden="true" className="hidden sm:inline text-[#1C1E1D]/20">
                      ·
                    </span>
                    <span className="hidden sm:inline text-xs font-mono text-[#797E7A]">
                      {project.affiliation}
                    </span>
                  </div>

                  {/* Verified Public Links */}
                  <div className="flex items-center gap-5 text-xs font-medium">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#484C49] hover:text-[#1C1E1D] calm-transition"
                        aria-label={`View ${project.title} source code on GitHub`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#476655] hover:text-[#3B5647] calm-transition"
                        aria-label={`Open ${project.title} external link`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{project.demoLabel || 'Live Demo'}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Concise Summary */}
                <div className="mb-7">
                  <h3 className="text-2xl sm:text-[1.95rem] font-serif font-normal text-[#1C1E1D] mb-2 tracking-tight leading-[1.24]">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#476655] font-serif italic mb-3.5">
                    {project.tagline}
                  </p>
                  <p className="text-sm sm:text-[0.95rem] text-[#484C49] leading-[1.618] max-w-3xl">
                    {project.summary}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-[#797E7A] mb-7 pb-5 border-b border-[#1C1E1D]/6">
                  <span className="text-[#1C1E1D] font-medium mr-1">Stack:</span>
                  {project.technologies.map((tech, i) => (
                    <React.Fragment key={tech}>
                      {i > 0 && <span aria-hidden="true">·</span>}
                      <span className="text-[#484C49]">{tech}</span>
                    </React.Fragment>
                  ))}
                </div>

                {/* Verified Outcomes */}
                <div className="mb-7">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#797E7A] block mb-3">
                    Verified Outcomes
                  </span>
                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#484C49]">
                    {project.outcomes.map((outcome, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="w-3.5 h-3.5 text-[#476655] shrink-0 mt-0.5" />
                        <span className="leading-[1.618]">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Deep Dive Disclosure Button */}
                <div className="pt-2">
                  <button
                    onClick={() => toggleExpand(project.id)}
                    type="button"
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#476655] hover:text-[#3B5647] calm-transition py-1 focus:outline-none"
                    aria-expanded={isExpanded}
                  >
                    <span>
                      {isExpanded ? 'Hide architectural deep dive' : 'Explore architectural deep dive'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Collapsible Deep-Dive Details */}
                {isExpanded && (
                  <div className="mt-7 pt-7 border-t border-[#1C1E1D]/8 space-y-7 animate-calm-reveal">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 text-xs">
                      <div>
                        <h4 className="font-mono uppercase tracking-wider text-[#797E7A] mb-2">
                          Problem Context
                        </h4>
                        <p className="text-[#484C49] leading-[1.618]">{project.problem}</p>
                      </div>
                      <div>
                        <h4 className="font-mono uppercase tracking-wider text-[#797E7A] mb-2">
                          My Direct Contribution
                        </h4>
                        <p className="text-[#484C49] leading-[1.618]">{project.contribution}</p>
                      </div>
                      <div>
                        <h4 className="font-mono uppercase tracking-wider text-[#797E7A] mb-2">
                          Engineering Approach
                        </h4>
                        <p className="text-[#484C49] leading-[1.618]">{project.technicalApproach}</p>
                      </div>
                    </div>

                    {/* Interactive Architecture Diagram for BONC Systems */}
                    {project.diagramId && (
                      <div className="mt-6">
                        <SystemDiagram diagramId={project.diagramId} />
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
