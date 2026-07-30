import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import representative frames from asset folder
const frameModules = import.meta.glob<string>('../asset/frames/*.png', { eager: true, import: 'default' });
const frameUrls = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/frame-(\d+)/)?.[1] || '0', 10);
    const numB = parseInt(b.match(/frame-(\d+)/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map((key) => frameModules[key]);

const STAGES = [
  { id: 0, label: 'STRUCTURE', frameIdx: 5, stageTag: 'RCC FOOTINGS & COLUMNS', desc: 'Ground excavation, foundation footings, and structural concrete columns.' },
  { id: 1, label: 'WALLS', frameIdx: 18, stageTag: 'MASONRY & ENCLOSURE', desc: 'High thermal mass masonry walls erection and door/window lintels.' },
  { id: 2, label: 'ROOF', frameIdx: 28, stageTag: 'SLAB CASTING & BEAMS', desc: 'Monolithic RCC roof slab casting with heavy reinforcement mesh.' },
  { id: 3, label: 'GLAZING', frameIdx: 36, stageTag: 'UPVC FACADE WINDOWS', desc: 'Exterior curtain wall glazing and high-performance UPVC window frames.' },
  { id: 4, label: 'FINISHING', frameIdx: 42, stageTag: 'WOOD LOUVERS & RENDER', desc: 'Teak architectural louvers, exterior plastering, and weather rendering.' },
  { id: 5, label: 'COMPLETION', frameIdx: 49, stageTag: 'COMPLETED MODERN VILLA', desc: 'Final turnkey architectural villa ready for handover.' },
];

export const VisualisationSection: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = STAGES[activeStageIdx];
  const activeFrameUrl = frameUrls[activeStage.frameIdx] || frameUrls[0];

  return (
    <section id="visualisation" className="py-24 md:py-32 bg-[#FAFBF7] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10271D]/5 border border-[#10271D]/10 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <Eye className="w-3.5 h-3.5" />
            <span>Stage Visualisation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            SEE YOUR PROJECT <br />
            <span className="text-[#2D6A4F]">BEFORE THE FIRST BRICK IS LAID.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl">
            Track every structural milestone with camera-locked architectural progression.
          </p>
        </div>

        {/* Stages Navigation Bar */}
        <div className="flex flex-wrap gap-2 mb-8">
          {STAGES.map((s, idx) => (
            <button
              key={s.label}
              onClick={() => setActiveStageIdx(idx)}
              className={`px-4 py-2.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeStageIdx === idx
                  ? 'bg-[#2E5A44] text-white shadow-md shadow-[#2E5A44]/20 scale-105'
                  : 'bg-white border border-[#10271D]/10 text-[#3F5A4C] hover:bg-[#F5F7F2]'
              }`}
            >
              <span>{`0${idx + 1}`}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Visual Frame Presentation Window */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-xl">
          
          {/* Frame Image Container */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#FAFBF7] border border-[#10271D]/10">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeStage.frameIdx}
                src={activeFrameUrl}
                alt={activeStage.stageTag}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Overlay Stage Tag */}
            <div className="absolute top-4 left-4 bg-white/95 border border-[#10271D]/10 px-3.5 py-1.5 rounded-xl backdrop-blur-md text-[11px] font-mono font-bold text-[#10271D]">
              STAGE 0{activeStageIdx + 1} / {activeStage.stageTag}
            </div>
          </div>

          {/* Stage Detail Description */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase tracking-widest">
                MILESTONE DESCRIPTION
              </span>
              <h3 className="text-2xl font-bold font-heading text-[#10271D] mt-2 mb-4">
                {activeStage.stageTag}
              </h3>
              <p className="text-sm text-[#3F5A4C] leading-relaxed mb-6">
                {activeStage.desc}
              </p>
              
              <div className="p-4 rounded-2xl bg-[#F5F7F2] border border-[#10271D]/08 text-xs space-y-2 font-mono">
                <div className="flex justify-between text-[#3F5A4C]">
                  <span>Frame Progress:</span>
                  <span className="font-bold text-[#10271D]">{Math.round(((activeStage.frameIdx + 1) / 50) * 100)}%</span>
                </div>
                <div className="flex justify-between text-[#3F5A4C]">
                  <span>Inspection Checklist:</span>
                  <span className="font-bold text-[#2D6A4F]">VERIFIED</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#10271D]/10">
              <Link
                to="/login"
                className="w-full py-3.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-semibold text-xs tracking-wide shadow-md flex items-center justify-center gap-2 group transition-all"
              >
                <span>Launch Full Visualizer</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default VisualisationSection;
