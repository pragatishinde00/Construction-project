import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Layers, Clock, Users, ShieldAlert } from 'lucide-react';

const PROBLEMS = [
  {
    icon: AlertTriangle,
    tag: '01 / COST RISKS',
    title: 'UNEXPECTED COSTS',
    description:
      'Construction budgets can change quickly when estimates are unclear or lack engineering precision.',
  },
  {
    icon: Layers,
    tag: '02 / QUANTITY BLINDNESS',
    title: 'MATERIAL UNCERTAINTY',
    description:
      'Homeowners often don’t know how much cement, steel, sand, bricks and finishing materials are actually required.',
  },
  {
    icon: Clock,
    tag: '03 / SCHEDULE OVERRUNS',
    title: 'TIMELINE UNCERTAINTY',
    description:
      'Without a realistic stage-by-stage plan, material lead-time delays can quickly become expensive.',
  },
  {
    icon: Users,
    tag: '04 / ESTIMATE OPAQUENESS',
    title: 'CONTRACTOR DEPENDENCY',
    description:
      'It is difficult to compare contractor estimates and understand whether there are better engineering alternatives.',
  },
];

export const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-24 md:py-32 bg-[#FAFBF7] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10271D]/5 border border-[#10271D]/10 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>The Construction Problem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            BUILDING A HOME SHOULDN'T <br />
            <span className="text-[#2D6A4F]">START WITH GUESSWORK.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl font-normal">
            Traditional home building forces homeowners to rely on static, rough estimates—leading to budget overruns, material waste, and prolonged timeline delays.
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PROBLEMS.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/10 shadow-sm hover:shadow-md hover:border-[#2D6A4F]/30 transition-all group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex items-center justify-center text-[#2D6A4F] group-hover:bg-[#2D6A4F] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#3F5A4C] tracking-widest">
                    {problem.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-[#10271D] tracking-tight mb-3 group-hover:text-[#2D6A4F] transition-colors">
                  {problem.title}
                </h3>
                <p className="text-sm sm:text-base text-[#3F5A4C] leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
