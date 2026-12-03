import React from 'react';
import { PURSUITS } from '../data/pursuits.ts';

export const HumanPursuits: React.FC = () => {
  return (
    <section
      id="pursuits"
      className="py-20 sm:py-28 md:py-36 border-b border-[#1C1E1D]/8 bg-[#FBF9F5]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-9 mb-14 border-b border-[#1C1E1D]/8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#476655] font-medium">
              Beyond the Resume
            </span>
            <h2 className="text-3xl sm:text-[2.5rem] font-serif font-light text-[#1C1E1D] mt-2.5 leading-[1.18]">
              Curious Pursuits
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#797E7A] max-w-md font-sans leading-[1.618]">
            The quiet hobbies, analog breaks, and side tinkerings that keep my thinking fresh away
            from production codebases.
          </p>
        </div>

        {/* 4-Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-9">
          {PURSUITS.map((item, idx) => (
            <div
              key={item.id}
              className="p-6 sm:p-9 rounded-2xl border border-[#1C1E1D]/8 bg-[#F6F2EC] dusk-card calm-transition calm-lift hover:bg-[#F3EDE4] hover:border-[#1C1E1D]/16 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between pb-3 mb-3.5 border-b border-[#1C1E1D]/6">
                  <span className="text-xs font-mono text-[#797E7A]">0{idx + 1}</span>
                  <span className="text-[11px] sm:text-xs font-mono text-[#476655]">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif font-normal text-[#1C1E1D] mb-3 leading-[1.3]">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#484C49] leading-[1.618] mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1C1E1D]/6 text-[11px] sm:text-xs font-mono text-[#797E7A]">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
