import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { Folder, FileText, Download, Upload } from 'lucide-react';

interface DocItem {
  title: string;
  category: 'Blueprint' | 'BOQ & Invoices' | 'Legal & Permits' | 'Structural Certificate';
  date: string;
  size: string;
  format: string;
}

const SAMPLE_DOCS: DocItem[] = [
  { title: 'Ground Floor 2D Vector CAD Blueprint.dwg', category: 'Blueprint', date: '2026-07-29', size: '4.8 MB', format: 'DWG / PDF' },
  { title: 'NexBuild AI Itemized BOQ & Cost Breakdown.pdf', category: 'BOQ & Invoices', date: '2026-07-28', size: '1.2 MB', format: 'PDF' },
  { title: 'IS 456 RCC Structural Stability Certificate.pdf', category: 'Structural Certificate', date: '2026-07-27', size: '850 KB', format: 'PDF' },
  { title: 'Municipal Corporation Building Sanction Approval.pdf', category: 'Legal & Permits', date: '2026-07-25', size: '2.4 MB', format: 'PDF' },
];

export const AppDocuments: React.FC = () => {
  const { project } = useProject();

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Folder className="w-3.5 h-3.5" />
            <span>MODULE 19 — CLOUD DOCUMENT VAULT</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            DOCUMENT & BOQ CENTER
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Encrypted storage for blueprints, invoices, contracts, BOQ spreadsheets & municipal permits
          </p>
        </div>

        <button className="px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-md flex items-center gap-2 transition-all cursor-pointer">
          <Upload className="w-3.5 h-3.5" />
          <span>Upload New Document</span>
        </button>
      </div>

      {/* Document Storage Table */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-xl font-mono text-xs">
        <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10">
          <h3 className="text-base font-bold font-heading text-[#10271D]">
            PROJECT DOCUMENT VAULT ({project.name})
          </h3>
          <span className="text-[#2D6A4F] font-bold">256-BIT ENCRYPTED</span>
        </div>

        <div className="divide-y divide-[#10271D]/10 mt-2">
          {SAMPLE_DOCS.map((doc, idx) => (
            <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBF7] px-3 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 flex items-center justify-center text-[#2D6A4F] shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#10271D] text-sm">{doc.title}</div>
                  <div className="text-[10px] text-[#3F5A4C]">{doc.category} • {doc.date} • {doc.size}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <button className="px-3.5 py-1.5 rounded-full bg-[#10271D] hover:bg-[#234735] text-white font-bold text-[11px] flex items-center gap-1.5 transition-all cursor-pointer">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppDocuments;
