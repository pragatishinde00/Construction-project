import React from 'react';
import { motion } from 'framer-motion';
import { Home, Compass, HardHat, Building2, Users } from 'lucide-react';

const AUDIENCES = [
  {
    icon: Home,
    role: 'FOR HOMEOWNERS',
    title: 'Plan Your Dream Home',
    desc: 'Plan your dream home with complete financial confidence and zero budget surprises during execution.',
  },
  {
    icon: Compass,
    role: 'FOR ARCHITECTS',
    title: 'Present Financial Implications',
    desc: 'Present exact cost and material implications clearly to clients upfront alongside design revisions.',
  },
  {
    icon: HardHat,
    role: 'FOR CONTRACTORS',
    title: 'Structure Accurate Estimates',
    desc: 'Create highly structured, transparent, and defensible material estimates in minutes.',
  },
  {
    icon: Building2,
    role: 'FOR DEVELOPERS',
    title: 'Evaluate Capital Scenarios',
    desc: 'Compare multiple structural scenarios and evaluate project ROI before committing capital.',
  },
];

export const AudienceSection: React.FC = () => {
  return (
    <section id="audience" className="py-24 md:py-32 bg-[#FAFBF7] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10271D]/5 border border-[#10271D]/10 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <Users className="w-3.5 h-3.5" />
            <span>Built for the Industry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            DESIGNED FOR EVERYONE <br />
            <span className="text-[#2D6A4F]">IN CONSTRUCTION.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl">
            Whether you are building your first home or managing multi-unit developments, NexBuild delivers absolute clarity.
          </p>
        </div>

        {/* Audience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {AUDIENCES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-8 rounded-3xl bg-white border border-[#10271D]/10 shadow-sm hover:shadow-md hover:border-[#2D6A4F]/30 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex items-center justify-center text-[#2D6A4F] mb-6 group-hover:bg-[#2D6A4F] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider">
                    {item.role}
                  </span>
                  <h3 className="text-lg font-bold font-heading text-[#10271D] mt-1 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#3F5A4C] leading-relaxed">
                    {item.desc}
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

export default AudienceSection;
