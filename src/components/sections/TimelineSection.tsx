import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';

const PHASES = [
  {
    step: '01',
    name: 'Planning & AI Scan',
    duration: 'Month 1',
    status: 'Completed',
    desc: 'BIM/CAD file ingestion, RCC structural load calculation, budget lock, and municipal approval docs.',
    milestone: '100% BOQ Locked',
  },
  {
    step: '02',
    name: 'Foundation & Footing',
    duration: 'Months 2–3',
    status: 'In Progress',
    desc: 'Excavation, soil compaction testing, RCC footing concrete pour, and underground plumbing utility runs.',
    milestone: 'Sub-structure Verified',
  },
  {
    step: '03',
    name: 'RCC Frame Erection',
    duration: 'Months 4–6',
    status: 'Scheduled',
    desc: 'Column rebar tying, ground floor slab casting, tie-beam placement, and cantilevered upper deck.',
    milestone: 'Superstructure Complete',
  },
  {
    step: '04',
    name: 'Masonry & Roof Deck',
    duration: 'Months 7–8',
    status: 'Scheduled',
    desc: 'Fly ash brick wall infill, flat roof slab waterproofing, and floor-to-ceiling Low-E glass framing.',
    milestone: 'Weather-Tight Shell',
  },
  {
    step: '05',
    name: 'MEP & Interior Fitout',
    duration: 'Months 9–10',
    status: 'Scheduled',
    desc: 'Electrical conduit wiring, HVAC ducting, bathroom tiling, wood louver paneling, and custom joinery.',
    milestone: 'Interior Finishes',
  },
  {
    step: '06',
    name: 'Final Handover',
    duration: 'Month 11',
    status: 'Scheduled',
    desc: 'Quality compliance audit, air leakage test, AI snag list generation, and keys handed to owner.',
    milestone: 'Ready to Move In',
  },
];

export const TimelineSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section id="timeline" className="relative w-full py-24 bg-[#FAFBF7] border-b border-[#18221B]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
            <Calendar className="w-3.5 h-3.5" />
            SECTION 06 — CONSTRUCTION TIMELINE
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
            11-Month Optimized <br />
            <span className="gradient-text-forest">Execution Roadmap.</span>
          </h2>
          <p className="text-[#5C6B61] mt-4 text-lg">
            NexBuild eliminates contractor bottlenecks with AI-optimized critical path scheduling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PHASES.map((phase, idx) => {
            const isSelected = activeStep === idx;
            return (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-3xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-white border-[#2E5A44] shadow-xl shadow-[#2E5A44]/10 scale-[1.02]'
                    : 'glass-panel border-[#18221B]/10 hover:border-[#18221B]/30'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#2E5A44] bg-[#2E5A44]/10 px-2.5 py-1 rounded-full border border-[#2E5A44]/20">
                    STAGE {phase.step}
                  </span>
                  <span className="text-xs font-mono text-[#5C6B61] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#2E5A44]" />
                    {phase.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-[#18221B] mb-2">{phase.name}</h3>
                <p className="text-xs text-[#5C6B61] leading-relaxed mb-4">{phase.desc}</p>

                <div className="pt-3 border-t border-[#18221B]/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#5C6B61]">Milestone:</span>
                  <span className="text-[#2E5A44] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A44]" />
                    {phase.milestone}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
