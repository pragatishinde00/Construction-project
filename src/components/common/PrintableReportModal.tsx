import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X, FileText } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

interface PrintableReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintableReportModal: React.FC<PrintableReportModalProps> = ({ isOpen, onClose }) => {
  const { project, estimatedCost, materials, recommendations, formatAmount } = useProject();

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl my-8 p-6 sm:p-10 rounded-3xl bg-white text-[#10271D] border border-gray-200 shadow-2xl space-y-6"
        >
          {/* Header Controls (Hidden on Print) */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-200 print:hidden">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#2D6A4F]" />
              <span className="font-mono font-bold text-xs uppercase">NEXBUILD AI EXECUTIVE REPORT</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="px-5 py-2 rounded-full bg-[#10271D] text-white font-mono font-bold text-xs flex items-center gap-2 hover:bg-[#234735] transition-all cursor-pointer shadow-md"
              >
                <Printer className="w-4 h-4 text-[#8BB69E]" />
                <span>Print / Save as PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Report Content */}
          <div className="space-y-6 print:p-0">
            {/* Report Header */}
            <div className="flex items-center justify-between border-b-2 border-[#10271D] pb-4">
              <div>
                <div className="text-2xl font-black font-heading tracking-tight text-[#10271D]">
                  NEXBUILD AI
                </div>
                <div className="text-xs font-mono font-semibold text-[#2D6A4F]">
                  AI Construction Intelligence Platform • Executive Estimate Report
                </div>
              </div>
              <div className="text-right font-mono text-xs">
                <div className="font-bold">DATE: {new Date().toLocaleDateString()}</div>
                <div className="text-gray-500">REF: {project.id.toUpperCase()}</div>
              </div>
            </div>

            {/* Project Overview Box */}
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
              <div>
                <div className="text-gray-500 text-[10px]">PROJECT NAME</div>
                <div className="font-bold text-[#10271D]">{project.name}</div>
              </div>

              <div>
                <div className="text-gray-500 text-[10px]">LOCATION</div>
                <div className="font-bold text-[#10271D]">{project.location.city}, {project.location.state}</div>
              </div>

              <div>
                <div className="text-gray-500 text-[10px]">PLOT / BUILT-UP</div>
                <div className="font-bold text-[#10271D]">{project.plotSize} sq.ft ({project.floors} Floors)</div>
              </div>

              <div>
                <div className="text-gray-500 text-[10px]">TOTAL ESTIMATE</div>
                <div className="font-black text-[#2D6A4F] text-sm">{formatAmount(estimatedCost)}</div>
              </div>
            </div>

            {/* Bill of Quantities Summary Table */}
            <div>
              <h4 className="font-heading font-bold text-sm text-[#10271D] mb-3 uppercase tracking-wider">
                1. Bill of Quantities (BOQ) Summary
              </h4>
              <table className="w-full text-left font-mono text-xs border border-gray-200">
                <thead>
                  <tr className="bg-[#10271D] text-white">
                    <th className="p-2.5">Item / Material</th>
                    <th className="p-2.5">Category</th>
                    <th className="p-2.5">Quantity</th>
                    <th className="p-2.5 text-right">Unit Price</th>
                    <th className="p-2.5 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {materials.map((m) => (
                    <tr key={m.id} className="hover:bg-gray-50">
                      <td className="p-2.5 font-bold">{m.name}</td>
                      <td className="p-2.5 text-gray-600">{m.category}</td>
                      <td className="p-2.5">{m.qty} {m.unit}</td>
                      <td className="p-2.5 text-right">{formatAmount(m.unitPrice)}</td>
                      <td className="p-2.5 text-right font-bold">{formatAmount(m.qty * m.unitPrice)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Value Engineering AI Savings */}
            <div>
              <h4 className="font-heading font-bold text-sm text-[#10271D] mb-3 uppercase tracking-wider">
                2. AI Value Engineering Optimizations
              </h4>
              <div className="space-y-2 font-mono text-xs">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="p-3 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-between">
                    <div>
                      <div className="font-bold">{rec.title}</div>
                      <div className="text-gray-600 text-[10px]">{rec.description}</div>
                    </div>
                    <span className="font-bold text-[#2D6A4F]">{rec.impact}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signature & Disclaimer Footer */}
            <div className="pt-6 border-t border-gray-200 flex items-center justify-between text-xs font-mono text-gray-500">
              <div>
                <div>Generated by NexBuild AI Intelligence Platform</div>
                <div className="text-[10px]">Compliant with IS 456 & CPWD Schedule of Rates</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-[#10271D]">AUTHORIZED STAMP</div>
                <div className="text-[10px]">NexBuild AI Verification Engine</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PrintableReportModal;
