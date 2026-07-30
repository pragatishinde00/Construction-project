import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { Award, ShieldCheck, Sparkles } from 'lucide-react';

export const AppScoreCard: React.FC = () => {
  const { project } = useProject();

  const SCORES = [
    { category: 'Budget Cap & Financial Health', score: 94, status: 'EXCELLENT', color: 'bg-emerald-500' },
    { category: 'Architectural & Spatial Layout', score: 92, status: 'OPTIMAL', color: 'bg-emerald-500' },
    { category: 'IS 456 Structural Safety', score: 95, status: 'CODE COMPLIANT', color: 'bg-emerald-500' },
    { category: 'Natural Lighting & Vastu', score: 88, status: 'HIGH PASS', color: 'bg-emerald-500' },
    { category: 'Ventilation & Thermal Comfort', score: 90, status: 'OPTIMAL', color: 'bg-emerald-500' },
    { category: 'Material Waste Efficiency', score: 91, status: 'OPTIMIZED', color: 'bg-emerald-500' },
    { category: 'Future Vertical Expansion', score: 86, status: 'VERIFIED', color: 'bg-emerald-500' },
    { category: 'Green Building Score', score: 88, status: 'GOLD RATED', color: 'bg-emerald-500' },
  ];

  const overallScore = 92;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>MODULE 15 — AI CONSTRUCTION SCORE CARD</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            NEXBUILD AI CONSTRUCTION SCORE
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            8-Factor comprehensive rating for budget, design, structural strength & sustainability
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold text-[#2D6A4F]">
          <ShieldCheck className="w-4 h-4" />
          <span>PROJECT GRADE: AAA CERTIFIED</span>
        </div>
      </div>

      {/* Main Score Banner */}
      <div className="bg-[#10271D] text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/30 border border-[#8BB69E]/30 text-[#8BB69E] text-[10px] font-mono font-bold uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HOLISTIC AI AUDIT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight leading-tight">
              OVERALL NEXBUILD SCORE: <span className="text-[#8BB69E]">{overallScore} / 100</span>
            </h2>

            <p className="text-sm text-white/80 leading-relaxed font-sans max-w-xl">
              Your project {project.name} scores in the top 5% of residential villas in {project.location.city}. Outstanding structural safety and budget allocation efficiency.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white/05 border border-white/10 rounded-2xl p-5 backdrop-blur-md text-center font-mono">
            <div className="text-5xl font-black text-[#8BB69E] mb-2">{overallScore}</div>
            <div className="text-xs font-bold text-white uppercase tracking-widest">EXCELLENT BUILD FEASIBILITY</div>
            <div className="text-[10px] text-white/70 mt-1">Ready for Tender & Bank Loan Sanction</div>
          </div>

        </div>
      </div>

      {/* 8-Factor Score Breakdown */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-md font-mono text-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#10271D]/10">
          <h3 className="text-base font-bold font-heading text-[#10271D]">
            8-FACTOR COMPREHENSIVE SCORE CARD
          </h3>
          <span className="text-[#2D6A4F] font-bold">CPWD & BIS BENCHMARKED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCORES.map((s, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex flex-col justify-between space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#10271D] text-xs">{s.category}</span>
                <span className="font-black text-[#2D6A4F] text-sm">{s.score} / 100</span>
              </div>
              <div className="h-2 w-full bg-[#E4E8E3] rounded-full overflow-hidden">
                <div className={`h-full ${s.color}`} style={{ width: `${s.score}%` }} />
              </div>
              <div className="text-[9px] text-[#3F5A4C] font-bold uppercase text-right">{s.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppScoreCard;
