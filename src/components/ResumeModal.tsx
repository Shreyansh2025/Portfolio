import React, { useEffect } from 'react';
import { X, Printer, Download } from 'lucide-react';
import { PROFILE } from '../data/profile.ts';
import { WORK_EXPERIENCE } from '../data/experience.ts';
import { PROJECTS } from '../data/projects.ts';
import { ACHIEVEMENTS, LEADERSHIP_ROLES, TECHNICAL_SKILLS } from '../data/credentials.ts';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1E1D]/45 backdrop-blur-sm animate-calm-reveal"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#FBF9F5] border border-[#1C1E1D]/15 dusk-card rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1C1E1D]/10 bg-[#F5F1EB] shrink-0">
          <div className="flex items-center gap-3">
            <h2
              id="resume-title"
              className="text-sm font-mono uppercase tracking-wider text-[#1C1E1D] font-medium"
            >
              Curriculum Vitae · {PROFILE.name}
            </h2>
            <span className="hidden sm:inline-block text-xs font-mono text-[#476655]">
              (Updated Nov 2026)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumePdfFilename}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1E1D] text-[#FBF9F5] hover:bg-[#476655] text-xs font-medium calm-transition"
              title="Download official resume PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
            </a>

            <button
              onClick={handlePrint}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1C1E1D]/10 bg-[#FBF9F5] hover:bg-[#EDE7E0] text-xs font-medium text-[#484C49] hover:text-[#1C1E1D] calm-transition"
              title="Print this resume view"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-[#797E7A] hover:text-[#1C1E1D] hover:bg-[#1C1E1D]/5 calm-transition"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Document Body */}
        <div className="overflow-y-auto p-6 sm:p-10 font-sans text-xs sm:text-sm text-[#484C49] space-y-7 print:p-0">
          {/* Header (Phone intentionally omitted from public HTML) */}
          <div className="border-b border-[#1C1E1D]/10 pb-6">
            <h1 className="text-2xl sm:text-3xl font-serif font-normal text-[#1C1E1D] mb-1.5 uppercase tracking-tight">
              {PROFILE.name}
            </h1>
            <p className="text-sm text-[#476655] font-mono mb-3">
              Computer Science Undergraduate · Backend Engineering, Hybrid Search & Applied AI
            </p>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs font-mono text-[#797E7A]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#1C1E1D] calm-transition"
              >
                {PROFILE.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1E1D] calm-transition"
              >
                {PROFILE.links.github.display}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1E1D] calm-transition"
              >
                {PROFILE.links.linkedin.display}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.links.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1E1D] calm-transition"
              >
                {PROFILE.links.leetcode.display}
              </a>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#476655] font-semibold pb-1.5 mb-2.5 border-b border-[#1C1E1D]/8">
              Education
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
              <span className="text-sm font-medium text-[#1C1E1D]">
                {PROFILE.education.institution} — {PROFILE.education.degree}
              </span>
              <span className="font-mono text-xs text-[#797E7A]">
                {PROFILE.education.period} · {PROFILE.education.location}
              </span>
            </div>
            <p className="text-xs font-mono text-[#476655]">GPA: {PROFILE.education.gpa}</p>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#476655] font-semibold pb-1.5 mb-2.5 border-b border-[#1C1E1D]/8">
              Technical Skills
            </h3>
            <div className="space-y-1.5 text-xs leading-[1.618]">
              {TECHNICAL_SKILLS.map((group) => (
                <div key={group.label}>
                  <span className="font-mono text-[#797E7A]">{group.label}:</span>{' '}
                  <span className="text-[#1C1E1D]">{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#476655] font-semibold pb-1.5 mb-3 border-b border-[#1C1E1D]/8">
              Work Experience
            </h3>

            <div className="space-y-5">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <span className="text-sm font-medium text-[#1C1E1D]">
                      {exp.company} — {exp.role}
                    </span>
                    <span className="font-mono text-xs text-[#797E7A]">
                      {exp.period} · {exp.location}
                    </span>
                  </div>
                  <ul className="list-disc list-inside space-y-1.5 text-xs text-[#484C49] leading-[1.618]">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Engineering Projects */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#476655] font-semibold pb-1.5 mb-3 border-b border-[#1C1E1D]/8">
              Selected Projects
            </h3>

            <div className="space-y-4">
              {PROJECTS.map((project) => {
                const displayLinks = [
                  project.githubUrl?.replace(/^https?:\/\//, ''),
                  project.demoUrl?.replace(/^https?:\/\//, ''),
                ].filter(Boolean);

                return (
                  <div key={project.id}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <span className="text-sm font-medium text-[#1C1E1D]">
                        {project.resumeTitle}
                      </span>
                      {displayLinks.length > 0 && (
                        <span className="font-mono text-xs text-[#797E7A]">
                          {displayLinks.join(' · ')}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-[#797E7A] mb-1.5">
                      {project.technologies.join(', ')}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-xs text-[#484C49] leading-[1.618]">
                      {project.resumeBullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Leadership & Community */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#476655] font-semibold pb-1.5 mb-3 border-b border-[#1C1E1D]/8">
              Leadership & Community
            </h3>
            <div className="space-y-3 text-xs">
              {LEADERSHIP_ROLES.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                    <span className="font-medium text-[#1C1E1D]">
                      {item.role} · {item.organization}
                    </span>
                    <span className="font-mono text-[#797E7A]">{item.period}</span>
                  </div>
                  <p className="text-[#484C49] leading-[1.618]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#476655] font-semibold pb-1.5 mb-2.5 border-b border-[#1C1E1D]/8">
              Achievements
            </h3>
            <ul className="space-y-1.5 text-xs text-[#484C49] leading-[1.618]">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <span className="text-[#476655] font-mono">·</span>
                  <span>
                    <strong className="text-[#1C1E1D] font-medium">{item.title}:</strong>{' '}
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-[#1C1E1D]/10 bg-[#F5F1EB] flex items-center justify-between text-xs font-mono text-[#797E7A] shrink-0">
          <span>{PROFILE.email}</span>
          <button
            onClick={onClose}
            type="button"
            className="px-4 py-1.5 rounded-full bg-[#1C1E1D] text-[#FBF9F5] hover:bg-[#476655] calm-transition font-sans text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
