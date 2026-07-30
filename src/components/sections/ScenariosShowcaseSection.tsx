import React from 'react';
import { motion } from 'framer-motion';
import { GitCompare, ArrowRight, Check, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ScenariosShowcaseSection: React.FC = () => {
  return (
    <section id="scenarios" className="py-24 md:py-32 bg-[#F5F7F2] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <GitCompare className="w-3.5 h-3.5" />
            <span>Scenario Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            WHAT IF YOU <br />
            <span className="text-[#2D6A4F]">CHANGE THE PLAN?</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl">
            Test changes before you sign contracts. Compare design variations, material upgrades, and layout additions side-by-side.
          </p>
        </div>

        {/* Questions Pill Bar */}
        <div className="flex flex-wrap gap-3 mb-12">
          {["What if I increase the house area?", "What if I use premium flooring?", "What if I add another floor?", "What if I choose fly-ash bricks?"].map((q) => (
            <div key={q} className="px-4 py-2 rounded-full bg-white border border-[#10271D]/10 text-xs sm:text-sm font-semibold text-[#10271D] shadow-sm flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <span>"{q}"</span>
            </div>
          ))}
        </div>

        {/* Side-by-Side Scenario Comparison Card (Product Showcase) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-12 rounded-3xl bg-white border border-[#10271D]/15 shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Plan A: Current Plan */}
            <div className="md:col-span-5 p-6 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10">
              <div className="text-xs font-mono font-bold text-[#3F5A4C] uppercase tracking-wider mb-2">
                CURRENT PLAN (BASELINE)
              </div>
              <div className="text-3xl font-black font-mono text-[#10271D] mb-1">
                ₹58.4 Lakhs
              </div>
              <div className="text-xs font-semibold text-[#3F5A4C] mb-6">
                11 Months Estimated Build Time
              </div>
              <ul className="space-y-2.5 text-xs text-[#3F5A4C]">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>2,400 sq.ft Built-up Area (G+1)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Standard Vitrified Tile Flooring</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Standard Teak Wood Framing</span>
                </li>
              </ul>
            </div>

            {/* VS Divider & Delta Indicator */}
            <div className="md:col-span-2 text-center flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-[#10271D] text-white flex items-center justify-center font-mono font-bold text-xs shadow-md">
                VS
              </div>
              <div className="mt-4 p-3 rounded-2xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-center">
                <div className="text-[10px] font-mono uppercase text-[#3F5A4C] font-bold">NET DIFFERENCE</div>
                <div className="text-sm font-black font-mono text-[#2D6A4F]">+₹6.4 Lakhs</div>
                <div className="text-[10px] font-mono text-[#3F5A4C]">+1 Month</div>
              </div>
            </div>

            {/* Plan B: Modified Scenario */}
            <div className="md:col-span-5 p-6 rounded-2xl bg-[#10271D] text-white">
              <div className="text-xs font-mono font-bold text-[#FAFBF7]/70 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>NEW PROPOSED SCENARIO</span>
                <span className="px-2 py-0.5 rounded bg-[#2D6A4F] text-[10px]">SIMULATED</span>
              </div>
              <div className="text-3xl font-black font-mono text-white mb-1">
                ₹64.8 Lakhs
              </div>
              <div className="text-xs font-semibold text-[#FAFBF7]/70 mb-6">
                12 Months Estimated Build Time
              </div>
              <ul className="space-y-2.5 text-xs text-[#FAFBF7]/80">
                <li className="flex items-center gap-2">
                  <Plus className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>2,750 sq.ft Area (+350 sq.ft Floor Extension)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Plus className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Italian Marble Living Room Flooring</span>
                </li>
                <li className="flex items-center gap-2">
                  <Plus className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>Double-Glazed UPVC Thermal Windows</span>
                </li>
              </ul>
            </div>

          </div>

          {/* CTA Link */}
          <div className="mt-8 pt-8 border-t border-[#10271D]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#3F5A4C] font-medium">
              Run unlimited scenario comparisons inside the NexBuild Workspace.
            </p>
            <Link
              to="/login"
              className="px-6 py-3 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-semibold text-xs tracking-wide shadow-md flex items-center gap-2 group transition-all"
            >
              <span>Explore Scenario Planning</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ScenariosShowcaseSection;
