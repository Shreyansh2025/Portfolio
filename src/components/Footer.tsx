import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile.ts';

interface FooterProps {
  onOpenResume: () => void;
  onToggle404?: () => void;
  isNotFoundPage?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume, onToggle404, isNotFoundPage }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#1C1E1D]/8 bg-[#F4EFEB] text-xs text-[#797E7A] font-sans">
      <div className="max-w-6xl mx-auto px-6">
        {/* Primary Row: Identity + Quick Links (clean single line on desktop) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 whitespace-nowrap">
            <span className="font-serif text-sm font-medium text-[#1C1E1D]">{PROFILE.name}</span>
            <span aria-hidden="true" className="text-[#1C1E1D]/20">
              ·
            </span>
            <span>Computer Science & Engineering</span>
            <span aria-hidden="true" className="text-[#1C1E1D]/20">
              ·
            </span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 whitespace-nowrap">
            <button
              onClick={onOpenResume}
              type="button"
              className="hover:text-[#1C1E1D] calm-transition font-mono text-[11px]"
            >
              Resume
            </button>
            <a
              href={PROFILE.links.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1E1D] calm-transition font-mono text-[11px]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1E1D] calm-transition font-mono text-[11px]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.twitter.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1E1D] calm-transition font-mono text-[11px]"
            >
              X
            </a>

            {onToggle404 && (
              <button
                onClick={onToggle404}
                type="button"
                className="hover:text-[#476655] calm-transition font-mono text-[11px] text-[#797E7A]"
                title="Preview minimal 404 error page"
              >
                {isNotFoundPage ? '← Portfolio' : '404 Detour'}
              </button>
            )}

            <button
              onClick={scrollToTop}
              type="button"
              className="group inline-flex items-center gap-1.5 text-[#476655] hover:text-[#3B5647] calm-transition font-mono text-[11px]"
              aria-label="Back to top of page"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 calm-transition" />
            </button>
          </div>
        </div>

        {/* Quiet Aesthetic Footnote */}
        <div className="mt-6 pt-5 border-t border-[#1C1E1D]/6 text-[11px] font-serif italic text-[#797E7A] text-center">
          Designed with restraint · Web Audio synthesized in-browser · Clicks create harmony
        </div>
      </div>
    </footer>
  );
};
