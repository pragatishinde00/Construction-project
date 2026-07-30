import React from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingDown, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OPTIMISATION_EXAMPLES = [
  {
    title: 'Fly-Ash Bricks vs Solid Concrete Blocks',
    category: 'MASONRY OPTIMISATION',
    saving: '₹68,000',
    unit: 'Total Material Cost Saving',
    desc: 'Reduces wall weight by 18%, reducing dead load on footings while maintaining thermal efficiency.',
    status: 'RECOMMENDED',
  },
  {
    title: 'Vitrified Tiles vs Natural Italian Marble',
    category: 'FLOORING SELECTION',
    saving: '₹42,000',
    unit: 'Per 1,000 sq.ft Living Area',
    desc: 'High-durability 800x1600mm double-charged vitrified tile alternative with 1/3 maintenance cost.',
    status: 'RECOMMENDED',
  },
  {
    title: 'Staircase & Beam Rebar Re-spacing',
    category: 'STRUCTURAL STEEL',
    saving: '1.2 Tons TMT Steel',
    unit: 'Material Reduction (~₹92,000)',
    desc: 'Optimises steel rebar layout based on exact moment forces computed by IS 456 FEA structural code.',
    status: 'CODE VERIFIED',
  },
];

export const OptimisationSection: React.FC = () => {
  return (
    <section id="optimisation" className="py-24 md:py-32 bg-[#F5F7F2] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Value Engineering Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            DON'T JUST ESTIMATE. <br />
            <span className="text-[#2D6A4F]">OPTIMISE.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl">
            NexBuild doesn’t simply output a single fixed estimate. It actively identifies opportunities to trim unnecessary expenses without blindly compromising structural integrity.
          </p>
        </div>

        {/* Optimisation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OPTIMISATION_EXAMPLES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white border border-[#10271D]/15 shadow-md flex flex-col justify-between hover:shadow-xl hover:border-[#2D6A4F]/40 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] text-[10px] font-mono font-bold border border-[#2D6A4F]/20">
                    {item.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-heading text-[#10271D] mb-4 group-hover:text-[#2D6A4F] transition-colors">
                  {item.title}
                </h3>

                {/* Savings Callout Box */}
                <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 mb-5">
                  <div className="text-[10px] font-mono uppercase text-[#3F5A4C] font-semibold flex items-center gap-1.5">
                    <TrendingDown className="w-3.5 h-3.5 text-[#2D6A4F]" />
                    Potential Saving / Impact
                  </div>
                  <div className="text-2xl font-black font-mono text-[#2D6A4F] mt-1">
                    {item.saving}
                  </div>
                  <div className="text-[11px] text-[#3F5A4C] font-mono mt-0.5">
                    {item.unit}
                  </div>
                </div>

                <p className="text-xs text-[#3F5A4C] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#10271D]/10 flex items-center gap-2 text-xs font-semibold text-[#10271D]">
                <ShieldCheck className="w-4 h-4 text-[#2D6A4F]" />
                <span>Zero compromise on code compliance</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#10271D] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <div className="text-xs font-mono font-bold text-[#FAFBF7]/70 uppercase tracking-widest">
              SMART RECOMMENDATION ENGINE
            </div>
            <h4 className="text-xl sm:text-2xl font-bold font-heading mt-1">
              Want to see savings tailored to your specific villa layout?
            </h4>
          </div>
          <Link
            to="/login"
            className="px-6 py-3.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-semibold text-xs tracking-wide shadow-md flex items-center gap-2 flex-shrink-0 transition-all hover:scale-105"
          >
            <span>Run AI Optimizer</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default OptimisationSection;
