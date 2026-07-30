import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { FolderKanban, Save, CheckCircle2, ShieldCheck, MapPin, AlertCircle } from 'lucide-react';
import { MAHARASHTRA_DISTRICTS } from '../../ai/location/locationModel';

export const AppProjectConfig: React.FC = () => {
  const { project, createProject, estimatedCost, priceFallbackMessage } = useProject();

  const [formData, setFormData] = useState({
    name: project.name,
    state: project.location.state || 'Maharashtra',
    district: project.location.district || 'Pune',
    city: project.location.city || 'Pune',
    plotSize: project.plotSize,
    floors: project.floors,
    bedrooms: project.bedrooms,
    bathrooms: project.bathrooms,
    targetBudget: project.targetBudget,
    quality: project.quality,
  });

  const [saved, setSaved] = useState(false);

  const availableCities = MAHARASHTRA_DISTRICTS[formData.district]?.cities || [formData.district];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const region = MAHARASHTRA_DISTRICTS[formData.district]?.region || 'Western Maharashtra';
    createProject({
      name: formData.name,
      location: {
        state: formData.state,
        region,
        district: formData.district,
        city: formData.city,
      },
      plotSize: formData.plotSize,
      floors: formData.floors,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      targetBudget: formData.targetBudget,
      quality: formData.quality,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 md:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#10271D]/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
              <FolderKanban className="w-3.5 h-3.5" />
              <span>GEOGRAPHIC & STRUCTURAL PARAMETERS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-[#10271D]">
              PROJECT CONFIGURATOR
            </h2>
            <p className="text-xs text-[#3F5A4C] font-mono mt-1 font-semibold">
              Modifying location, area, or specifications automatically recalculates material quantities & pricing resolution.
            </p>
          </div>

          {saved && (
            <div className="px-4 py-2 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/30 text-[#2D6A4F] text-xs font-mono font-bold flex items-center gap-2 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
              <span>Workspace Recalculated!</span>
            </div>
          )}
        </div>

        {/* Active Fallback Alert if applicable */}
        {priceFallbackMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-mono text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-amber-950">Geographic Price Resolution Fallback Active</div>
              <div className="text-[11px] text-amber-800 mt-0.5">{priceFallbackMessage}</div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-xs font-mono">
          <div>
            <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-2">Project Title</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3.5 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
            />
          </div>

          {/* 3-Tier Hierarchical Geographic Location Controls */}
          <div className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2D6A4F] uppercase">
              <MapPin className="w-4 h-4" />
              <span>HIERARCHICAL LOCATION MODEL (MAHARASHTRA PRIMARY)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-1.5">State</label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-white border border-[#10271D]/15 rounded-xl px-3 py-3 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
                >
                  <option value="Maharashtra">Maharashtra</option>
                </select>
              </div>

              <div>
                <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-1.5">District</label>
                <select
                  value={formData.district}
                  onChange={(e) => {
                    const dist = e.target.value;
                    const cities = MAHARASHTRA_DISTRICTS[dist]?.cities || [dist];
                    setFormData({ ...formData, district: dist, city: cities[0] });
                  }}
                  className="w-full bg-white border border-[#10271D]/15 rounded-xl px-3 py-3 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
                >
                  {Object.keys(MAHARASHTRA_DISTRICTS).map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-1.5">City / Taluka</label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-white border border-[#10271D]/15 rounded-xl px-3 py-3 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
                >
                  {availableCities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-2">Plot Area (sq.ft)</label>
              <input
                type="number"
                required
                min={500}
                max={20000}
                value={formData.plotSize}
                onChange={(e) => setFormData({ ...formData, plotSize: Number(e.target.value) })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3.5 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-2">Floors (Levels)</label>
              <select
                value={formData.floors}
                onChange={(e) => setFormData({ ...formData, floors: Number(e.target.value) })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-3.5 py-3.5 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value={1}>1 Floor (Ground Floor)</option>
                <option value={2}>2 Floors (G + 1 Villa)</option>
                <option value={3}>3 Floors (G + 2 Residence)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-2">Specification Grade</label>
              <select
                value={formData.quality}
                onChange={(e) => setFormData({ ...formData, quality: e.target.value as any })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-3.5 py-3.5 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value="Standard">Standard (Economy)</option>
                <option value="Premium">Premium (Modern Architectural)</option>
                <option value="Luxury">Luxury (Ultra High-End)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-2">Bedrooms</label>
              <input
                type="number"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: Number(e.target.value) })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3.5 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-2">Bathrooms</label>
              <input
                type="number"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3.5 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block text-[#10271D] font-bold uppercase tracking-wider mb-2">Target Budget (₹)</label>
              <input
                type="number"
                value={formData.targetBudget}
                onChange={(e) => setFormData({ ...formData, targetBudget: Number(e.target.value) })}
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3.5 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-[#10271D]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-[#3F5A4C] font-semibold">Live Calculated Estimated Cost:</span>
              <span className="text-lg font-black text-[#2D6A4F] font-mono ml-2">₹{estimatedCost.toLocaleString()}</span>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs tracking-wider uppercase font-mono shadow-md flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <Save className="w-4 h-4" />
              <span>Update & Recalculate BOQ</span>
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-sm flex items-center gap-4 text-xs font-mono text-[#3F5A4C]">
        <ShieldCheck className="w-6 h-6 text-[#2D6A4F] shrink-0" />
        <div>
          <span className="text-[#10271D] font-bold block">IS 456 Structural Code Compliance Active</span>
          All updated floor areas and rebar calculations automatically adhere to Indian Standard IS 456 for Reinforced Concrete Structures.
        </div>
      </div>

    </div>
  );
};

export default AppProjectConfig;
