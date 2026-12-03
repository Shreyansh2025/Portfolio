import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SYSTEM_ARCHITECTURES, type DiagramId } from '../data/architecture.ts';

interface SystemDiagramProps {
  diagramId?: DiagramId;
}

export const SystemDiagram: React.FC<SystemDiagramProps> = ({ diagramId = 'brochureiq' }) => {
  const architecture = SYSTEM_ARCHITECTURES[diagramId];
  const [activeIdx, setActiveIdx] = useState<number>(architecture.defaultStageIdx);

  const stages = architecture.stages;
  const activeStage = stages[activeIdx] ?? stages[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : stages.length - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev < stages.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="rounded-2xl border border-[#1C1E1D]/10 bg-[#F6F3ED] dusk-card p-5 sm:p-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#1C1E1D]/8">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#476655] font-medium">
            {architecture.eyebrow}
          </span>
          <h3 className="text-lg sm:text-xl font-serif font-normal text-[#1C1E1D] mt-1">
            {architecture.title}
          </h3>
        </div>

        {/* Mobile Stage Navigator Counter & Controls */}
        <div className="flex sm:hidden items-center gap-2">
          <span className="text-xs font-mono text-[#797E7A]">
            {activeStage.step}/{stages.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              type="button"
              className="p-1.5 rounded-md bg-[#EFECE5] hover:bg-[#EAE6DF] text-[#1C1E1D] border border-[#1C1E1D]/10 calm-transition"
              aria-label="Previous pipeline stage"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              type="button"
              className="p-1.5 rounded-md bg-[#EFECE5] hover:bg-[#EAE6DF] text-[#1C1E1D] border border-[#1C1E1D]/10 calm-transition"
              aria-label="Next pipeline stage"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="hidden sm:block text-xs text-[#797E7A] font-sans">
          Select any stage to inspect design choices and fault handling
        </p>
      </div>

      {/* Mobile Horizontal Pill Scroller */}
      <div className="flex sm:hidden overflow-x-auto no-scrollbar gap-2 pb-3 mb-3 -mx-1 px-1">
        {stages.map((stage, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveIdx(idx)}
              type="button"
              className={`px-3 py-1.5 rounded-full text-xs font-mono whitespace-nowrap shrink-0 calm-transition border ${
                isSelected
                  ? 'bg-[#1C1E1D] text-[#FBF9F5] border-[#1C1E1D] font-medium'
                  : 'bg-[#EFECE5] text-[#484C49] border-[#1C1E1D]/8 hover:bg-[#EAE6DF]'
              }`}
            >
              <span>
                {stage.step}. {stage.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop 5-Column Grid */}
      <div className="hidden sm:grid sm:grid-cols-5 gap-3.5 mb-6">
        {stages.map((stage, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveIdx(idx)}
              type="button"
              className={`text-left p-4 rounded-xl border calm-transition relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#FBF9F5] dusk-card border-[#476655] shadow-sm ring-1 ring-[#476655]/20'
                  : 'bg-[#EFECE5] border-[#1C1E1D]/6 hover:bg-[#EAE6DF] hover:border-[#1C1E1D]/15'
              }`}
              aria-pressed={isSelected}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#797E7A] mb-2">
                  <span>{stage.step}</span>
                  {idx < stages.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-[#797E7A]/50" />
                  )}
                </div>
                <div
                  className={`text-xs font-medium ${
                    isSelected ? 'text-[#1C1E1D]' : 'text-[#484C49]'
                  }`}
                >
                  {stage.name}
                </div>
              </div>
              <p className="text-[11px] text-[#797E7A] line-clamp-2 mt-2 leading-snug">
                {stage.shortDesc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Detail Panel */}
      <div
        key={activeStage.id}
        className="p-5 sm:p-6 rounded-xl bg-[#FBF9F5] dusk-card border border-[#1C1E1D]/8 animate-calm-reveal"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3.5 mb-4 border-b border-[#1C1E1D]/6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium text-[#476655]">
              Stage {activeStage.step}
            </span>
            <span aria-hidden="true" className="text-[#1C1E1D]/20">
              /
            </span>
            <h4 className="text-sm sm:text-base font-serif font-medium text-[#1C1E1D]">
              {activeStage.technicalDetails.title}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#797E7A]">
            {activeStage.technicalDetails.stack.map((item, i) => (
              <React.Fragment key={item}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <span className="text-[#484C49]">{item}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#484C49] leading-[1.618] mb-5">
          {activeStage.technicalDetails.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-lg bg-[#F5F2EB] border border-[#1C1E1D]/6">
            <span className="font-mono text-[10px] text-[#476655] uppercase tracking-wide block mb-1.5">
              Engineering Decision
            </span>
            <p className="text-[#484C49] leading-[1.618] text-[11px] sm:text-xs">
              {activeStage.technicalDetails.keyDesignChoice}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#F5F2EB] border border-[#1C1E1D]/6">
            <span className="font-mono text-[10px] text-[#476655] uppercase tracking-wide block mb-1.5">
              Fault Tolerance
            </span>
            <p className="text-[#484C49] leading-[1.618] text-[11px] sm:text-xs">
              {activeStage.technicalDetails.resilienceStrategy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
