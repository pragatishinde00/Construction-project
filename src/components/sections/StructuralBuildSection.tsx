import React, { useState } from 'react';
import { Hammer, CheckCircle, ArrowRight } from 'lucide-react';


// Load frame images using Vite glob import sorted numerically
const frameModules = import.meta.glob<string>('../asset/frames/*.png', { eager: true, import: 'default' });
const frameUrls = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/frame-(\d+)/)?.[1] || '0', 10);
    const numB = parseInt(b.match(/frame-(\d+)/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map((key) => frameModules[key]);

const RCC_STAGES = [
  {
    id: 1,
    frameIndex: 0,
    title: '01. Excavation & Foundation',
    duration: 'Month 1–2',
    tech: 'Reinforced Concrete Footing',
    desc: 'Site grading, soil compaction testing, and RCC footing pour for foundational load distribution.',
  },
  {
    id: 2,
    frameIndex: 10,
    title: '02. RCC Columns & Beams',
    duration: 'Month 3–4',
    tech: 'M25 Grade Concrete Columns',
    desc: 'Casting vertical RCC columns and horizontal tie-beams for the primary structural skeleton.',
  },
  {
    id: 3,
    frameIndex: 20,
    title: '03. Slabs & Floor Decks',
    duration: 'Month 5–6',
    tech: 'Monolithic RCC Slab Pour',
    desc: 'Shuttering, rebar mesh layout, and concrete pouring for ground and cantilevered first floor slabs.',
  },
  {
    id: 4,
    frameIndex: 30,
    title: '04. Masonry & Wall Enclosure',
    duration: 'Month 7–8',
    tech: 'Fly Ash Brickwork',
    desc: 'High-density fly ash brick masonry infill, electrical conduit chases, and window rough openings.',
  },
  {
    id: 5,
    frameIndex: 40,
    title: '05. Windows, Finishes & Glass',
    duration: 'Month 9–10',
    tech: 'Low-E Glazing & Wood Louvers',
    desc: 'Installation of floor-to-ceiling glass curtain walls, exterior wood accent louvers, and interior MEP.',
  },
  {
    id: 6,
    frameIndex: 49,
    title: '06. Landscaping & Completion',
    duration: 'Month 11',
    tech: 'Finished Architectural Villa',
    desc: 'Paved driveway, exterior render paint, architectural lighting, entrance paving, and final handover.',
  },
];

export const StructuralBuildSection: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const currentStage = RCC_STAGES[activeStageIndex];
  const activeFrameUrl = frameUrls[currentStage.frameIndex] || frameUrls[0];

  return (
    <section id="construction" className="relative w-full py-24 bg-[#FAFBF7] border-b border-[#18221B]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
              <Hammer className="w-3.5 h-3.5" />
              SECTION 03 — RCC STRUCTURAL STAGE INSPECTION
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
              Inspect Every Construction Phase <br />
              <span className="gradient-text-forest">With Precision Intelligence.</span>
            </h2>
          </div>
          <p className="text-[#5C6B61] text-base max-w-md">
            Understand how an RCC framed residential villa transitions from excavation to completed architecture.
          </p>
        </div>

        {/* Main Display: Stage Frame Image + Info Grid */}
        <div className="bg-white/90 border border-[#18221B]/10 rounded-3xl p-6 md:p-8 shadow-xl shadow-black/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Frame Display Canvas/Image */}
            <div className="lg:col-span-7 aspect-[16/10] relative rounded-2xl overflow-hidden border border-[#18221B]/10 bg-[#F4F6F1] shadow-inner">
              <img
                src={activeFrameUrl}
                alt={currentStage.title}
                className="w-full h-full object-cover transition-all duration-500"
              />

              {/* Overlay Tag */}
              <div className="absolute top-4 left-4 bg-white/90 border border-[#18221B]/10 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold text-[#2E5A44] shadow-sm backdrop-blur-md">
                STAGE {currentStage.id} OF 6 • {currentStage.duration}
              </div>
            </div>

            {/* Right: Stage Specifications */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
              <div>
                <span className="text-xs font-mono text-[#2E5A44] font-bold uppercase tracking-widest bg-[#2E5A44]/10 px-3 py-1 rounded-full border border-[#2E5A44]/20 inline-block mb-3">
                  {currentStage.tech}
                </span>
                <h3 className="text-2xl font-bold font-heading text-[#18221B] mb-3">
                  {currentStage.title}
                </h3>
                <p className="text-sm text-[#5C6B61] leading-relaxed mb-6">
                  {currentStage.desc}
                </p>

                {/* Technical RCC Checklist */}
                <div className="space-y-2.5 pt-4 border-t border-[#18221B]/10 text-xs font-mono text-[#18221B]">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2E5A44]" />
                    <span>IS 456 Structural Code Verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2E5A44]" />
                    <span>Concrete Curing Schedule Included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2E5A44]" />
                    <span>Material Quantity BOQ Linked</span>
                  </div>
                </div>
              </div>

              {/* Progress Stepper Controls */}
              <div className="pt-6 border-t border-[#18221B]/10 flex items-center justify-between">
                <button
                  disabled={activeStageIndex === 0}
                  onClick={() => setActiveStageIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 rounded-xl border border-[#18221B]/15 text-xs font-mono font-semibold text-[#18221B] disabled:opacity-40 hover:bg-[#FAFBF7] transition-all"
                >
                  ← Previous Stage
                </button>

                <span className="text-xs font-mono text-[#5C6B61]">
                  {activeStageIndex + 1} / {RCC_STAGES.length}
                </span>

                <button
                  disabled={activeStageIndex === RCC_STAGES.length - 1}
                  onClick={() => setActiveStageIndex((prev) => Math.min(RCC_STAGES.length - 1, prev + 1))}
                  className="px-4 py-2 rounded-xl bg-[#2E5A44] text-white text-xs font-mono font-semibold disabled:opacity-40 hover:bg-[#234735] transition-all flex items-center gap-1.5 shadow-md shadow-[#2E5A44]/20"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Stage Selector Grid Pills */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mt-8 pt-6 border-t border-[#18221B]/10">
            {RCC_STAGES.map((stg, idx) => {
              const isActive = activeStageIndex === idx;
              return (
                <button
                  key={stg.id}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`p-3 rounded-2xl text-left border transition-all ${
                    isActive
                      ? 'bg-[#2E5A44]/10 border-[#2E5A44] text-[#2E5A44] shadow-sm'
                      : 'bg-[#FAFBF7] border-[#18221B]/10 text-[#5C6B61] hover:border-[#18221B]/30'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider mb-1">
                    {stg.duration}
                  </div>
                  <div className="text-xs font-bold truncate text-[#18221B]">{stg.title.split('.')[1]}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
