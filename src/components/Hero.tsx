import React, { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/profile.ts';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Intent (~61.8% golden proportion on desktop) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Professional Descriptor */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-mono tracking-wider text-[#797E7A] uppercase mb-5 sm:mb-7 leading-relaxed">
              {PROFILE.roleDescriptor.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#1C1E1D]/20">
                      ·
                    </span>
                  )}
                  <span className={idx === 1 ? 'text-[#476655] font-medium' : undefined}>
                    {item}
                  </span>
                </React.Fragment>
              ))}
            </div>

            {/* Main Headline (Golden-ratio editorial scale) */}
            <h1 className="text-[2.1rem] sm:text-[3.25rem] lg:text-[3.75rem] font-serif font-light text-[#1C1E1D] leading-[1.14] tracking-tight mb-6 sm:mb-8 text-balance">
              {PROFILE.headlineLead}{' '}
              <em className="italic font-normal text-[#476655]">{PROFILE.headlineAccent}</em>
            </h1>

            {/* Supporting Prose */}
            <p className="text-sm sm:text-[1.0625rem] text-[#484C49] leading-[1.618] max-w-xl mb-6 sm:mb-8 font-normal">
              {PROFILE.heroSummary}
            </p>

            {/* Now / Current Focus Kicker */}
            <div className="mb-8 sm:mb-10 py-2.5 px-3.5 sm:px-4 rounded-xl bg-[#F5F1EB] dusk-card border border-[#1C1E1D]/8 text-[11px] sm:text-xs text-[#797E7A] font-mono flex items-center gap-2.5 max-w-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-[#476655] animate-calm-breathe shrink-0" />
              <span className="leading-[1.5]">
                <strong className="text-[#1C1E1D] font-medium">Now:</strong> {PROFILE.nowStatus}
              </span>
            </div>

            {/* Restrained CTAs */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-7 text-sm font-medium w-full sm:w-auto">
              <a
                href="#work"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1E1D] text-[#FBF9F5] hover:bg-[#476655] calm-transition whitespace-nowrap shadow-sm group"
              >
                <span>Explore selected work</span>
                <ArrowDownRight className="w-4 h-4 text-[#FBF9F5]/75 group-hover:translate-x-0.5 group-hover:translate-y-0.5 calm-transition" />
              </a>

              <div className="flex items-center justify-between w-full sm:w-auto gap-5 pt-1 sm:pt-0">
                <button
                  onClick={onOpenResume}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#476655] hover:text-[#3B5647] hover:underline underline-offset-4 decoration-[#476655] calm-transition py-2"
                >
                  <span>View Resume ↗</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-mono text-[#797E7A] hover:text-[#1C1E1D] calm-transition py-2"
                >
                  <span>Get in touch →</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Slow Ambient Architecture Visual (~38.2% golden proportion on desktop) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
            <div className="w-full max-w-md p-5 sm:p-7 rounded-2xl border border-[#1C1E1D]/8 bg-[#F5F1EB] dusk-card calm-transition relative">
              {/* Header inside visual card */}
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1C1E1D]/6 text-[11px] text-[#797E7A] font-mono">
                <span>System Pipeline Dynamics</span>
                <span className="flex items-center gap-1.5 text-[#476655]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#476655] animate-calm-breathe-slow" />
                  <span>steady</span>
                </span>
              </div>

              {/* Ambient SVG */}
              <div className="relative h-52 sm:h-64 w-full flex items-center justify-center">
                <svg
                  viewBox="0 0 360 260"
                  className="w-full h-full overflow-visible select-none"
                  aria-hidden="true"
                >
                  {/* Flow curves */}
                  <path
                    d="M 40 60 C 120 60, 100 130, 180 130"
                    fill="none"
                    stroke="#D6CFBF"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 180 130 C 240 130, 260 70, 320 70"
                    fill="none"
                    stroke="#D6CFBF"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 180 130 C 240 130, 250 200, 320 200"
                    fill="none"
                    stroke="#D6CFBF"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 40 200 C 110 200, 120 130, 180 130"
                    fill="none"
                    stroke="#D6CFBF"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Unhurried 6.5s–8s ambient packets (disabled under prefers-reduced-motion) */}
                  {!reducedMotion && (
                    <>
                      <circle r="3.5" fill="#476655" opacity="0.85">
                        <animateMotion
                          path="M 40 60 C 120 60, 100 130, 180 130"
                          dur="7.2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="3" fill="#476655" opacity="0.72">
                        <animateMotion
                          path="M 180 130 C 240 130, 260 70, 320 70"
                          dur="6.4s"
                          begin="-1.6s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="3" fill="#476655" opacity="0.72">
                        <animateMotion
                          path="M 180 130 C 240 130, 250 200, 320 200"
                          dur="7s"
                          begin="-2.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="3" fill="#6B8877" opacity="0.6">
                        <animateMotion
                          path="M 40 200 C 110 200, 120 130, 180 130"
                          dur="7.8s"
                          begin="-0.9s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </>
                  )}

                  {/* Nodes */}
                  <g transform="translate(40, 60)">
                    <circle r="16" fill="#EDE7E0" stroke="#CFC5B6" strokeWidth="1" />
                    <circle r="5" fill="#476655" />
                    <text y="28" textAnchor="middle" className="text-[10px] font-mono fill-[#797E7A]">
                      Catalogs
                    </text>
                  </g>

                  <g transform="translate(40, 200)">
                    <circle r="16" fill="#EDE7E0" stroke="#CFC5B6" strokeWidth="1" />
                    <circle r="4" fill="#6B8877" />
                    <text y="28" textAnchor="middle" className="text-[10px] font-mono fill-[#797E7A]">
                      Queries
                    </text>
                  </g>

                  <g transform="translate(180, 130)">
                    <circle r="26" fill="#FBF9F5" stroke="#476655" strokeWidth="1.5" />
                    <circle
                      r="33"
                      fill="none"
                      stroke="#476655"
                      strokeWidth="1"
                      strokeOpacity="0.25"
                      strokeDasharray="2 4"
                      className="animate-calm-breathe-slow"
                    />
                    <circle r="8" fill="#476655" opacity="0.9" />
                    <text
                      y="44"
                      textAnchor="middle"
                      className="text-[11px] font-mono font-medium fill-[#1C1E1D]"
                    >
                      FastAPI & AI Core
                    </text>
                  </g>

                  <g transform="translate(320, 70)">
                    <circle r="18" fill="#EDE7E0" stroke="#CFC5B6" strokeWidth="1" />
                    <circle r="5" fill="#476655" />
                    <text y="29" textAnchor="middle" className="text-[10px] font-mono fill-[#797E7A]">
                      FAISS Index
                    </text>
                  </g>

                  <g transform="translate(320, 200)">
                    <circle r="18" fill="#EDE7E0" stroke="#CFC5B6" strokeWidth="1" />
                    <circle r="5" fill="#476655" />
                    <text y="29" textAnchor="middle" className="text-[10px] font-mono fill-[#797E7A]">
                      Relational DB
                    </text>
                  </g>
                </svg>
              </div>

              {/* Ambient Caption */}
              <div className="mt-3.5 pt-3 border-t border-[#1C1E1D]/6 text-[10px] sm:text-[11px] text-[#797E7A] flex items-center justify-between">
                <span>Extraction, retrieval & structured storage</span>
                <span className="font-mono text-[10px] text-[#476655]">quiet · steady</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
