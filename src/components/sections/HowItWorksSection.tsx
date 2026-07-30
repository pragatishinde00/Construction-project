import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    step: '01',
    title: 'TELL US ABOUT YOUR PROJECT',
    subtitle: 'Define initial parameters',
    items: ['Location & Region', 'Plot & Built-up Area', 'Number of Floors & Rooms', 'Target Budget & Finish Level'],
  },
  {
    step: '02',
    title: 'AI UNDERSTANDS YOUR PLAN',
    subtitle: 'Deep structural analysis',
    items: ['House Size & Column Span', 'Layout Complexity', 'Regional Labour & Material Rates', 'Quality Specifications'],
  },
  {
    step: '03',
    title: 'GET YOUR CONSTRUCTION PLAN',
    subtitle: 'Instant predictive output',
    items: ['Total Estimated Cost', 'Exact Material Quantities', 'Stage-by-Stage Timeline', 'Category Budget Allocation'],
  },
  {
    step: '04',
    title: 'OPTIMISE BEFORE YOU BUILD',
    subtitle: 'Value engineering engine',
    items: ['Alternative Materials', 'Cost-Saving Suggestions', 'Floor & Elevation Tweaks', 'What-if Scenario Comparisons'],
  },
  {
    step: '05',
    title: 'BUILD WITH CONFIDENCE',
    subtitle: 'Execution clarity',
    items: ['Clear Contractor Briefs', 'Zero Material Shortage', 'On-Track Timeline Control', 'Complete Peace of Mind'],
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#FAFBF7] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10271D]/5 border border-[#10271D]/10 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>5-Step Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            HOW NEXBUILD <br />
            <span className="text-[#2D6A4F]">WORKS FOR YOU.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl">
            From initial project parameters to a verified structural & financial blueprint in minutes.
          </p>
        </div>

        {/* Steps Grid / Vertical Editorial Timeline */}
        <div className="space-y-8">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/10 shadow-sm hover:border-[#2D6A4F]/30 transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Step Number & Header */}
              <div className="lg:col-span-5 flex items-baseline gap-6">
                <span className="text-5xl sm:text-6xl font-black font-mono text-[#2D6A4F]/30 leading-none">
                  {step.step}
                </span>
                <div>
                  <div className="text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-1">
                    {step.subtitle}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#10271D]">
                    {step.title}
                  </h3>
                </div>
              </div>

              {/* Items checklist */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4 border-t lg:border-t-0 lg:border-l border-[#10271D]/10 pt-6 lg:pt-0 lg:pl-8">
                {step.items.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#3F5A4C] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] flex-shrink-0"></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-semibold text-xs tracking-wide shadow-md shadow-[#2E5A44]/20 transition-all hover:scale-105"
          >
            <span>Start Your Construction Plan</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;
