import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Check, ArrowRight, TrendingDown } from 'lucide-react';

interface Suggestion {
  id: string;
  title: string;
  category: string;
  impact: string;
  savingsAmount: string;
  description: string;
  badge: string;
  applied: boolean;
}

const INITIAL_SUGGESTIONS: Suggestion[] = [
  {
    id: 's1',
    title: 'Switch to Fly Ash Bricks',
    category: 'Material Substitution',
    impact: 'Save ₹68,000',
    savingsAmount: '₹68,000',
    description: 'Fly ash bricks provide higher compressive strength, better thermal insulation, and lower mortar consumption compared to traditional red clay bricks.',
    badge: 'High Impact',
    applied: true,
  },
  {
    id: 's2',
    title: 'Reduce Hallway Circulation Width by 0.3m',
    category: 'Spatial Optimization',
    impact: 'Save ₹1,15,000',
    savingsAmount: '₹1,15,000',
    description: 'Trimming non-functional hallway circulation area reclaims 14 sq.ft of usable living room space while reducing slab steel and concrete costs.',
    badge: 'Recommended',
    applied: false,
  },
  {
    id: 's3',
    title: 'Optimized Floating Staircase Design',
    category: 'Structural Efficiency',
    impact: 'Reduce Steel Usage (1.8 Tons)',
    savingsAmount: '₹1,29,600',
    description: 'Replacing heavy monolithic cast stairs with cantilevered floating tread design cuts RCC rebar reinforcement and enhances modern aesthetic.',
    badge: 'Structural AI',
    applied: true,
  },
  {
    id: 's4',
    title: 'Low-E Double Glazing Alignment',
    category: 'Energy & Envelope',
    impact: '22% HVAC Power Cut',
    savingsAmount: '₹42,000/yr',
    description: 'Optimizing window orientation relative to the afternoon sun trajectory cuts thermal heat transfer by 34%.',
    badge: 'Green Building',
    applied: false,
  },
];

export const AiSuggestionsSection: React.FC = () => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>(INITIAL_SUGGESTIONS);

  const toggleApply = (id: string) => {
    setSuggestions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, applied: !item.applied } : item))
    );
  };

  const totalAppliedSavings = suggestions
    .filter((s) => s.applied)
    .reduce((acc, curr) => {
      const num = parseInt(curr.savingsAmount.replace(/[^0-9]/g, '')) || 0;
      return acc + num;
    }, 0);

  return (
    <section className="relative w-full py-24 bg-[#F4F6F1] border-b border-[#18221B]/10 overflow-hidden">
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-[#2E5A44]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
              <Lightbulb className="w-3.5 h-3.5" />
              SECTION 07 — REAL-TIME AI VALUE ENGINEERING
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
              Instant AI Value Engineering. <br />
              <span className="gradient-text-forest">Zero Design Compromise.</span>
            </h2>
          </div>

          <div className="bg-white border border-[#2E5A44]/30 p-4 rounded-2xl backdrop-blur-xl flex items-center gap-4 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-[#2E5A44]/10 border border-[#2E5A44]/20 flex items-center justify-center text-[#2E5A44]">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase text-[#5C6B61]">Active Applied Savings</div>
              <div className="text-2xl font-extrabold font-mono text-[#2E5A44]">
                ₹{totalAppliedSavings.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {suggestions.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -3 }}
              className={`p-6 md:p-8 rounded-3xl transition-all border relative overflow-hidden flex flex-col justify-between ${
                item.applied
                  ? 'bg-white border-[#2E5A44] shadow-lg shadow-[#2E5A44]/10'
                  : 'glass-panel border-[#18221B]/10 hover:border-[#18221B]/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#2E5A44] bg-[#2E5A44]/10 px-2.5 py-1 rounded-full border border-[#2E5A44]/20">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#2E5A44] bg-[#2E5A44]/10 px-3 py-1 rounded-full border border-[#2E5A44]/20">
                    {item.impact}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-[#18221B] mb-2">{item.title}</h3>
                <p className="text-sm text-[#5C6B61] leading-relaxed mb-6">{item.description}</p>
              </div>

              <div className="pt-4 border-t border-[#18221B]/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#5C6B61]">
                  {item.applied ? 'Status: Optimization Applied' : 'Status: Ready to Apply'}
                </span>

                <button
                  onClick={() => toggleApply(item.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold font-mono flex items-center gap-2 transition-all ${
                    item.applied
                      ? 'bg-[#2E5A44] text-white shadow-md shadow-[#2E5A44]/20'
                      : 'bg-[#2E5A44]/10 border border-[#2E5A44]/30 text-[#2E5A44] hover:bg-[#2E5A44]/20'
                  }`}
                >
                  {item.applied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Applied
                    </>
                  ) : (
                    <>
                      <span>Apply Optimization</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
