import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CtaSection: React.FC = () => {
  return (
    <section id="cta" className="py-28 md:py-36 bg-[#10271D] text-white relative overflow-hidden">
      
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 md:px-12 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#2D6A4F]/30 border border-[#2D6A4F]/40 text-xs font-mono font-bold text-[#8BB69E] uppercase tracking-widest mb-6">
            PRE-CONSTRUCTION INTELLIGENCE
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight leading-[1.08] mb-6">
            YOUR HOME DESERVES <br />
            <span className="text-[#8BB69E]">A BETTER PLAN.</span>
          </h2>

          <p className="text-base sm:text-xl text-[#FAFBF7]/80 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
            Plan the cost. Understand the materials. Optimise the decisions. Build with confidence.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-sm tracking-wide shadow-xl transition-all flex items-center justify-center gap-2 group hover:scale-105"
            >
              <span>Start Planning Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm tracking-wide backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <span>Explore How It Works</span>
            </a>
          </div>

          {/* Features list */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-mono text-[#FAFBF7]/70">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#8BB69E]" />
              No Credit Card Required
            </span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#8BB69E]" />
              Instant Cost & BOQ Report
            </span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#8BB69E]" />
              96% Prediction Accuracy
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CtaSection;
