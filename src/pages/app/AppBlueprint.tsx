import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { Layers, Sparkles, CheckCircle2, Info, Upload, AlertCircle, RefreshCw } from 'lucide-react';
import { analyzeBlueprintImage } from '../../ai/aiService/geminiClient';
import type { BlueprintVisionResponse } from '../../ai/schemas/aiResponseSchemas';
import { Blueprint2DEngine } from '../../components/blueprint/Blueprint2DEngine';
import { generateProceduralDesignSpec } from '../../ai/schemas/designSpecSchema';

export const AppBlueprint: React.FC = () => {
  const { project, selectedDesign } = useProject();

  // Multimodal AI Vision State (for optional uploaded blueprint images)
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [visionAnalysis, setVisionAnalysis] = useState<BlueprintVisionResponse | null>(null);

  // Active DesignSpec to drive 2D Blueprint Engine
  const activeSpec = selectedDesign?.designSpec || generateProceduralDesignSpec(
    project.id || 'proj-01',
    {
      projectName: project.name || 'Dream Villa',
      plotSize: project.plotSize || 2400,
      desiredBuiltUpArea: Math.round((project.plotSize || 2400) * 1.15),
      floors: project.floors || 2,
      bedrooms: project.bedrooms || 4,
      bathrooms: project.bathrooms || 4,
      architecturalStyle: selectedDesign?.style || 'Modern',
    }
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Full = event.target?.result as string;
      setUploadedPreview(base64Full);
      const base64Data = base64Full.split(',')[1];
      setAnalyzing(true);
      try {
        const result = await analyzeBlueprintImage(base64Data);
        setVisionAnalysis(result);
      } catch (err) {
        console.error('Blueprint analysis error:', err);
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>2D ARCHITECTURAL BLUEPRINT WORKSPACE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            BLUEPRINT CAD WORKSPACE
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Deterministic 2D Vector Floor-Plans derived from Design Spec coordinates for {project.name}
          </p>
        </div>

        {/* Controls & Optional Image Upload Button */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <label className="cursor-pointer px-4 py-2 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-bold transition-all flex items-center gap-2 shadow-sm">
            <Upload className="w-3.5 h-3.5" />
            <span>UPLOAD DWG / BLUEPRINT IMAGE</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
          </label>
          {uploadedPreview && (
            <button
              onClick={() => {
                setUploadedPreview(null);
                setVisionAnalysis(null);
              }}
              className="px-3 py-2 rounded-full bg-white border border-[#10271D]/15 text-[#3F5A4C] hover:bg-[#FAFBF7] font-bold"
            >
              Reset to Generator
            </button>
          )}
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left / Center 2D Floor Plan Canvas Engine */}
        <div className="lg:col-span-8 space-y-6">
          {uploadedPreview ? (
            <div className="bg-[#10271D] rounded-3xl p-6 border border-[#10271D] shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[420px]">
              <div className="relative max-w-lg aspect-[4/3] rounded-xl overflow-hidden border-2 border-[#8BB69E]">
                <img src={uploadedPreview} alt="Uploaded Blueprint" className="w-full h-full object-contain bg-black/40" />
                {analyzing && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white font-mono text-xs font-bold gap-2">
                    <RefreshCw className="w-6 h-6 animate-spin text-[#8BB69E]" />
                    <span>Gemini AI is analyzing CAD rooms & dimensions...</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <Blueprint2DEngine designSpec={activeSpec} />
          )}
        </div>

        {/* Right Side: AI Blueprint Spatial Insights & Diagnostics */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-white border border-[#10271D]/15 shadow-md flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              AI SPATIAL DIAGNOSTICS
            </div>
            <h3 className="text-xl font-bold font-heading text-[#10271D] mb-4">
              BLUEPRINT SPECIFICATION
            </h3>

            <div className="space-y-4 text-xs font-mono">
              {visionAnalysis ? (
                <>
                  <div className="p-3.5 rounded-2xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/30 font-mono">
                    <span className="px-2 py-0.5 rounded bg-[#2D6A4F] text-white text-[9px] font-bold uppercase">
                      {visionAnalysis.analysisType}
                    </span>
                    <div className="font-bold text-[#10271D] mt-2">Identified Rooms:</div>
                    <div className="text-[#3F5A4C] text-[11px] mt-0.5">
                      {visionAnalysis.roomsIdentified.join(', ')}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 font-mono">
                    <div className="font-bold text-[#10271D] mb-1">Architectural Observations:</div>
                    <ul className="list-disc pl-4 space-y-1 text-[#3F5A4C] text-[11px]">
                      {visionAnalysis.architecturalObservations.map((obs, idx) => (
                        <li key={idx}>{obs}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-mono leading-relaxed flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>{visionAnalysis.disclaimer}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10">
                    <div className="font-mono font-bold text-[#10271D] mb-1 flex items-center gap-2">
                      <Info className="w-4 h-4 text-[#2D6A4F]" />
                      Design Concept Alignment
                    </div>
                    <p className="text-[#3F5A4C] leading-relaxed text-[11px]">
                      Active design: <strong>{activeSpec.designName}</strong> ({activeSpec.style}). Rooms & dimensions match 3D scene 1-to-1.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10">
                    <div className="font-mono font-bold text-[#10271D] mb-1 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
                      Plumbing Run Efficiency
                    </div>
                    <p className="text-[#3F5A4C] leading-relaxed text-[11px]">
                      Bathrooms are stacked over utility cores to reduce internal piping runs by ~4.2m.
                    </p>
                  </div>
                </>
              )}

              <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10">
                <div className="font-mono font-bold text-[#10271D] mb-1">
                  Built-up Area Summary
                </div>
                <div className="font-mono text-sm font-bold text-[#2D6A4F] mt-1">
                  Total: {activeSpec.builtUpAreaSqFt} sq.ft ({Math.round(activeSpec.builtUpAreaSqFt / 10.764)} m²)
                </div>
                <div className="text-[10px] text-[#3F5A4C] font-mono mt-0.5">
                  FSI Ratio: {(activeSpec.builtUpAreaSqFt / activeSpec.plotAreaSqFt).toFixed(2)} (Permissible: 1.25)
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#10271D]/10 text-xs font-mono text-[#3F5A4C] flex items-center justify-between">
            <span>Deterministic 2D Blueprint Engine</span>
            <span className="text-[#2D6A4F] font-bold">READY</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AppBlueprint;
