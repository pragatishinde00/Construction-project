import React, { useState } from 'react';
import { Camera, ShieldAlert, Clock } from 'lucide-react';

interface SiteLog {
  date: string;
  stage: string;
  completion: number;
  status: 'Normal' | 'Anomaly Flagged';
  notes: string;
  image?: string;
}

const SAMPLE_LOGS: SiteLog[] = [
  { date: '2026-07-28', stage: 'RCC Slab Casting Floor 1', completion: 34, status: 'Normal', notes: 'M25 concrete poured successfully. 12 cube test samples taken.' },
  { date: '2026-07-24', stage: 'First Floor Column Reinforcement', completion: 28, status: 'Anomaly Flagged', notes: 'AI Fraud Detection: Rebar delivered (4.2 Tons) mismatched invoice quantity (5.0 Tons). Flagged for review.' },
  { date: '2026-07-20', stage: 'Ground Floor Plinth Masonry', completion: 22, status: 'Normal', notes: 'AAC block masonry completed up to lintel level.' },
];

export const AppProgressTracker: React.FC = () => {
  const [logs] = useState<SiteLog[]>(SAMPLE_LOGS);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Camera className="w-3.5 h-3.5" />
            <span>MODULE 17 & 18 — PROGRESS & FRAUD DETECTION</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            SITE PROGRESS & AI FRAUD RADAR
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Real-time daily site logs, photo verification & computer vision material theft/fraud detection
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-md flex items-center gap-2 transition-all cursor-pointer">
            <Camera className="w-4 h-4" />
            <span>Log Daily Site Photo</span>
          </button>
        </div>
      </div>

      {/* Progress Overview Banner */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          
          <div>
            <span className="text-[10px] font-mono font-bold text-[#3F5A4C] uppercase">OVERALL PROJECT COMPLETION</span>
            <div className="text-4xl font-black font-mono text-[#2D6A4F] mt-1">34%</div>
            <div className="text-xs font-mono text-[#3F5A4C] mt-1">Stage 3 of 6 (Structure)</div>
          </div>

          <div>
            <span className="text-[10px] font-mono font-bold text-[#3F5A4C] uppercase">DELAY PREDICTION</span>
            <div className="text-xl font-bold font-mono text-[#10271D] mt-1 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>ON SCHEDULE</span>
            </div>
            <div className="text-[10px] font-mono text-emerald-700 mt-1 font-semibold">Weather Forecast Clear</div>
          </div>

          <div>
            <span className="text-[10px] font-mono font-bold text-[#3F5A4C] uppercase">AI FRAUD RADAR STATUS</span>
            <div className="text-xl font-bold font-mono text-amber-700 mt-1 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>1 ANOMALY FLAGGED</span>
            </div>
            <div className="text-[10px] font-mono text-amber-800 mt-1 font-semibold">Material Delivery Mismatch</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 text-right font-mono">
            <span className="text-[10px] text-[#3F5A4C] block uppercase">PHOTOS VERIFIED</span>
            <span className="text-lg font-bold text-[#10271D]">24 Site Uploads</span>
          </div>

        </div>
      </div>

      {/* Daily Site Logs & Fraud Alerts Table */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-md space-y-4 font-mono text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-[#10271D]/10">
          <h3 className="text-base font-bold font-heading text-[#10271D]">
            RECENT DAILY SITE LOGS & COMPUTER VISION SCANS
          </h3>
          <span className="text-[10px] text-[#2D6A4F] font-bold">AUTOMATED FRAUD AUDIT</span>
        </div>

        <div className="space-y-3">
          {logs.map((log, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                log.status === 'Anomaly Flagged'
                  ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                  : 'bg-[#FAFBF7] border-[#10271D]/10 text-[#10271D]'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#3F5A4C]">{log.date}</span>
                  <span>•</span>
                  <span className="font-bold font-heading text-sm text-[#10271D]">{log.stage}</span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    log.status === 'Anomaly Flagged' ? 'bg-amber-200 text-amber-900' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {log.status}
                  </span>
                </div>
                <p className="text-xs text-[#3F5A4C]">{log.notes}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <span className="text-[10px] text-[#3F5A4C] block">Completion</span>
                  <span className="font-bold text-[#2D6A4F] text-sm">{log.completion}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AppProgressTracker;
