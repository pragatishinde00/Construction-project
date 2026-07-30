import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { Sparkles, Check, ArrowRight, TrendingDown, Info } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AppOptimizer: React.FC = () => {
  const { recommendations, toggleRecommendation, appliedSavings, estimatedCost, baseCost } = useProject();

  const handleToggle = (id: string) => {
    toggleRecommendation(id);
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  const potentialTotalSavings = recommendations.reduce((acc, r) => acc + r.savingsAmount, 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VALUE ENGINEERING ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            DON'T JUST BUILD. BUILD SMARTER.
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Apply AI-curated value engineering recommendations to optimize structural cost without compromising quality.
          </p>
        </div>

        <div className="bg-[#10271D] text-white px-5 py-3 rounded-2xl flex items-center gap-3 font-mono shrink-0 shadow-md">
          <TrendingDown className="w-5 h-5 text-[#8BB69E]" />
          <div>
            <div className="text-[10px] uppercase text-[#8BB69E]">ACTIVE APPLIED SAVINGS</div>
            <div className="text-xl font-black text-white">₹{appliedSavings.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Baseline vs Optimised Plan Comparison Card */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/15 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          
          <div className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 text-center font-mono">
            <div className="text-[10px] uppercase text-[#3F5A4C] font-bold">BASELINE ESTIMATE</div>
            <div className="text-2xl font-black text-[#10271D] mt-1">₹{(baseCost / 100000).toFixed(2)}L</div>
            <div className="text-[10px] text-[#3F5A4C] mt-1">Pre-Optimization</div>
          </div>

          <div className="p-5 rounded-2xl bg-[#10271D] text-white text-center font-mono shadow-md">
            <div className="text-[10px] uppercase text-[#8BB69E] font-bold">NET OPTIMISED PLAN</div>
            <div className="text-2xl font-black text-white mt-1">₹{(estimatedCost / 100000).toFixed(2)}L</div>
            <div className="text-[10px] text-[#8BB69E] mt-1 font-bold">Current Active Model</div>
          </div>

          <div className="p-5 rounded-2xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-center font-mono">
            <div className="text-[10px] uppercase text-[#2D6A4F] font-bold">MAX POTENTIAL SAVINGS</div>
            <div className="text-2xl font-black text-[#2D6A4F] mt-1">₹{(potentialTotalSavings / 100000).toFixed(2)}L</div>
            <div className="text-[10px] text-[#3F5A4C] mt-1 font-semibold">{recommendations.length} Recommendations Available</div>
          </div>

        </div>
      </div>

      {/* Grid of Recommendations with Trade-off Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recommendations.map((item, idx) => (
          <div
            key={item.id}
            className={`p-6 sm:p-8 rounded-3xl transition-all border flex flex-col justify-between ${
              item.applied
                ? 'bg-white border-[#2D6A4F] shadow-lg ring-2 ring-[#2D6A4F]/10'
                : 'bg-[#FAFBF7] border-[#10271D]/10 hover:border-[#2D6A4F]/40'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono font-bold text-[#2D6A4F] bg-[#2D6A4F]/10 px-3 py-1 rounded-full border border-[#2D6A4F]/20">
                  0{idx + 1} / {item.category.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono font-bold text-[#2D6A4F] bg-[#2D6A4F]/10 px-3 py-1 rounded-full border border-[#2D6A4F]/20">
                  {item.impact}
                </span>
              </div>

              <h3 className="text-xl font-bold font-heading text-[#10271D] mb-3">{item.title}</h3>
              <p className="text-xs text-[#3F5A4C] leading-relaxed mb-6 font-mono">{item.description}</p>

              {/* Trade-off Breakdown Box */}
              <div className="p-4 rounded-2xl bg-white border border-[#10271D]/08 text-xs font-mono space-y-2 mb-6">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#10271D] block">Structural Impact & Trade-Off:</span>
                    <span className="text-[#3F5A4C]">IS Code compliant. Zero structural compromise. High thermal insulation index.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#10271D]/10 flex items-center justify-between font-mono">
              <span className="text-xs text-[#3F5A4C] font-semibold">
                {item.applied ? 'STATUS: APPLIED' : 'STATUS: READY TO APPLY'}
              </span>

              <button
                onClick={() => handleToggle(item.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold font-mono flex items-center gap-2 transition-all ${
                  item.applied
                    ? 'bg-[#10271D] text-white shadow-md'
                    : 'bg-[#2D6A4F] hover:bg-[#234735] text-white shadow-md hover:scale-105'
                }`}
              >
                {item.applied ? (
                  <>
                    <Check className="w-4 h-4 text-[#8BB69E]" />
                    <span>Applied to BOQ</span>
                  </>
                ) : (
                  <>
                    <span>Apply Recommendation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AppOptimizer;
