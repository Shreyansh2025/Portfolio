import React from 'react';
import { EXPERTISE_AREAS } from '../data/expertise.ts';

export const SystemsExpertise: React.FC = () => {
  return (
    <section
      id="architecture"
      className="py-20 sm:py-28 md:py-36 border-b border-[#1C1E1D]/8 bg-[#F8F5EE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-9 mb-14 border-b border-[#1C1E1D]/8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#476655] font-medium">
              Technical Core
            </span>
            <h2 className="text-3xl sm:text-[2.5rem] font-serif font-light text-[#1C1E1D] mt-2.5 leading-[1.18]">
              Systems & Engineering Focus
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#797E7A] max-w-md font-sans leading-[1.618]">
            Principles guiding how I structure backend boundaries, handle noisy inputs, and keep
            production services reliable.
          </p>
        </div>

        {/* 4-Item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-9">
          {EXPERTISE_AREAS.map((item) => (
            <div
              key={item.number}
              className="p-6 sm:p-9 rounded-2xl border border-[#1C1E1D]/8 bg-[#FBF9F5] dusk-card calm-transition calm-lift hover:border-[#1C1E1D]/16 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#1C1E1D]/6">
                  <span className="text-xs font-mono text-[#797E7A]">{item.number}</span>
                  <span className="text-[11px] sm:text-xs font-mono text-[#476655]">
                    {item.focus}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif font-normal text-[#1C1E1D] mb-3 leading-[1.3]">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#484C49] leading-[1.618] mb-6">
                  {item.description}
                </p>

                {/* Principles list */}
                <div className="mb-6 space-y-2">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#797E7A] block mb-2">
                    Core Engineering Rules
                  </span>
                  {item.principles.map((principle, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-[11px] sm:text-xs text-[#484C49]"
                    >
                      <span className="text-[#476655] font-mono mt-0.5">·</span>
                      <span className="leading-[1.618]">{principle}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-[#1C1E1D]/6 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#797E7A]">
                {item.stack.map((s, i) => (
                  <React.Fragment key={s}>
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <span className="text-[#1C1E1D]">{s}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
