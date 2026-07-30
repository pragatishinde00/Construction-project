import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Building2, Sparkles, Check } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { MAHARASHTRA_DISTRICTS } from '../../ai/location/locationModel';
import { useNavigate } from 'react-router-dom';
import type { UserDesignRequirements } from '../../ai/schemas/aiResponseSchemas';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectCreated?: () => void;
}

const SPACES_OPTIONS = [
  'Living Room',
  'Dining Area',
  'Kitchen',
  'Balcony',
  'Terrace',
  'Parking',
  'Garden',
  'Home Office',
  'Pooja Room',
  'Utility Area',
  'Store Room',
  'Guest Room',
];

const STYLES_OPTIONS = [
  'Modern',
  'Contemporary',
  'Minimal',
  'Luxury',
  'Traditional',
  'Indian Modern',
];

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onProjectCreated,
}) => {
  const { setUserRequirements, createProject } = useProject();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<UserDesignRequirements>({
    projectName: 'Emerald Crest Villa',
    state: 'Maharashtra',
    district: 'Pune',
    city: 'Pune',
    plotSize: 2400,
    desiredBuiltUpArea: 2800,
    floors: 2,
    bedrooms: 4,
    bathrooms: 4,
    selectedSpaces: ['Living Room', 'Dining Area', 'Kitchen', 'Balcony', 'Terrace', 'Parking', 'Garden'],
    architecturalStyle: 'Modern',
    customRequirements: 'Modern two-floor villa with large glass windows, rooftop terrace, 2-car parking, and garden.',
  });

  const [qualityGrade, setQualityGrade] = useState<'Standard' | 'Premium' | 'Luxury'>('Premium');
  const [targetBudget, setTargetBudget] = useState<number>(6000000);

  const availableCities = MAHARASHTRA_DISTRICTS[formData.district]?.cities || [formData.district];

  const handleToggleSpace = (space: string) => {
    setFormData((prev) => {
      const exists = prev.selectedSpaces.includes(space);
      return {
        ...prev,
        selectedSpaces: exists
          ? prev.selectedSpaces.filter((s) => s !== space)
          : [...prev.selectedSpaces, space],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Create project in context with unique ID
    createProject({
      name: formData.projectName,
      location: {
        state: formData.state,
        region: 'Western Maharashtra',
        district: formData.district,
        city: formData.city,
      },
      plotSize: formData.plotSize,
      floors: formData.floors,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      targetBudget: targetBudget,
      quality: qualityGrade,
    });

    // 2. Set User Requirements
    setUserRequirements(formData);

    // 3. Close modal & callback
    onClose();
    if (onProjectCreated) onProjectCreated();

    // 4. Navigate to Designer Studio without browser reload
    navigate('/app/designer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-sans">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white border border-[#10271D]/15 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6 text-[#10271D]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#10271D] text-white flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5 text-[#8BB69E]" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-[#2D6A4F] uppercase">CREATE NEW ESTATE</div>
                  <h2 className="text-2xl font-black font-heading text-[#10271D]">INITIALIZE PROJECT</h2>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-gray-400 hover:text-[#10271D] hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Project Form */}
            <form onSubmit={handleSubmit} className="space-y-6 text-xs font-mono">
              {/* Name & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Project Name</label>
                  <input
                    type="text"
                    required
                    value={formData.projectName}
                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                    className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3 text-xs font-mono font-bold text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>

                {/* State, District, City */}
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[#10271D] font-bold mb-1.5 uppercase">State</label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-xl px-2 py-3 text-xs font-mono font-bold text-[#10271D]"
                    >
                      <option value="Maharashtra">Maharashtra</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#10271D] font-bold mb-1.5 uppercase">District</label>
                    <select
                      value={formData.district}
                      onChange={(e) => {
                        const dist = e.target.value;
                        const cities = MAHARASHTRA_DISTRICTS[dist]?.cities || [dist];
                        setFormData({ ...formData, district: dist, city: cities[0] });
                      }}
                      className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-xl px-2 py-3 text-xs font-mono font-bold text-[#10271D]"
                    >
                      {Object.keys(MAHARASHTRA_DISTRICTS).map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#10271D] font-bold mb-1.5 uppercase">City</label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-xl px-2 py-3 text-xs font-mono font-bold text-[#10271D]"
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

              {/* Area, Floors, Beds, Baths */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Plot Area (sq.ft)</label>
                  <input
                    type="number"
                    required
                    value={formData.plotSize}
                    onChange={(e) => {
                      const ps = Number(e.target.value);
                      setFormData({ ...formData, plotSize: ps, desiredBuiltUpArea: Math.round(ps * 1.15) });
                    }}
                    className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3 text-xs font-mono font-bold text-[#10271D]"
                  />
                </div>

                <div>
                  <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Built-Up Area (sq.ft)</label>
                  <input
                    type="number"
                    required
                    value={formData.desiredBuiltUpArea}
                    onChange={(e) => setFormData({ ...formData, desiredBuiltUpArea: Number(e.target.value) })}
                    className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3 text-xs font-mono font-bold text-[#10271D]"
                  />
                </div>

                <div>
                  <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Floors</label>
                  <select
                    value={formData.floors}
                    onChange={(e) => setFormData({ ...formData, floors: Number(e.target.value) })}
                    className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-3 py-3 text-xs font-mono font-bold text-[#10271D]"
                  >
                    <option value={1}>1 Floor (G)</option>
                    <option value={2}>2 Floors (G+1)</option>
                    <option value={3}>3 Floors (G+2)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Beds & Baths</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({ ...formData, bedrooms: Number(e.target.value) })}
                      placeholder="Beds"
                      className="w-1/2 bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-3 py-3 text-xs font-mono font-bold text-[#10271D]"
                    />
                    <input
                      type="number"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
                      placeholder="Baths"
                      className="w-1/2 bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-3 py-3 text-xs font-mono font-bold text-[#10271D]"
                    />
                  </div>
                </div>
              </div>

              {/* Quality & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Construction Quality</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Standard', 'Premium', 'Luxury'] as const).map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setQualityGrade(q)}
                        className={`py-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                          qualityGrade === q
                            ? 'bg-[#10271D] text-white border-[#10271D]'
                            : 'bg-[#FAFBF7] text-[#3F5A4C] border-[#10271D]/15 hover:border-[#2D6A4F]'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Target Budget (₹)</label>
                  <input
                    type="number"
                    value={targetBudget}
                    onChange={(e) => setTargetBudget(Number(e.target.value))}
                    className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3 text-xs font-mono font-bold text-[#10271D]"
                  />
                </div>
              </div>

              {/* Style Selection */}
              <div>
                <label className="block text-[#10271D] font-bold mb-2 uppercase">Architectural Style Preference</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {STYLES_OPTIONS.map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setFormData({ ...formData, architecturalStyle: style })}
                      className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all text-center ${
                        formData.architecturalStyle === style
                          ? 'bg-[#10271D] text-white border-[#10271D]'
                          : 'bg-[#FAFBF7] text-[#3F5A4C] border-[#10271D]/15 hover:border-[#2D6A4F]'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Included Spaces */}
              <div>
                <label className="block text-[#10271D] font-bold mb-2 uppercase">Included Spaces & Amenities</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SPACES_OPTIONS.map((space) => {
                    const selected = formData.selectedSpaces.includes(space);
                    return (
                      <button
                        key={space}
                        type="button"
                        onClick={() => handleToggleSpace(space)}
                        className={`py-2 px-3 rounded-xl border text-[11px] text-left flex items-center justify-between transition-all ${
                          selected
                            ? 'bg-[#2D6A4F]/10 text-[#2D6A4F] border-[#2D6A4F]/40 font-bold'
                            : 'bg-[#FAFBF7] text-[#3F5A4C] border-[#10271D]/10 hover:bg-white'
                        }`}
                      >
                        <span>{space}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs tracking-wider uppercase font-mono shadow-xl transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <Sparkles className="w-4 h-4 text-[#8BB69E]" />
                <span>CREATE PROJECT & OPEN AI DESIGN STUDIO</span>
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
