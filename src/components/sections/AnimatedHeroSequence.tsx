import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Layers, Hammer, ShieldCheck, Sparkles, Wand2, Compass } from 'lucide-react';

const HERO_TRANSFORM_STEPS = [
  {
    id: 1,
    name: '01. Dream Home Concept',
    badge: 'STAGE 1 / CONCEPTUAL DESIGN',
    title: 'YOUR VISION, AI SPECIFIED',
    desc: 'Input your plot dimensions, Vastu preferences, budget cap, and desired bedrooms. NexBuild AI generates architectural space models in seconds.',
    icon: Wand2,
    color: 'text-emerald-600 dark:text-[#8BB69E]',
    bgColor: 'bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 2,
    name: '02. Blueprint CAD AI',
    badge: 'STAGE 2 / VECTOR CAD BLUEPRINT',
    title: 'DETERMINISTIC 2D FLOOR-PLANS',
    desc: 'Extract room dimensions, window openings, column positions, staircases, and carpet area ratios automatically matching local municipal codes.',
    icon: Layers,
    color: 'text-cyan-600 dark:text-cyan-400',
    bgColor: 'bg-cyan-500/10 border-cyan-500/20',
  },
  {
    id: 3,
    name: '03. Foundation Footings',
    badge: 'STAGE 3 / SUB-STRUCTURE EXCAVATION',
    title: 'RCC FOOTING & DEAD LOAD MODEL',
    desc: 'Calculates M25 grade concrete volume, sub-grade soil compaction bearing strength, and foundation rebar cages compliant with IS 456.',
    icon: Hammer,
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-500/10 border-amber-500/20',
  },
  {
    id: 4,
    name: '04. Column & Wall Enclosure',
    badge: 'STAGE 4 / SUPER-STRUCTURE ERECTION',
    title: 'FLY-ASH MASONRY & COLUMN GRID',
    desc: 'Simulates vertical column load distribution, beam moment shear, and eco-friendly fly-ash block masonry wall infills.',
    icon: ShieldCheck,
    color: 'text-emerald-600 dark:text-[#8BB69E]',
    bgColor: 'bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 5,
    name: '05. Monolithic Roof Deck',
    badge: 'STAGE 5 / SLAB & ROOF CANTILEVER',
    title: 'MONOLITHIC ROOF SLAB CASTING',
    desc: 'Analyzes roof deck thermal insulation, rainwater harvesting channels, and solar panel array weight tolerances.',
    icon: Sparkles,
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    id: 6,
    name: '06. Finished Luxury House',
    badge: 'STAGE 6 / COMPLETE VILLA HANDOVER',
    title: 'FACADE GLAZING & INTERIORS',
    desc: 'Low-E double-glazed windows, Italian marble flooring, exterior render coat, and outdoor landscape integration.',
    icon: Compass,
    color: 'text-[#2D6A4F] dark:text-[#8BB69E]',
    bgColor: 'bg-[#2D6A4F]/10 border-[#2D6A4F]/20',
  },
  {
    id: 7,
    name: '07. AI Cost & Risk Dashboard',
    badge: 'STAGE 7 / EXECUTIVE COMMAND CENTRE',
    title: 'REAL-TIME FINANCIAL INTELLIGENCE',
    desc: 'Track ₹58.4L estimated build cost, 11-month Gantt timeline, 94/100 AI structural confidence score, and material BOQ items.',
    icon: Sparkles,
    color: 'text-cyan-600 dark:text-cyan-400',
    bgColor: 'bg-cyan-500/10 border-cyan-500/20',
  },
  {
    id: 8,
    name: '08. Interactive Digital Twin',
    badge: 'STAGE 8 / REAL-TIME 3D DIGITAL TWIN',
    title: 'EXPLORE & MODIFY IN 3D',
    desc: '360° rotation, zoom, floor visibility toggles, material swappers, and live instant recalculation of cost, timeline & carbon footprint.',
    icon: Layers,
    color: 'text-emerald-600 dark:text-[#8BB69E]',
    bgColor: 'bg-emerald-500/10 border-emerald-500/20',
  },
];

export const AnimatedHeroSequence: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_TRANSFORM_STEPS.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentStep = HERO_TRANSFORM_STEPS[activeIdx];
  const StepIcon = currentStep.icon;

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl border border-[#10271D]/15 dark:border-white/15 bg-white/95 dark:bg-[#10271D]/90 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl space-y-6">
      
      {/* Top Controls & Auto-play Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#10271D]/10 dark:border-white/10 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F] animate-ping" />
          <span className="font-bold text-[#10271D] dark:text-white uppercase tracking-wider">
            AUTOMATED ARCHITECTURAL SEQUENCE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1.5 rounded-full bg-[#10271D] dark:bg-white/10 hover:bg-[#234735] text-white font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause Auto-Transform' : 'Play Sequence'}</span>
          </button>
        </div>
      </div>

      {/* Main Animated Stage Content Card */}
      <div className="min-h-[160px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2.5">
              <div className={`p-2 rounded-xl border ${currentStep.bgColor}`}>
                <StepIcon className={`w-5 h-5 ${currentStep.color}`} />
              </div>
              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${currentStep.bgColor} ${currentStep.color}`}>
                {currentStep.badge}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-heading text-[#10271D] dark:text-white tracking-tight">
              {currentStep.title}
            </h3>

            <p className="text-sm sm:text-base text-[#3F5A4C] dark:text-white/80 leading-relaxed font-sans max-w-2xl">
              {currentStep.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Step Indicator Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-[#10271D]/10 dark:border-white/10 font-mono text-xs">
        {HERO_TRANSFORM_STEPS.map((stg, idx) => (
          <button
            key={stg.id}
            onClick={() => {
              setActiveIdx(idx);
              setIsPlaying(false);
            }}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
              activeIdx === idx
                ? 'bg-[#10271D] text-white border-[#10271D] dark:bg-white dark:text-[#10271D] shadow-md font-bold'
                : 'bg-[#FAFBF7] dark:bg-white/05 border-[#10271D]/10 dark:border-white/10 text-[#3F5A4C] dark:text-white/70 hover:bg-white'
            }`}
          >
            <div className="text-[9px] truncate uppercase font-bold opacity-80 mb-0.5">
              STAGE 0{stg.id}
            </div>
            <div className="text-[11px] truncate font-semibold">{stg.name.split('.')[1]}</div>
          </button>
        ))}
      </div>

    </div>
  );
};

export default AnimatedHeroSequence;
