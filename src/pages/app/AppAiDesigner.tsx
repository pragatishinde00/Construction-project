import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '../../context/ProjectContext';
import {
  Wand2,
  Sparkles,
  Layers,
  Rotate3D,
  PieChart,
  GitCompare,
  BookmarkPlus,
  RefreshCw,
  Check,
  ChevronRight,
  Info,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import { MAHARASHTRA_DISTRICTS } from '../../ai/location/locationModel';
import { generateHomeDesigns } from '../../ai/aiService/geminiClient';
import type { HouseDesignConcept, UserDesignRequirements } from '../../ai/schemas/aiResponseSchemas';
import { Orbit3DViewer } from '../../components/3d/Orbit3DViewer';
import { Blueprint2DEngine } from '../../components/blueprint/Blueprint2DEngine';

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
  'Gym',
  'Entertainment Room',
];

const STYLES_OPTIONS = [
  'Modern',
  'Contemporary',
  'Minimal',
  'Luxury',
  'Traditional',
  'Indian Modern',
  'Industrial',
];

export const AppAiDesigner: React.FC = () => {
  const {
    project,
    setUserRequirements,
    setGeneratedDesigns,
    setSelectedDesign,
    selectedDesign,
    generatedDesigns,
    userRequirements,
    saveCurrentProjectToHistory,
  } = useProject();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'360' | 'blueprint' | 'details'>('360');
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // Form State
  const [formData, setFormData] = useState<UserDesignRequirements>(() => {
    if (userRequirements) return userRequirements;
    return {
      projectName: project.name || 'Modern Eco Villa',
      state: project.location.state || 'Maharashtra',
      district: project.location.district || 'Pune',
      city: project.location.city || 'Pune',
      plotSize: project.plotSize || 2400,
      desiredBuiltUpArea: 2800,
      floors: project.floors || 2,
      bedrooms: project.bedrooms || 4,
      bathrooms: project.bathrooms || 4,
      selectedSpaces: ['Living Room', 'Dining Area', 'Kitchen', 'Balcony', 'Terrace', 'Parking', 'Garden'],
      architecturalStyle: 'Modern',
      customRequirements: 'I want a modern two-floor villa with 4 bedrooms, large glass windows, a rooftop terrace, parking for two cars and a small garden.',
    };
  });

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

  const [generationStage, setGenerationStage] = useState<string>('');

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);

    setGenerationStage('1/5 ANALYZING PROJECT PARAMETERS & PLOT BOUNDS...');
    await new Promise((r) => setTimeout(r, 350));

    setGenerationStage('2/5 SYNTHESIZING ARCHITECTURAL DESIGN SPECS WITH GEMINI AI...');
    setUserRequirements(formData);
    const concepts = await generateHomeDesigns(formData, generatedDesigns);

    setGenerationStage('3/5 COMPUTING 2D VECTOR FLOOR PLAN GEOMETRY...');
    await new Promise((r) => setTimeout(r, 300));

    setGenerationStage('4/5 CONSTRUCTING PARAMETRIC 3D MASSING VOLUMES...');
    await new Promise((r) => setTimeout(r, 300));

    setGenerationStage('5/5 CALCULATING DETERMINISTIC COST & MATERIAL BOQ...');
    const combined = [...generatedDesigns, ...concepts];
    const map = new Map<string, HouseDesignConcept>();
    combined.forEach((c) => map.set(c.id, c));
    const uniqueList = Array.from(map.values());
    setGeneratedDesigns(uniqueList);

    if (concepts.length > 0) {
      setSelectedDesign(concepts[0]);
    }

    await new Promise((r) => setTimeout(r, 200));
    setLoading(false);
    setGenerationStage('');
  };

  const handleSelectConcept = (concept: HouseDesignConcept) => {
    setSelectedDesign(concept);
  };

  const handleSaveSnapshot = () => {
    saveCurrentProjectToHistory();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleConnectToEstimate = () => {
    navigate('/app');
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16 font-sans text-[#10271D]">
      
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
            <Wand2 className="w-4 h-4" />
            <span>AI ARCHITECTURAL DESIGN STUDIO</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-heading text-[#10271D] tracking-tight">
            AI HOME DESIGNER
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Specify house parameters → Gemini produces a Structured Design Spec → Engine constructs 2D SVG Blueprint & 3D Model.
          </p>
        </div>

        {generatedDesigns.length > 0 && (
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleGenerate()}
              disabled={loading}
              className="px-5 py-3 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 text-[#8BB69E] ${loading ? 'animate-spin' : ''}`} />
              <span>GENERATE NEW DESIGN</span>
            </button>

            <button
              onClick={() => setCompareModalOpen(true)}
              className="px-4 py-2.5 rounded-full bg-[#10271D] hover:bg-[#1B3C2D] text-white font-mono font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <GitCompare className="w-3.5 h-3.5 text-[#8BB69E]" />
              <span>COMPARE CONCEPTS</span>
            </button>
          </div>
        )}
      </div>

      {/* 2. Intake Requirements Form & Studio Grid */}
      {generatedDesigns.length === 0 ? (
        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-10 shadow-xl max-w-4xl mx-auto space-y-8">
          <div className="pb-4 border-b border-[#10271D]/10">
            <h2 className="text-2xl font-black font-heading text-[#10271D] flex items-center gap-2.5">
              <Building2 className="w-6 h-6 text-[#2D6A4F]" />
              <span>Define Your House Requirements</span>
            </h2>
            <p className="text-xs text-[#3F5A4C] font-mono mt-1">
              AI will generate 3 to 4 distinct architectural concepts strictly matching your room & area constraints.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-6 text-xs font-mono">
            {/* Title & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Project Name</label>
                <input
                  type="text"
                  required
                  value={formData.projectName}
                  onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                  className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3 text-xs font-mono text-[#10271D] font-bold focus:outline-none focus:border-[#2D6A4F]"
                />
              </div>

              {/* 3-Tier Location */}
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
                  onChange={(e) => setFormData({ ...formData, plotSize: Number(e.target.value) })}
                  className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl px-4 py-3 text-xs font-mono font-bold text-[#10271D]"
                />
              </div>

              <div>
                <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Desired Area (sq.ft)</label>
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

            {/* Architectural Style */}
            <div>
              <label className="block text-[#10271D] font-bold mb-2 uppercase">Architectural Style Preference</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {STYLES_OPTIONS.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setFormData({ ...formData, architecturalStyle: style })}
                    className={`py-2.5 px-3 rounded-2xl border text-xs font-mono font-bold transition-all text-center ${
                      formData.architecturalStyle === style
                        ? 'bg-[#10271D] text-white border-[#10271D] shadow-sm'
                        : 'bg-[#FAFBF7] text-[#3F5A4C] border-[#10271D]/15 hover:border-[#2D6A4F]'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Desired Spaces Grid */}
            <div>
              <label className="block text-[#10271D] font-bold mb-2 uppercase">Included Spaces & Amenities</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SPACES_OPTIONS.map((space) => {
                  const selected = formData.selectedSpaces.includes(space);
                  return (
                    <button
                      key={space}
                      type="button"
                      onClick={() => handleToggleSpace(space)}
                      className={`py-2 px-3 rounded-xl border text-[11px] font-mono text-left flex items-center justify-between transition-all ${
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

            {/* Custom Free Text Wishlist */}
            <div>
              <label className="block text-[#10271D] font-bold mb-1.5 uppercase">Custom Design Wishlist (Free Text)</label>
              <textarea
                rows={3}
                value={formData.customRequirements}
                onChange={(e) => setFormData({ ...formData, customRequirements: e.target.value })}
                placeholder="e.g. I want a modern two-floor villa with 4 bedrooms, large glass windows, a rooftop terrace, parking for two cars and a small garden."
                className="w-full bg-[#FAFBF7] border border-[#10271D]/15 rounded-2xl p-4 text-xs font-mono text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs tracking-wider uppercase font-mono shadow-xl shadow-[#2E5A44]/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-[#8BB69E]" />
                  <span>{generationStage || 'SYNTHESIZING ARCHITECTURAL CONCEPTS...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#8BB69E]" />
                  <span>Generate 3-4 AI Design Concepts</span>
                </>
              )}
            </button>
          </form>
        </div>
      ) : (
        /* 3. Generated Concepts Showcase & Interactive Viewer */
        <div className="space-y-8">
          
          {/* Concept Selector Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {generatedDesigns.map((concept, idx) => {
              const isSelected = selectedDesign?.id === concept.id;
              return (
                <div
                  key={concept.id}
                  onClick={() => handleSelectConcept(concept)}
                  className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#10271D] text-white border-[#10271D] shadow-xl ring-2 ring-[#2D6A4F]'
                      : 'bg-white text-[#10271D] border-[#10271D]/15 hover:border-[#2D6A4F]/50 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase mb-2">
                      <span className={isSelected ? 'text-[#8BB69E]' : 'text-[#2D6A4F]'}>
                        CONCEPT 0{idx + 1}
                      </span>
                      <span className={`px-2 py-0.5 rounded ${isSelected ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-800'}`}>
                        {concept.style}
                      </span>
                    </div>

                    <h3 className={`text-base font-bold font-heading ${isSelected ? 'text-white' : 'text-[#10271D]'}`}>
                      {concept.designName}
                    </h3>
                    <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${isSelected ? 'text-white/80' : 'text-[#3F5A4C]'}`}>
                      {concept.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-current/10 flex items-center justify-between text-[11px] font-mono font-bold">
                    <span>{concept.floors} Floors • {concept.bedrooms}B / {concept.bathrooms}B</span>
                    <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-[#8BB69E]' : 'text-[#2D6A4F]'}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Workspace Studio for Selected Design */}
          {selectedDesign && (
            <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              
              {/* Top Studio Action Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#10271D]/10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2D6A4F] uppercase">
                    <Sparkles className="w-4 h-4" />
                    <span>ACTIVE CONCEPT: {selectedDesign.designName}</span>
                  </div>
                  <h2 className="text-2xl font-black font-heading text-[#10271D] mt-1">
                    {selectedDesign.style.toUpperCase()} RESIDENTIAL ESTATE
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('360')}
                    className={`px-4 py-2 rounded-full font-mono font-bold text-xs flex items-center gap-1.5 transition-all ${
                      activeTab === '360'
                        ? 'bg-[#10271D] text-white shadow-md'
                        : 'bg-[#FAFBF7] text-[#3F5A4C] border border-[#10271D]/15 hover:bg-white'
                    }`}
                  >
                    <Rotate3D className="w-3.5 h-3.5 text-[#8BB69E]" />
                    <span>VIEW 360° HOUSE</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('blueprint')}
                    className={`px-4 py-2 rounded-full font-mono font-bold text-xs flex items-center gap-1.5 transition-all ${
                      activeTab === 'blueprint'
                        ? 'bg-[#10271D] text-white shadow-md'
                        : 'bg-[#FAFBF7] text-[#3F5A4C] border border-[#10271D]/15 hover:bg-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 text-[#8BB69E]" />
                    <span>VIEW BLUEPRINT</span>
                  </button>

                  <button
                    onClick={handleConnectToEstimate}
                    className="px-4 py-2 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                  >
                    <PieChart className="w-3.5 h-3.5 text-[#8BB69E]" />
                    <span>ESTIMATE COST</span>
                  </button>

                  <button
                    onClick={handleSaveSnapshot}
                    className="px-4 py-2 rounded-full bg-white border border-[#10271D]/20 hover:bg-[#FAFBF7] text-[#10271D] font-mono font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5 text-[#2D6A4F]" />
                    <span>SAVE PROJECT</span>
                  </button>
                </div>
              </div>

              {savedNotice && (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-900 font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Project Snapshot Saved to Project History!</span>
                </div>
              )}

              {/* Tab 1: 360 Photorealistic Orbit Viewer */}
              {activeTab === '360' && (
                <div className="space-y-6">
                  <div className="h-[480px] w-full">
                    <Orbit3DViewer concept={selectedDesign} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs text-[#10271D]">
                    <div className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-[#2D6A4F] block">ARCHITECTURAL REASONING</span>
                      <p className="text-[#3F5A4C] leading-relaxed text-[11px]">{selectedDesign.designReasoning}</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-[#2D6A4F] block">KEY DESIGN FEATURES</span>
                      <ul className="list-disc pl-4 space-y-1 text-[#3F5A4C] text-[11px]">
                        {selectedDesign.keyFeatures.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-[#2D6A4F] block">MATERIAL PALETTE</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedDesign.materialsPalette.map((m, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-white border border-[#10271D]/15 text-[10px] font-bold">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: 2D Blueprint Architectural Plan */}
              {activeTab === 'blueprint' && (
                <Blueprint2DEngine designSpec={selectedDesign.designSpec} />
              )}

              {/* Design Cost Impact Panel */}
              <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs font-mono text-amber-950 space-y-3">
                <div className="font-bold flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>DESIGN ARCHITECTURAL COST IMPACT</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] text-amber-900">
                  <div>
                    <span className="font-bold text-amber-950 block">Facade Glazing ({selectedDesign.facade.glazingAreaPercent}% Area):</span>
                    Full-height UPVC double glazing adds high thermal efficiency while increasing finishing procurement cost by ~₹1.4L.
                  </div>
                  <div>
                    <span className="font-bold text-amber-950 block">Roof Style ({selectedDesign.facade.roofStyle}):</span>
                    Flat RCC slab with perimeter parapet provides optimal structural simplicity and future solar panel mount readiness.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Concept Comparison Modal */}
      {compareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10">
              <div>
                <div className="text-xs font-mono font-bold text-[#2D6A4F] uppercase">SIDE-BY-SIDE EVALUATION</div>
                <h3 className="text-2xl font-black font-heading text-[#10271D]">ARCHITECTURAL CONCEPT COMPARISON</h3>
              </div>
              <button
                onClick={() => setCompareModalOpen(false)}
                className="px-4 py-2 rounded-full bg-[#10271D] text-white font-mono font-bold text-xs"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
              {generatedDesigns.slice(0, 3).map((c, i) => (
                <div key={c.id} className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/15 space-y-3">
                  <span className="text-[10px] font-bold text-[#2D6A4F] uppercase block">CONCEPT 0{i + 1} • {c.style}</span>
                  <h4 className="text-base font-bold font-heading text-[#10271D]">{c.designName}</h4>
                  <div className="space-y-1.5 text-[11px] text-[#3F5A4C] border-t border-[#10271D]/10 pt-2">
                    <div><strong>Area:</strong> {c.estimatedArea} sq.ft</div>
                    <div><strong>Floors:</strong> {c.floors} Levels</div>
                    <div><strong>Beds/Baths:</strong> {c.bedrooms}B / {c.bathrooms}B</div>
                    <div><strong>Glazing Area:</strong> {c.facade.glazingAreaPercent}%</div>
                  </div>
                  <div className="border-t border-[#10271D]/10 pt-2">
                    <span className="text-[10px] font-bold text-[#2D6A4F] uppercase block">Trade-offs:</span>
                    <ul className="list-disc pl-4 text-[10px] text-amber-900 space-y-0.5 mt-1">
                      {c.designTradeoffs.map((t, idx) => (
                        <li key={idx}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      handleSelectConcept(c);
                      setCompareModalOpen(false);
                    }}
                    className="w-full mt-2 py-2 rounded-xl bg-[#2D6A4F] text-white font-bold text-xs"
                  >
                    Select Concept
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AppAiDesigner;
