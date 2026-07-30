import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { Boxes, Search, DollarSign, ArrowRight, CheckCircle2, Zap, Info } from 'lucide-react';

const MATERIAL_ALTERNATIVES = [
  {
    id: 'alt1',
    current: 'Red Clay Solid Bricks',
    alternative: 'Class-A Fly-Ash Eco Bricks',
    savings: '₹68,000',
    desc: 'Provides 18% lighter dead load on footings while reducing mortar consumption by 22%.',
    status: 'RECOMMENDED',
  },
  {
    id: 'alt2',
    current: 'Natural Italian Marble',
    alternative: '800x1600mm Vitrified Tiles',
    savings: '₹42,000',
    desc: 'Matching marble vein aesthetics with zero porosity and 1/3 installation maintenance cost.',
    status: 'COST SAVER',
  },
];

export const AppMaterials: React.FC = () => {
  const { project, materials, updateMaterialQty, toggleRecommendation, priceFallbackMessage } = useProject();
  const [searchTerm, setSearchTerm] = useState('');

  const rawMaterialsTotal = materials.reduce((acc, m) => acc + m.qty * m.unitPrice, 0);

  const filteredMaterials = materials.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Boxes className="w-3.5 h-3.5" />
            <span>BILL OF MATERIALS (BOQ) & PRICE INTELLIGENCE ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            MATERIAL INTELLIGENCE
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Geographic Scope: {project.location.city}, {project.location.district}, {project.location.state}
          </p>
        </div>

        <div className="bg-[#10271D] text-white px-5 py-3 rounded-2xl flex items-center gap-4 shadow-md font-mono shrink-0">
          <DollarSign className="w-5 h-5 text-[#8BB69E]" />
          <div>
            <div className="text-[10px] uppercase text-[#8BB69E]">TOTAL MATERIAL PROCUREMENT</div>
            <div className="text-xl font-black text-white">
              ₹{rawMaterialsTotal.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Active Fallback Alert if applicable */}
      {priceFallbackMessage && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-mono text-amber-900 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-amber-950">Geographic Price Resolution Alert</div>
            <div className="text-[11px] text-amber-800 mt-0.5">{priceFallbackMessage}</div>
          </div>
        </div>
      )}

      {/* Material Search & Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#10271D]/10 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search material or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-xl pl-10 pr-4 py-2 text-xs text-[#10271D] placeholder-gray-400 focus:outline-none focus:border-[#2D6A4F] font-mono"
          />
        </div>

        <div className="text-xs font-mono text-[#3F5A4C] font-semibold">
          Tracking {filteredMaterials.length} materials • Location: {project.location.city} ({project.location.region})
        </div>
      </div>

      {/* Material Grid / Interactive Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMaterials.map((mat) => {
          const itemCost = mat.qty * mat.unitPrice;
          const isHighImpact = itemCost > 100000;
          return (
            <div
              key={mat.id}
              className="bg-white border border-[#10271D]/15 hover:border-[#2D6A4F]/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-[#2D6A4F]">
                      {mat.category}
                    </span>
                    <h3 className="text-base font-bold font-heading text-[#10271D] mt-0.5">{mat.name}</h3>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                    isHighImpact ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {isHighImpact ? 'HIGH IMPACT' : 'OPTIMISED'}
                  </span>
                </div>

                {/* Price Intelligence & Source Provenance Tag */}
                <div className="p-3 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/08 mb-4 space-y-1 text-[10px] font-mono">
                  <div className="flex items-center justify-between text-[#10271D]">
                    <span className="font-bold">DATA SOURCE:</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#10271D] text-white font-bold text-[8px]">
                      {mat.dataSource}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#3F5A4C]">
                    <span>Scope:</span>
                    <span>{project.location.city}, {project.location.state}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#10271D]/10 text-xs font-mono">
                  <div className="flex justify-between text-[#3F5A4C]">
                    <span>Unit Rate:</span>
                    <span className="text-[#10271D] font-bold">₹{mat.unitPrice.toLocaleString()} / {mat.unit}</span>
                  </div>

                  {/* Quantity Editing Control */}
                  <div className="flex items-center justify-between bg-[#FAFBF7] p-2.5 rounded-2xl border border-[#10271D]/10">
                    <span className="text-[#3F5A4C] font-semibold">Edit Qty ({mat.unit}):</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateMaterialQty(mat.id, Math.max(0, mat.qty - 10))}
                        className="w-7 h-7 rounded-lg bg-white border border-[#10271D]/15 flex items-center justify-center font-bold text-xs text-[#10271D] hover:bg-[#2D6A4F] hover:text-white transition-colors"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={mat.qty}
                        onChange={(e) => updateMaterialQty(mat.id, Number(e.target.value))}
                        className="w-20 text-center bg-white border border-[#10271D]/15 rounded-lg py-1 text-xs font-bold text-[#2D6A4F] focus:outline-none focus:border-[#2D6A4F]"
                      />
                      <button
                        onClick={() => updateMaterialQty(mat.id, mat.qty + 10)}
                        className="w-7 h-7 rounded-lg bg-white border border-[#10271D]/15 flex items-center justify-center font-bold text-xs text-[#10271D] hover:bg-[#2D6A4F] hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#10271D]/10 flex items-center justify-between text-xs font-mono">
                <span className="text-[#3F5A4C]">Material Subtotal:</span>
                <span className="text-base font-black text-[#10271D]">₹{itemCost.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Material Alternatives & Value Substitution */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/15 shadow-md">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#10271D]/10">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase">VALUE ENGINEERING</span>
            <h3 className="text-xl font-bold font-heading text-[#10271D] mt-1">
              HIGH-YIELD MATERIAL SUBSTITUTIONS
            </h3>
          </div>
          <Zap className="w-5 h-5 text-[#2D6A4F]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MATERIAL_ALTERNATIVES.map((alt) => (
            <div key={alt.id} className="p-6 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-mono font-bold text-[#3F5A4C] mb-2">
                  <span className="line-through text-red-600/70">{alt.current}</span>
                  <span className="text-[#2D6A4F] font-bold">{alt.savings} SAVING</span>
                </div>
                <h4 className="text-base font-bold font-heading text-[#10271D] flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[#2D6A4F]" />
                  <span>{alt.alternative}</span>
                </h4>
                <p className="text-xs text-[#3F5A4C] mt-2 leading-relaxed">
                  {alt.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#10271D]/10 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-[#2D6A4F]/10 text-[#2D6A4F]">
                  {alt.status}
                </span>
                <button
                  onClick={() => toggleRecommendation('rec1')}
                  className="px-4 py-2 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>APPLY SUBSTITUTION</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AppMaterials;
