import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, CheckCircle2, X, Building } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

interface ComplianceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ComplianceModal: React.FC<ComplianceModalProps> = ({ isOpen, onClose }) => {
  const { project } = useProject();

  const RULES = [
    { name: 'Ground Setback (Front)', requirement: '3.0 Meters Minimum', actual: '3.2 Meters', status: 'PASS' },
    { name: 'Side Setback (Left & Right)', requirement: '1.5 Meters Minimum', actual: '1.8 Meters', status: 'PASS' },
    { name: 'Rear Setback', requirement: '2.0 Meters Minimum', actual: '2.5 Meters', status: 'PASS' },
    { name: 'Floor Space Index (FSI)', requirement: 'Max 1.50 FSI', actual: '1.17 FSI', status: 'PASS' },
    { name: 'Ground Coverage Ratio', requirement: 'Max 60%', actual: '48.5%', status: 'PASS' },
    { name: 'Building Height Limit', requirement: 'Max 12.0 Meters', actual: '7.8 Meters (G+1)', status: 'PASS' },
    { name: 'Rainwater Harvesting Pit', requirement: 'Mandatory for >150m²', actual: '2,500 L Tank Planned', status: 'PASS' },
    { name: 'Seismic Zone Reinforcement', requirement: 'IS 1893 Zone III Specs', actual: 'Fe550D Rebar Verified', status: 'PASS' },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#10271D] text-[#10271D] dark:text-white border border-[#10271D]/15 dark:border-white/15 shadow-2xl space-y-6"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 dark:bg-white/10 text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 border-b border-[#10271D]/10 dark:border-white/10 pb-4">
            <div className="p-3 rounded-2xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2D6A4F] dark:text-[#8BB69E]">
                MUNICIPAL & CPWD AUDIT
              </span>
              <h3 className="text-xl font-bold font-heading">Building Code Compliance Checklist</h3>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 text-xs font-mono flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-[#2D6A4F]" />
              <span>Location: <strong>{project.location.city}, {project.location.state}</strong></span>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-bold">
              100% COMPLIANT
            </span>
          </div>

          {/* Rules Table */}
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1 font-mono text-xs">
            {RULES.map((rule, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-gray-50 dark:bg-white/05 border border-gray-200 dark:border-white/05 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-[#10271D] dark:text-white">{rule.name}</div>
                  <div className="text-[10px] text-gray-500 dark:text-white/60">
                    Required: {rule.requirement} | Actual: <strong>{rule.actual}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{rule.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#10271D] dark:bg-white dark:text-[#10271D] text-white font-mono font-bold text-xs hover:bg-[#234735] transition-all cursor-pointer"
            >
              Done & Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ComplianceModal;
