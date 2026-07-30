import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { Leaf, Sun, Droplets, Wind, Sparkles } from 'lucide-react';

export const AppSustainability: React.FC = () => {
  const { project } = useProject();

  const carbonEmissionsTons = Math.round(project.plotSize * 0.018 * project.floors * 10) / 10;
  const greenScore = 88;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Leaf className="w-3.5 h-3.5" />
            <span>MODULE 14 — SUSTAINABILITY & CARBON INTELLIGENCE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            SUSTAINABILITY INTELLIGENCE
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Carbon footprint calculation, energy efficiency modeling & rainwater harvesting metrics for {project.name}
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold text-[#2D6A4F]">
          <Leaf className="w-4 h-4" />
          <span>GRIHA / IGBC GOLD TIER READY</span>
        </div>
      </div>

      {/* Main Green Score Banner */}
      <div className="bg-[#10271D] text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/30 border border-[#8BB69E]/30 text-[#8BB69E] text-[10px] font-mono font-bold uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ECO-FRIENDLY SPECIFICATION</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight leading-tight">
              GREEN BUILDING SCORE: <span className="text-[#8BB69E]">{greenScore} / 100</span>
            </h2>

            <p className="text-sm text-white/80 leading-relaxed font-sans max-w-xl">
              Embodied carbon analysis predicts {carbonEmissionsTons} Tons CO₂e across structural materials. Swapping OPC cement for PPC reduces emissions by 14.2 Tons.
            </p>

            <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono">
              <div className="bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl">
                <span className="text-white/60 text-[10px] block">Embodied Carbon</span>
                <span className="font-bold text-[#8BB69E] text-sm">{carbonEmissionsTons} Tons CO₂e</span>
              </div>
              <div className="bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl">
                <span className="text-white/60 text-[10px] block">Solar Potential</span>
                <span className="font-bold text-white text-sm">6.2 kW Rooftop</span>
              </div>
              <div className="bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl">
                <span className="text-white/60 text-[10px] block">Rainwater Yield</span>
                <span className="font-bold text-white text-sm">48,000 L / Year</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/05 border border-white/10 rounded-2xl p-5 backdrop-blur-md space-y-3 font-mono text-xs">
            <div className="text-[10px] font-bold text-[#8BB69E] uppercase">ENVIRONMENTAL EFFICIENCY BREAKDOWN</div>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span>Thermal Insulation Envelope</span>
                  <span className="text-[#8BB69E] font-bold">92%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#8BB69E] w-[92%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span>Natural Lighting & Vastu Flow</span>
                  <span className="text-[#8BB69E] font-bold">86%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#8BB69E] w-[86%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span>Water Recycling Efficiency</span>
                  <span className="text-[#8BB69E] font-bold">84%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#8BB69E] w-[84%]" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Sustainable Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2D6A4F] uppercase">
            <Sun className="w-4 h-4" />
            <span>Rooftop Solar PV Array</span>
          </div>
          <h4 className="font-bold text-base font-heading text-[#10271D]">5kW On-Grid Solar System</h4>
          <p className="text-xs text-[#3F5A4C] leading-relaxed font-sans">
            Generates ~6,500 kWh annually, offsetting ₹62,000/year in electricity bills with a payback period of 3.8 years.
          </p>
        </div>

        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2D6A4F] uppercase">
            <Droplets className="w-4 h-4" />
            <span>Rainwater Harvesting Tank</span>
          </div>
          <h4 className="font-bold text-base font-heading text-[#10271D]">12,000L Underground Sump</h4>
          <p className="text-xs text-[#3F5A4C] leading-relaxed font-sans">
            Captures rooftop runoff during monsoon to recharge borewells and supply non-potable flushing & irrigation needs.
          </p>
        </div>

        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2D6A4F] uppercase">
            <Wind className="w-4 h-4" />
            <span>Passive Cross Ventilation</span>
          </div>
          <h4 className="font-bold text-base font-heading text-[#10271D]">SW Wind Flow Window Alignment</h4>
          <p className="text-xs text-[#3F5A4C] leading-relaxed font-sans">
            Positioning operable clerestory windows along the primary wind vector reduces summer HVAC cooling load by 28%.
          </p>
        </div>

      </div>

    </div>
  );
};

export default AppSustainability;
