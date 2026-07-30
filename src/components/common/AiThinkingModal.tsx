import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, Cpu } from 'lucide-react';

interface Step {
  id: number;
  label: string;
  sublabel: string;
  icon: string;
}

const STEPS: Step[] = [
  { id: 1, label: 'Reading Blueprint CAD Model...', sublabel: 'Extracting room dimensions, wall boundaries & structural vectors', icon: '📐' },
  { id: 2, label: 'Calculating Material BOQ Quantities...', sublabel: 'Determining Fe550D steel rebar, M25 concrete & AAC block counts', icon: '🧱' },
  { id: 3, label: 'Predicting Construction Cost & Market Rates...', sublabel: 'Synthesizing regional market rates & vendor quote databases', icon: '💰' },
  { id: 4, label: 'Planning Phased Timeline Gantt Schedule...', sublabel: 'Synthesizing critical path method & milestone dependencies', icon: '📅' },
  { id: 5, label: 'Optimizing Value Engineering & Structural Safety...', sublabel: 'Evaluating IS 456 load factors & carbon emission benchmarks', icon: '🤖' },
];

interface AiThinkingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

export const AiThinkingModal: React.FC<AiThinkingModalProps> = ({ isOpen, onComplete }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStepIdx(0);
      setProgress(0);
      return;
    }

    const stepInterval = setInterval(() => {
      setCurrentStepIdx((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          setTimeout(() => {
            onComplete();
          }, 800);
          return prev;
        }
      });
    }, 1200);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          return Math.min(100, prev + 2);
        }
        return 100;
      });
    }, 60);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-lg p-8 rounded-3xl bg-[#10271D] border border-white/20 text-white shadow-2xl space-y-6 overflow-hidden"
        >
          {/* Ambient Glowing Rings */}
          <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-[#2D6A4F]/40 blur-3xl animate-pulse" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-emerald-500/20 blur-3xl animate-pulse" />

          {/* Header */}
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-[#2D6A4F] border border-[#8BB69E]/40 flex items-center justify-center text-white shadow-lg animate-bounce">
              <Sparkles className="w-6 h-6 text-[#8BB69E]" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8BB69E] px-2.5 py-0.5 rounded bg-white/10 border border-white/15">
                NEXBUILD AI SYNTHESIS ENGINE
              </span>
              <h2 className="text-xl font-bold font-heading text-white">GENERATING CONSTRUCTION PLAN</h2>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="space-y-2 font-mono text-xs relative z-10">
            <div className="flex justify-between font-bold">
              <span className="text-[#8BB69E] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 animate-spin" />
                NEURAL SYNTHESIS IN PROGRESS...
              </span>
              <span className="text-white">{progress}%</span>
            </div>
            <div className="h-3 w-full bg-black/60 rounded-full p-0.5 border border-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#2D6A4F] to-[#8BB69E] rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Step Sequence Checklist */}
          <div className="space-y-3 relative z-10 pt-2 font-mono text-xs">
            {STEPS.map((step, idx) => {
              const isFinished = idx < currentStepIdx || progress === 100;
              const isCurrent = idx === currentStepIdx && progress < 100;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                    isCurrent
                      ? 'bg-[#2D6A4F]/30 border-[#8BB69E] shadow-md'
                      : isFinished
                      ? 'bg-black/30 border-emerald-500/30 text-emerald-300'
                      : 'bg-black/10 border-white/5 opacity-40'
                  }`}
                >
                  <span className="text-lg">{step.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold flex items-center justify-between">
                      <span className={isCurrent ? 'text-white' : isFinished ? 'text-emerald-300' : 'text-gray-400'}>
                        {step.label}
                      </span>
                      {isFinished && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </div>
                    {isCurrent && (
                      <p className="text-[10px] text-white/70 mt-0.5 font-normal leading-tight">
                        {step.sublabel}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Completion Footer */}
          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center pt-2 font-mono text-xs font-bold text-emerald-400 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>PROJECT COMPLETE & TELEMETRY READY</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AiThinkingModal;
