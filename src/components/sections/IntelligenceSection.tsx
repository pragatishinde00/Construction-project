import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, DollarSign, Layers, Calendar, PieChart, Sparkles } from 'lucide-react';

const CAPABILITIES = [
  {
    icon: DollarSign,
    title: 'AI COST ESTIMATION',
    desc: 'Know your projected construction cost before ground breaking begins. Evaluates structural loads, foundation depth, and local labor indices.',
    tag: 'FINANCIAL ACCURACY',
  },
  {
    icon: Layers,
    title: 'MATERIAL INTELLIGENCE',
    desc: 'Estimate exact bill of quantities for cement, TMT steel, sand, aggregate, bricks, tiles, and exterior finishes down to unit counts.',
    tag: 'ZERO WASTE',
  },
  {
    icon: Calendar,
    title: 'TIMELINE PLANNING',
    desc: 'Understand how long each construction stage takes—from excavation & footings to RCC slab casting, brickwork, and glazing.',
    tag: 'STAGE MILESTONES',
  },
  {
    icon: PieChart,
    title: 'BUDGET INTELLIGENCE',
    desc: 'See exactly where your money goes across structural shell (52%), labor & machinery (23%), finishing (12%), and MEP (8%).',
    tag: 'COMPLETE TRANSPARENCY',
  },
  {
    icon: Sparkles,
    title: 'AI OPTIMISATION',
    desc: 'Find opportunities to reduce cost without blindly compromising structural integrity, spatial aesthetic, or building codes.',
    tag: 'VALUE ENGINEERING',
  },
];

export const IntelligenceSection: React.FC = () => {
  return (
    <section id="intelligence" className="py-24 md:py-32 bg-[#F5F7F2] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>AI Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            FROM A DREAM HOME <br />
            <span className="text-[#2D6A4F]">TO A DATA-DRIVEN PLAN.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl">
            Explore how NexBuild transforms architectural concepts into detailed, structural, and financial intelligence.
          </p>
        </div>

        {/* Capabilities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CAPABILITIES.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-8 rounded-3xl bg-white border border-[#10271D]/10 shadow-sm hover:shadow-lg hover:border-[#2D6A4F]/30 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex items-center justify-center text-[#2D6A4F] group-hover:bg-[#2D6A4F] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#10271D]/5 text-[#3F5A4C] tracking-wider uppercase border border-[#10271D]/10">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold font-heading text-[#10271D] tracking-tight mb-3 group-hover:text-[#2D6A4F] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3F5A4C] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default IntelligenceSection;
