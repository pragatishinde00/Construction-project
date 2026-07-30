import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calculator, Clock, Zap, Check } from 'lucide-react';

const PILLARS = [
  { title: 'AI Construction Estimation', desc: 'Predict accurate total build costs based on structural CAD geometry and regional rates.' },
  { title: 'Material Intelligence', desc: 'Calculate exact quantities for cement, steel, sand, aggregate, bricks, and tiles.' },
  { title: 'Budget Allocation', desc: 'Break down spend into clear categories across RCC frame, masonry, finishes, and MEP.' },
  { title: 'Timeline Prediction', desc: 'Simulate stage-by-stage construction milestones from excavation to final louvers.' },
  { title: 'Cost Optimisation', desc: 'Identify high-yield value engineering alternatives without compromising quality.' },
];

export const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="py-24 md:py-32 bg-[#F5F7F2] border-t border-[#10271D]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text & Pillars */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The NexBuild Solution</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12] mb-6">
              ONE INTELLIGENT PLAN <br />
              <span className="text-[#2D6A4F]">BEFORE YOU BUILD.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#3F5A4C] leading-relaxed mb-8">
              NexBuild bridges the gap between architectural blue-prints and financial execution. We bring structural math, real-time material pricing, and AI optimization into one intuitive workspace.
            </p>

            <div className="space-y-4">
              {PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/80 border border-[#10271D]/08 shadow-sm"
                >
                  <div className="w-6 h-6 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-heading text-[#10271D]">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-[#3F5A4C] mt-0.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: High-End Product Presentation Mockup (NOT an interactive app dashboard) */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#10271D]/15 shadow-xl relative z-10"
            >
              {/* Product Card Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#10271D]/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2D6A4F] text-white flex items-center justify-center font-bold">
                    NB
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-[#3F5A4C] uppercase tracking-wider">
                      PROJECT INTELLIGENCE SPEC
                    </div>
                    <div className="text-base font-bold font-heading text-[#10271D]">
                      2,400 sq.ft Residential Villa
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] font-mono text-xs font-bold border border-[#2D6A4F]/20">
                  AI VERIFIED
                </span>
              </div>

              {/* Grid Metrics Preview */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/08">
                  <div className="text-[10px] font-mono uppercase text-[#3F5A4C] font-semibold mb-1 flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5 text-[#2D6A4F]" />
                    Estimated Build Cost
                  </div>
                  <div className="text-2xl font-black font-mono text-[#10271D]">
                    ₹58.4 Lakhs
                  </div>
                  <div className="text-[11px] text-[#2D6A4F] font-semibold mt-1">
                    96% Confidence Level
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/08">
                  <div className="text-[10px] font-mono uppercase text-[#3F5A4C] font-semibold mb-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#2D6A4F]" />
                    Project Timeline
                  </div>
                  <div className="text-2xl font-black font-mono text-[#10271D]">
                    11 Months
                  </div>
                  <div className="text-[11px] text-[#3F5A4C] font-medium mt-1">
                    7 Erection Stages
                  </div>
                </div>
              </div>

              {/* Material Quick Specs */}
              <div className="space-y-3 p-4 rounded-2xl bg-[#10271D] text-white">
                <div className="flex items-center justify-between text-xs font-mono text-[#FAFBF7]/80 pb-2 border-b border-white/10">
                  <span>BILL OF MATERIALS</span>
                  <span>QUANTITY</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2D6A4F]"></span>
                    Cement (OPC/PPC)
                  </span>
                  <span className="font-mono text-[#FAFBF7]">1,420 Bags</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#437A5D]"></span>
                    Structural TMT Steel
                  </span>
                  <span className="font-mono text-[#FAFBF7]">14.8 MT</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8BB69E]"></span>
                    Fly-Ash Masonry Bricks
                  </span>
                  <span className="font-mono text-[#FAFBF7]">22,500 Units</span>
                </div>
              </div>

              {/* Floating Badge Accent */}
              <div className="mt-5 p-3 rounded-xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 flex items-center gap-2.5 text-xs text-[#10271D] font-semibold">
                <Zap className="w-4 h-4 text-[#2D6A4F] flex-shrink-0" />
                <span>Smart Optimization: Potential savings of ₹1.1 Lakh identified</span>
              </div>
            </motion.div>

            {/* Decorative architectural background element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full rounded-3xl border-2 border-dashed border-[#2D6A4F]/20 -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
