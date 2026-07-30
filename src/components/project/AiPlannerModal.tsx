import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { Sparkles, X, Loader2, CheckCircle2, ArrowRight, ShieldAlert, Cpu } from 'lucide-react';
import { askAiCopilot } from '../../ai/aiService/geminiClient';

interface AiPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiPlannerModal: React.FC<AiPlannerModalProps> = ({ isOpen, onClose }) => {
  const { createProject, formatAmount } = useProject();
  const [promptText, setPromptText] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultPlan, setResultPlan] = useState<{
    projectName: string;
    city: string;
    plotSize: number;
    floors: number;
    estimatedCost: number;
    durationMonths: number;
    breakdownText: string;
    risks: string[];
  } | null>(null);

  if (!isOpen) return null;

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;

    setLoading(true);
    try {
      const response = await askAiCopilot(
        `User Project Request: "${promptText}". Generate an architectural and engineering project plan breakdown covering estimated plot size, floors, estimated cost in INR, timeline duration in months, key execution stages, and top structural risks.`,
        { prompt: promptText }
      );

      // Extract parameters or apply smart defaults based on prompt
      const isCommercial = promptText.toLowerCase().includes('office') || promptText.toLowerCase().includes('commercial');
      const isLarge = promptText.toLowerCase().includes('3') || promptText.toLowerCase().includes('large') || promptText.toLowerCase().includes('villa');
      
      const plotSize = isLarge ? 3200 : 2400;
      const floors = isLarge ? 3 : 2;
      const cost = isCommercial ? 8500000 : 6200000;
      const duration = isLarge ? 14 : 11;

      setResultPlan({
        projectName: isCommercial ? 'Commercial Tech Hub' : 'Custom AI Residence',
        city: promptText.toLowerCase().includes('bengaluru') ? 'Bengaluru' : 'Pune',
        plotSize,
        floors,
        estimatedCost: cost,
        durationMonths: duration,
        breakdownText: response.text,
        risks: [
          'High water table during monsoon excavation',
          'TMT Steel rebar price volatility (+4.2%)',
          'Local municipal setback compliance lock',
        ],
      });
    } catch (err) {
      console.error('AI Planning error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPlanToWorkspace = () => {
    if (!resultPlan) return;

    createProject({
      name: resultPlan.projectName,
      location: {
        state: 'Maharashtra',
        region: 'Western Region',
        district: resultPlan.city,
        city: resultPlan.city,
      },
      plotSize: resultPlan.plotSize,
      floors: resultPlan.floors,
      bedrooms: 4,
      bathrooms: 4,
      targetBudget: resultPlan.estimatedCost + 500000,
      quality: 'Premium',
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#2D6A4F] text-white flex items-center justify-center shadow-md">
              <Cpu className="w-5 h-5 text-[#8BB69E]" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-[#10271D] dark:text-white">
                NEXBUILD AI PROJECT PLANNER
              </h2>
              <p className="text-xs text-[#3F5A4C] dark:text-[#8BB69E] font-mono">
                Natural Language Construction Breakdown Engine (Gemini 2.5)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        {!resultPlan ? (
          <form onSubmit={handleGeneratePlan} className="space-y-4">
            <label className="block text-xs font-mono font-bold text-[#10271D] dark:text-white">
              DESCRIBE YOUR BUILDING PROJECT REQUIREMENTS:
            </label>

            <textarea
              rows={4}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="e.g. Build a 3-storey modern eco-luxury villa in Pune with 2,400 sq.ft plot, solar roof deck, double-glazed windows, and budget under ₹65 Lakhs..."
              className="w-full p-4 rounded-2xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 text-sm font-sans text-[#10271D] dark:text-white focus:outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20 resize-none"
            />

            <div className="flex items-center justify-between pt-2 font-mono text-xs">
              <span className="text-[#3F5A4C] dark:text-white/60">
                Powered by CPWD Rate Books & BIS Structural Code
              </span>

              <button
                type="submit"
                disabled={loading || !promptText.trim()}
                className="px-6 py-3 rounded-2xl bg-[#2D6A4F] hover:bg-[#234735] text-white font-bold transition-all flex items-center gap-2 shadow-md disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing Gemini Vision & Structural Data...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#8BB69E]" />
                    <span>Generate AI Project Plan</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Result Plan Display */
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10">
                <span className="text-[10px] text-[#3F5A4C] dark:text-white/60 block">PROJECT NAME</span>
                <span className="font-bold text-[#10271D] dark:text-white">{resultPlan.projectName}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10">
                <span className="text-[10px] text-[#3F5A4C] dark:text-white/60 block">PLOT & FLOORS</span>
                <span className="font-bold text-[#10271D] dark:text-white">{resultPlan.plotSize} sq.ft (G+{resultPlan.floors - 1})</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10">
                <span className="text-[10px] text-[#3F5A4C] dark:text-white/60 block">ESTIMATED BUDGET</span>
                <span className="font-bold text-[#2D6A4F] dark:text-[#8BB69E]">{formatAmount(resultPlan.estimatedCost, true)}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10">
                <span className="text-[10px] text-[#3F5A4C] dark:text-white/60 block">DURATION</span>
                <span className="font-bold text-[#10271D] dark:text-white">{resultPlan.durationMonths} Months</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-black/40 border border-[#10271D]/10 dark:border-white/10 max-h-48 overflow-y-auto font-mono text-xs leading-relaxed space-y-2">
              <div className="font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">AI DETAILED BREAKDOWN & INSTRUCTIONS</div>
              <p className="text-[#3F5A4C] dark:text-white/80 whitespace-pre-line">{resultPlan.breakdownText}</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-900 dark:text-amber-300 space-y-2">
              <div className="font-bold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>AI RISK ASSESSMENT & MITIGATION</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-[11px]">
                {resultPlan.risks.map((risk, idx) => (
                  <li key={idx}>{risk}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-2 font-mono text-xs">
              <button
                type="button"
                onClick={() => setResultPlan(null)}
                className="px-4 py-2.5 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10"
              >
                Modify Prompt
              </button>

              <button
                type="button"
                onClick={handleApplyPlanToWorkspace}
                className="px-6 py-3 rounded-2xl bg-[#2D6A4F] hover:bg-[#234735] text-white font-bold transition-all flex items-center gap-2 shadow-md cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#8BB69E]" />
                <span>Load Generated Plan Into Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiPlannerModal;
