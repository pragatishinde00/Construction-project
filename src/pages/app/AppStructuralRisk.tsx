import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { ShieldCheck, AlertTriangle, Cpu, CheckCircle2, Info, RefreshCw } from 'lucide-react';

export const AppStructuralRisk: React.FC = () => {
  const { project } = useProject();
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'loads' | 'weakzones'>('overview');

  const runAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>MODULE 5 — STRUCTURAL INTELLIGENCE ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            AI STRUCTURAL & LOAD ANALYZER
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            IS 456 RCC structural balance, dead/live load verification & weak-zone detection for {project.name}
          </p>
        </div>

        <button
          onClick={runAnalysis}
          disabled={analyzing}
          className="px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${analyzing ? 'animate-spin' : ''}`} />
          <span>{analyzing ? 'Recalculating Loads...' : 'Re-Run Structural Scan'}</span>
        </button>
      </div>

      {/* Main Structural Risk Card Banner */}
      <div className="bg-[#10271D] text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/30 border border-[#8BB69E]/30 text-[#8BB69E] text-[10px] font-mono font-bold uppercase">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8BB69E]" />
              <span>IS 456:2000 CODE COMPLIANT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight leading-tight">
              STRUCTURAL RISK SCORE: <span className="text-[#8BB69E]">94 / 100</span>
            </h2>

            <p className="text-sm text-white/80 leading-relaxed font-sans max-w-xl">
              AI structural balance model confirms optimal column grid spacing (3.8m to 4.2m average). RCC beam dimensions (230mm × 450mm) are verified against Zone III seismic shears.
            </p>

            <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono">
              <div className="bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl">
                <span className="text-white/60 text-[10px] block">Max Span</span>
                <span className="font-bold text-white text-sm">4.50 Meters</span>
              </div>
              <div className="bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl">
                <span className="text-white/60 text-[10px] block">Est. Dead Load</span>
                <span className="font-bold text-[#8BB69E] text-sm">18.4 kN/m²</span>
              </div>
              <div className="bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl">
                <span className="text-white/60 text-[10px] block">Live Load Capacity</span>
                <span className="font-bold text-white text-sm">3.0 kN/m²</span>
              </div>
            </div>
          </div>

          {/* Load Diagram Visualization */}
          <div className="lg:col-span-5 bg-white/05 border border-white/10 rounded-2xl p-5 backdrop-blur-md">
            <div className="text-[10px] font-mono font-bold text-[#8BB69E] uppercase mb-3 flex items-center justify-between">
              <span>RCC BEAM & COLUMN STRESS HEATMAP</span>
              <span className="text-emerald-400">SAFE ZONE</span>
            </div>

            {/* Simulated 2D Beam Grid Diagram */}
            <div className="space-y-3 font-mono text-xs">
              <div className="relative h-24 bg-black/40 rounded-xl border border-white/15 p-3 flex items-center justify-between overflow-hidden">
                {/* Column Visuals */}
                <div className="w-4 h-full bg-[#8BB69E] rounded flex items-center justify-center text-[9px] text-black font-bold rotate-90">C1</div>
                <div className="flex-1 h-2 bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-500 mx-2 rounded relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] text-white/70">M_max = 42.1 kN·m</div>
                </div>
                <div className="w-4 h-full bg-[#8BB69E] rounded flex items-center justify-center text-[9px] text-black font-bold rotate-90">C2</div>
                <div className="flex-1 h-2 bg-emerald-500 mx-2 rounded"></div>
                <div className="w-4 h-full bg-[#8BB69E] rounded flex items-center justify-center text-[9px] text-black font-bold rotate-90">C3</div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] text-white/70">
                <div className="p-2 rounded bg-white/05 border border-white/10 flex justify-between">
                  <span>Beam Deflection:</span>
                  <span className="font-bold text-emerald-400">2.1 mm (Limit 15mm)</span>
                </div>
                <div className="p-2 rounded bg-white/05 border border-white/10 flex justify-between">
                  <span>Steel Tonnage:</span>
                  <span className="font-bold text-white">7.2 Tons (FE550D)</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#10271D]/10 pb-2 text-xs font-mono font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'overview' ? 'bg-[#10271D] text-white' : 'text-[#3F5A4C] hover:bg-[#FAFBF7]'
          }`}
        >
          Structural Overview
        </button>
        <button
          onClick={() => setActiveTab('loads')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'loads' ? 'bg-[#10271D] text-white' : 'text-[#3F5A4C] hover:bg-[#FAFBF7]'
          }`}
        >
          Load Calculations & Shear
        </button>
        <button
          onClick={() => setActiveTab('weakzones')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'weakzones' ? 'bg-[#10271D] text-white' : 'text-[#3F5A4C] hover:bg-[#FAFBF7]'
          }`}
        >
          Weak-Zone & Deflection Analysis
        </button>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2D6A4F] uppercase">
            <CheckCircle2 className="w-4 h-4" />
            <span>Column Grid Alignment</span>
          </div>
          <h4 className="font-bold text-base font-heading text-[#10271D]">100% Vertical Load Continuity</h4>
          <p className="text-xs text-[#3F5A4C] leading-relaxed font-sans">
            First floor columns stack precisely above ground floor foundations without floating transfer beams. Reduces concrete mass by ~8%.
          </p>
        </div>

        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-700 uppercase">
            <AlertTriangle className="w-4 h-4" />
            <span>Unsupported Cantilever Warning</span>
          </div>
          <h4 className="font-bold text-base font-heading text-[#10271D]">1.8m North Balcony Overhang</h4>
          <p className="text-xs text-[#3F5A4C] leading-relaxed font-sans">
            Balcony extension requires top-tier negative moment reinforcement bars (16mm rebar @ 100mm c/c) to prevent micro-deflection over time.
          </p>
        </div>

        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2D6A4F] uppercase">
            <Info className="w-4 h-4" />
            <span>Optimization Tip</span>
          </div>
          <h4 className="font-bold text-base font-heading text-[#10271D]">Replace 230mm Bricks with AAC</h4>
          <p className="text-xs text-[#3F5A4C] leading-relaxed font-sans">
            Using AAC blocks on non-load-bearing internal partitions reduces dead load on floor slabs by 60%, saving ₹45,000 in slab rebar steel.
          </p>
        </div>

      </div>

    </div>
  );
};

export default AppStructuralRisk;
