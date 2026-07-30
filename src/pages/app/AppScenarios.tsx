import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { GitCompare, TrendingUp, TrendingDown, Clock, CheckCircle2 } from 'lucide-react';

export const AppScenarios: React.FC = () => {
  const {
    project,
    estimatedCost,
    durationMonths,
    scenarioParams,
    scenarioCost,
    scenarioDuration,
    scenarioCostDelta,
    updateScenarioParams,
    createProject,
  } = useProject();

  const isCostHigher = scenarioCostDelta > 0;
  const durationDelta = scenarioDuration - durationMonths;

  const handleApplyScenario = () => {
    createProject({
      ...project,
      plotSize: scenarioParams.area,
      floors: scenarioParams.floors,
      quality: scenarioParams.quality,
    });
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <GitCompare className="w-3.5 h-3.5" />
            <span>INTERACTIVE SIMULATION LAB</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            SCENARIO LAB
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            "Change the plan before you change the building." Test design additions & specification grades in real-time.
          </p>
        </div>
      </div>

      {/* Simulator Inputs & Comparison Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Inputs Controls */}
        <div className="lg:col-span-6 bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-md space-y-6 text-xs font-mono">
          <div className="flex items-center justify-between pb-3 border-b border-[#10271D]/10">
            <h3 className="text-base font-bold font-heading text-[#10271D]">
              SIMULATION PARAMETERS
            </h3>
            <span className="text-[10px] text-[#2D6A4F] font-bold">REACTIVE MODEL</span>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-[#10271D] font-bold uppercase">House Built-Up Plot Area:</span>
              <span className="text-[#2D6A4F] font-bold">{scenarioParams.area} sq.ft</span>
            </div>
            <input
              type="range"
              min={1000}
              max={6000}
              step={100}
              value={scenarioParams.area}
              onChange={(e) => updateScenarioParams({ area: Number(e.target.value) })}
              className="w-full accent-[#2D6A4F]"
            />
          </div>

          <div>
            <label className="block text-[#10271D] font-bold uppercase mb-2">Number of Floors</label>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((f) => (
                <button
                  key={f}
                  onClick={() => updateScenarioParams({ floors: f })}
                  className={`py-3 rounded-2xl border text-xs font-bold transition-all ${
                    scenarioParams.floors === f
                      ? 'bg-[#10271D] text-white border-[#10271D] shadow-md'
                      : 'bg-[#FAFBF7] border-[#10271D]/15 text-[#3F5A4C] hover:bg-white'
                  }`}
                >
                  {f} {f === 1 ? 'Floor (G)' : f === 2 ? 'Floors (G+1)' : 'Floors (G+2)'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[#10271D] font-bold uppercase mb-2">Specification Quality Grade</label>
            <div className="grid grid-cols-3 gap-3">
              {(['Standard', 'Premium', 'Luxury'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => updateScenarioParams({ quality: q })}
                  className={`py-3 rounded-2xl border text-xs font-bold transition-all ${
                    scenarioParams.quality === q
                      ? 'bg-[#10271D] text-white border-[#10271D] shadow-md'
                      : 'bg-[#FAFBF7] border-[#10271D]/15 text-[#3F5A4C] hover:bg-white'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[#10271D] font-bold uppercase mb-1.5">Flooring Material</label>
              <select
                value={scenarioParams.flooringType}
                onChange={(e) => updateScenarioParams({ flooringType: e.target.value as any })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-3.5 py-3 text-xs text-[#10271D] focus:outline-none focus:border-[#2D6A4F] font-bold"
              >
                <option value="Ceramic">Ceramic Tiles</option>
                <option value="Vitrified">Vitrified Tiles</option>
                <option value="Italian Marble">Italian Marble</option>
              </select>
            </div>

            <div>
              <label className="block text-[#10271D] font-bold uppercase mb-1.5">Roof Deck System</label>
              <select
                value={scenarioParams.roofType}
                onChange={(e) => updateScenarioParams({ roofType: e.target.value as any })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-3.5 py-3 text-xs text-[#10271D] focus:outline-none focus:border-[#2D6A4F] font-bold"
              >
                <option value="Flat RCC">Flat RCC Slab</option>
                <option value="Sloped Tile">Sloped Clay Tile</option>
                <option value="Green Roof">Insulated Green Roof</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Side-by-Side Comparison Cards */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* CURRENT BASELINE PLAN */}
            <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-sm">
              <span className="text-[10px] font-mono uppercase font-bold text-[#3F5A4C] bg-[#FAFBF7] px-2.5 py-1 rounded-full border border-[#10271D]/10">
                CURRENT BASELINE
              </span>
              <div className="mt-4">
                <div className="text-xs font-mono text-[#3F5A4C]">Baseline Cost</div>
                <div className="text-2xl font-black font-mono text-[#10271D]">
                  ₹{(estimatedCost / 100000).toFixed(2)}L
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#10271D]/10 text-xs font-mono space-y-1.5 text-[#3F5A4C]">
                <div>Area: <span className="font-bold text-[#10271D]">{project.plotSize} sq.ft</span></div>
                <div>Floors: <span className="font-bold text-[#10271D]">{project.floors} Floors</span></div>
                <div>Grade: <span className="font-bold text-[#10271D]">{project.quality}</span></div>
                <div>Duration: <span className="font-bold text-[#10271D]">{durationMonths} Months</span></div>
              </div>
            </div>

            {/* NEW PROPOSED SCENARIO */}
            <div className="bg-[#10271D] text-white rounded-3xl p-6 shadow-xl border border-[#10271D]">
              <span className="text-[10px] font-mono uppercase font-bold text-[#8BB69E] bg-white/10 px-2.5 py-1 rounded-full border border-white/20">
                NEW SCENARIO
              </span>
              <div className="mt-4">
                <div className="text-xs font-mono text-white/80">Simulated Cost</div>
                <div className="text-2xl font-black font-mono text-white">
                  ₹{(scenarioCost / 100000).toFixed(2)}L
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/15 text-xs font-mono space-y-1.5 text-white/80">
                <div>Area: <span className="font-bold text-white">{scenarioParams.area} sq.ft</span></div>
                <div>Floors: <span className="font-bold text-white">{scenarioParams.floors} Floors</span></div>
                <div>Grade: <span className="font-bold text-white">{scenarioParams.quality}</span></div>
                <div>Duration: <span className="font-bold text-white">{scenarioDuration} Months</span></div>
              </div>
            </div>

          </div>

          {/* Cost Delta & Timeline Difference Banner */}
          <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-sm font-mono space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-[#3F5A4C]">Net Cost Delta:</span>
                <div className={`text-xl font-black flex items-center gap-1.5 mt-0.5 ${isCostHigher ? 'text-amber-600' : 'text-[#2D6A4F]'}`}>
                  {isCostHigher ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  {isCostHigher ? '+' : ''}₹{scenarioCostDelta.toLocaleString()}
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-[#3F5A4C]">Timeline Delta:</span>
                <div className="text-lg font-bold text-[#10271D] flex items-center justify-end gap-1 mt-0.5">
                  <Clock className="w-4 h-4 text-[#2D6A4F]" />
                  {durationDelta > 0 ? `+${durationDelta}` : durationDelta} Months
                </div>
              </div>
            </div>

            <button
              onClick={handleApplyScenario}
              className="w-full py-3.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs tracking-wider uppercase shadow-md transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Apply Scenario to Project Baseline</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AppScenarios;
