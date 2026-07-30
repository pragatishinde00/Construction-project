import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { Hammer, CheckCircle, ShieldCheck, ChevronLeft, ChevronRight, Camera, AlertCircle, RefreshCw } from 'lucide-react';
import { analyzeConstructionImage } from '../../ai/aiService/geminiClient';
import type { ConstructionVisionResponse } from '../../ai/schemas/aiResponseSchemas';
import Interactive3DDigitalTwin from '../../components/3d/Interactive3DDigitalTwin';

// Load frame images using Vite glob import sorted numerically (1 to 50)
const frameModules = import.meta.glob<string>('../../components/asset/frames/*.png', { eager: true, import: 'default' });
const frameUrls = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/frame-(\d+)/)?.[1] || '0', 10);
    const numB = parseInt(b.match(/frame-(\d+)/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map((key) => frameModules[key]);

const STAGES = [
  {
    id: 1,
    frameIndex: 0,
    title: '01. Site Excavation & Footing Pour',
    period: 'Month 1–2',
    tech: 'Reinforced Concrete Footing',
    desc: 'Soil compaction testing, excavation grading, and M25 grade RCC footing pour for foundational load distribution.',
  },
  {
    id: 2,
    frameIndex: 10,
    title: '02. RCC Column & Tie-Beam Casting',
    period: 'Month 3–4',
    tech: 'Fe550D TMT Steel Columns',
    desc: 'Formwork shuttering, rebar cage placement, and vertical column casting for primary structural skeleton.',
  },
  {
    id: 3,
    frameIndex: 20,
    title: '03. Monolithic Slab & Cantilever Deck',
    period: 'Month 5–6',
    tech: 'Monolithic Concrete Pour',
    desc: 'Ground & cantilevered 1st floor slab shuttering, mesh steel binding, and concrete deck pour.',
  },
  {
    id: 4,
    frameIndex: 30,
    title: '04. Fly Ash Brick Masonry Enclosure',
    period: 'Month 7–8',
    tech: 'Eco Fly Ash Bricks',
    desc: 'High-density brick masonry wall infill, window rough openings, and electrical/plumbing conduit chase cutting.',
  },
  {
    id: 5,
    frameIndex: 40,
    title: '05. Low-E Glass Facade & Louvers',
    period: 'Month 9–10',
    tech: 'Double Glazed Low-E Glass',
    desc: 'Floor-to-ceiling glass curtain wall assembly, wood accent louver installation, and exterior render coat.',
  },
  {
    id: 6,
    frameIndex: 49,
    title: '06. Completed Modern Villa Handover',
    period: 'Month 11',
    tech: 'Handover Ready Architecture',
    desc: 'Paved driveway, architectural outdoor lighting, interior MEP testing, and keys delivered to owner.',
  },
];

export const AppConstruction: React.FC = () => {
  const { project } = useProject();
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  // Multimodal AI State
  const [analyzing, setAnalyzing] = useState(false);
  const [sitePhotoPreview, setSitePhotoPreview] = useState<string | null>(null);
  const [visionAudit, setVisionAudit] = useState<ConstructionVisionResponse | null>(null);

  const currentStage = STAGES[activeStageIdx];
  const activeFrameUrl = frameUrls[currentStage.frameIndex] || frameUrls[0];

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Full = event.target?.result as string;
      setSitePhotoPreview(base64Full);
      const base64Data = base64Full.split(',')[1];
      setAnalyzing(true);
      try {
        const result = await analyzeConstructionImage(base64Data);
        setVisionAudit(result);
      } catch (err) {
        console.error('Construction vision audit error:', err);
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10 dark:border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Hammer className="w-3.5 h-3.5" />
            <span>INTERACTIVE 3D DIGITAL TWIN & CONSTRUCTION ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] dark:text-white tracking-tight">
            3D DIGITAL TWIN & CONSTRUCTION VISUALISER
          </h1>
          <p className="text-xs text-[#3F5A4C] dark:text-white/80 font-mono font-semibold mt-1">
            Real-time interactive 3D model, floor toggles, material swapper & 50-frame milestone visualizer for {project.name}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="cursor-pointer px-4 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white text-xs font-mono font-bold transition-all flex items-center gap-2 shadow-sm">
            <Camera className="w-4 h-4" />
            <span>UPLOAD SITE PHOTO FOR AI AUDIT</span>
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>

          <div className="bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 px-4 py-2.5 rounded-2xl flex items-center gap-2 text-xs font-mono text-[#2D6A4F] dark:text-[#8BB69E] font-bold shadow-xs shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#2D6A4F] dark:text-[#8BB69E]" />
            <span>IS 456 Verified</span>
          </div>
        </div>
      </div>

      {/* 1. INTERACTIVE 3D DIGITAL TWIN MODEL */}
      <Interactive3DDigitalTwin />

      {/* 2. 50-FRAME MILESTONE PROGRESS VISUALIZER CARD */}
      <div className="bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10 dark:border-white/10">
          <h3 className="text-lg font-bold font-heading text-[#10271D] dark:text-white">
            50-FRAME VILLA ERECTION STAGE SEQUENCE
          </h3>
          <span className="text-xs font-mono text-[#2D6A4F] dark:text-[#8BB69E] font-bold">STAGE {activeStageIdx + 1} OF 6</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Frame Display Image */}
          <div className="lg:col-span-7 aspect-[16/10] relative rounded-2xl overflow-hidden border border-[#10271D]/10 dark:border-white/10 bg-[#FAFBF7] dark:bg-black/40 shadow-inner">
            <img
              src={sitePhotoPreview || activeFrameUrl}
              alt={currentStage.title}
              className="w-full h-full object-cover transition-all duration-500"
            />
            {analyzing && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white font-mono text-xs font-bold gap-2">
                <RefreshCw className="w-6 h-6 animate-spin text-[#8BB69E]" />
                <span>Gemini Vision AI auditing construction photo...</span>
              </div>
            )}
            <div className="absolute top-4 left-4 bg-white/95 dark:bg-[#10271D]/90 border border-[#10271D]/10 dark:border-white/15 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold text-[#10271D] dark:text-white shadow-sm backdrop-blur-md">
              {sitePhotoPreview ? 'UPLOADED SITE PHOTO AUDIT' : `STAGE 0${currentStage.id} OF 6 • ${currentStage.period}`}
            </div>
          </div>

          {/* Right Stage Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {visionAudit ? (
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#2D6A4F] dark:text-[#8BB69E] bg-[#2D6A4F]/10 px-3 py-1 rounded-full border border-[#2D6A4F]/20 inline-block mb-3">
                  {visionAudit.analysisType}
                </span>
                <h3 className="text-xl font-bold font-heading text-[#10271D] dark:text-white mb-2">
                  Observed: {visionAudit.observedStage}
                </h3>
                <p className="text-xs text-[#3F5A4C] dark:text-white/80 leading-relaxed font-mono mb-4">
                  {visionAudit.qualityNotes}
                </p>

                <div className="p-3.5 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10 text-xs font-mono mb-4">
                  <div className="font-bold text-[#10271D] dark:text-white mb-1">Visual Indicators Observed:</div>
                  <ul className="list-disc pl-4 space-y-1 text-[#3F5A4C] dark:text-white/70 text-[11px]">
                    {visionAudit.visualIndicators.map((ind, i) => (
                      <li key={i}>{ind}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700 text-amber-900 dark:text-amber-300 text-[10px] font-mono leading-relaxed flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>{visionAudit.disclaimer}</span>
                </div>
              </div>
            ) : (
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#2D6A4F] dark:text-[#8BB69E] bg-[#2D6A4F]/10 px-3 py-1 rounded-full border border-[#2D6A4F]/20 inline-block mb-3">
                  {currentStage.tech}
                </span>
                <h3 className="text-2xl font-bold font-heading text-[#10271D] dark:text-white mb-3">
                  {currentStage.title}
                </h3>
                <p className="text-xs text-[#3F5A4C] dark:text-white/80 leading-relaxed font-mono mb-6">
                  {currentStage.desc}
                </p>

                <div className="space-y-2 pt-4 border-t border-[#10271D]/10 dark:border-white/10 text-xs font-mono text-[#10271D] dark:text-white">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2D6A4F] dark:text-[#8BB69E]" />
                    <span>Quality Assurance Audit Passed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2D6A4F] dark:text-[#8BB69E]" />
                    <span>BOQ Material Quantity Verified</span>
                  </div>
                </div>
              </div>
            )}

            {/* Stepper Buttons */}
            <div className="pt-6 border-t border-[#10271D]/10 dark:border-white/10 flex items-center justify-between font-mono text-xs">
              <button
                disabled={activeStageIdx === 0}
                onClick={() => {
                  setSitePhotoPreview(null);
                  setVisionAudit(null);
                  setActiveStageIdx((prev) => Math.max(0, prev - 1));
                }}
                className="px-4 py-2.5 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#10271D] dark:text-white disabled:opacity-40 hover:bg-[#FAFBF7] dark:hover:bg-white/10 transition-all font-bold flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Stage</span>
              </button>

              <span className="text-[#3F5A4C] dark:text-white/80 font-bold">
                {activeStageIdx + 1} / {STAGES.length}
              </span>

              <button
                disabled={activeStageIdx === STAGES.length - 1}
                onClick={() => {
                  setSitePhotoPreview(null);
                  setVisionAudit(null);
                  setActiveStageIdx((prev) => Math.min(STAGES.length - 1, prev + 1));
                }}
                className="px-4 py-2.5 rounded-xl bg-[#2D6A4F] hover:bg-[#234735] text-white disabled:opacity-40 transition-all flex items-center gap-1.5 font-bold shadow-md cursor-pointer"
              >
                <span>Next Stage</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Selector Pills */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 pt-6 border-t border-[#10271D]/10 dark:border-white/10">
          {STAGES.map((stg, idx) => (
            <button
              key={stg.id}
              onClick={() => {
                setSitePhotoPreview(null);
                setVisionAudit(null);
                setActiveStageIdx(idx);
              }}
              className={`p-3 rounded-2xl text-left border text-xs font-mono transition-all cursor-pointer ${
                activeStageIdx === idx && !sitePhotoPreview
                  ? 'bg-[#10271D] text-white dark:bg-white dark:text-[#10271D] border-[#10271D] dark:border-white shadow-md'
                  : 'bg-[#FAFBF7] dark:bg-white/05 border-[#10271D]/10 dark:border-white/10 text-[#3F5A4C] dark:text-white/70 hover:bg-white'
              }`}
            >
              <div className="text-[10px] font-bold uppercase mb-1 text-[#2D6A4F] dark:text-[#8BB69E]">{stg.period}</div>
              <div className="font-bold truncate">{stg.title.split('.')[1]}</div>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AppConstruction;
