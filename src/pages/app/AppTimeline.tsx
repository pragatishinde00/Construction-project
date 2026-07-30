import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { motion, Reorder } from 'framer-motion';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  GripVertical,
  Plus,
  Minus,
  CloudRain,
} from 'lucide-react';

interface StageItem {
  id: string;
  num: string;
  name: string;
  weeks: number;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  isCriticalPath: boolean;
  detail: string;
}

export const AppTimeline: React.FC = () => {
  const { project, durationMonths } = useProject();
  const totalWeeksEstimated = Math.round(durationMonths * 4.33);

  // Initialize dynamic stages scaled to total durationWeeksEstimated
  const [stages, setStages] = useState<StageItem[]>([
    {
      id: 'stg-1',
      num: '01',
      name: 'PLANNING & MUNICIPAL CLEARANCE',
      weeks: Math.max(2, Math.round(totalWeeksEstimated * 0.1)),
      status: 'Completed',
      isCriticalPath: false,
      detail: `Architectural CAD ingestion, NBC setback clearance, and BIS structural calculation lock for ${project.location.city}.`,
    },
    {
      id: 'stg-2',
      num: '02',
      name: 'SITE EXCAVATION & RCC FOOTINGS',
      weeks: Math.max(3, Math.round(totalWeeksEstimated * 0.15)),
      status: 'Completed',
      isCriticalPath: true,
      detail: `Sub-grade soil compaction, M25 concrete pour for ${project.plotSize} sq.ft footprint, and foundation rebar cages.`,
    },
    {
      id: 'stg-3',
      num: '03',
      name: 'RCC COLUMNS & SLAB ERECTION',
      weeks: Math.max(6, Math.round(totalWeeksEstimated * 0.3)),
      status: 'In Progress',
      isCriticalPath: true,
      detail: `Fe550D TMT rebar column tying, ground & upper floor monolithic slab casting for G+${project.floors - 1} structure.`,
    },
    {
      id: 'stg-4',
      num: '04',
      name: 'FLY-ASH MASONRY & ROOF CANTILEVER',
      weeks: Math.max(3, Math.round(totalWeeksEstimated * 0.15)),
      status: 'Upcoming',
      isCriticalPath: false,
      detail: 'Eco-friendly fly-ash block wall infill, parapet waterproofing, lintel beams, and roof deck thermal insulation.',
    },
    {
      id: 'stg-5',
      num: '05',
      name: 'MEP PLUMBING & ELECTRICAL CONDUITS',
      weeks: Math.max(4, Math.round(totalWeeksEstimated * 0.15)),
      status: 'Upcoming',
      isCriticalPath: true,
      detail: 'CPVC pressure test piping, Concealed conduit wiring, switchgear distribution panels, and wet shaft chases.',
    },
    {
      id: 'stg-6',
      num: '06',
      name: 'FACADE GLAZING & INTERIOR FINISHING',
      weeks: Math.max(4, Math.round(totalWeeksEstimated * 0.12)),
      status: 'Upcoming',
      isCriticalPath: false,
      detail: 'Low-E double-glazed UPVC window fitting, vitrified tile flooring, interior POP rendering, and wood louvers.',
    },
    {
      id: 'stg-7',
      num: '07',
      name: 'QUALITY AUDIT & FINAL HANDOVER',
      weeks: Math.max(1, Math.round(totalWeeksEstimated * 0.03)),
      status: 'Upcoming',
      isCriticalPath: true,
      detail: 'IS 456 compliance inspection, air leakage testing, snag list resolution, and client key handover.',
    },
  ]);

  const [monsoonBuffer, setMonsoonBuffer] = useState(false);

  // Compute total duration live from stages
  const currentTotalWeeks = stages.reduce((acc, s) => acc + s.weeks, 0) + (monsoonBuffer ? 3 : 0);
  const currentTotalMonths = (currentTotalWeeks / 4.33).toFixed(1);

  const updateStageWeeks = (id: string, delta: number) => {
    setStages((prev) =>
      prev.map((s) => (s.id === id ? { ...s, weeks: Math.max(1, s.weeks + delta) } : s))
    );
  };

  const toggleStageStatus = (id: string) => {
    const order: ('Completed' | 'In Progress' | 'Upcoming')[] = ['Upcoming', 'In Progress', 'Completed'];
    setStages((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextIdx = (order.indexOf(s.status) + 1) % order.length;
          return { ...s, status: order[nextIdx] };
        }
        return s;
      })
    );
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D] dark:text-[#F0F4F2]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10 dark:border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>INTERACTIVE CRITICAL PATH GANTT ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] dark:text-white tracking-tight">
            CONSTRUCTION TIMELINE & GANTT PLANNER
          </h1>
          <p className="text-xs text-[#3F5A4C] dark:text-white/80 font-mono font-semibold mt-1">
            Dynamic Gantt chart reordering & milestone duration planning for {project.name} ({project.plotSize} sq.ft, {project.floors} Floors)
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Monsoon Weather Toggle */}
          <button
            onClick={() => setMonsoonBuffer(!monsoonBuffer)}
            className={`px-4 py-2.5 rounded-2xl border text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
              monsoonBuffer
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white dark:bg-[#10271D] text-[#3F5A4C] dark:text-white border-[#10271D]/15 dark:border-white/15 hover:bg-[#FAFBF7]'
            }`}
          >
            <CloudRain className="w-4 h-4" />
            <span>{monsoonBuffer ? '+3 Wks Monsoon Buffer Added' : 'Add Monsoon Buffer'}</span>
          </button>

          <div className="bg-[#10271D] dark:bg-white dark:text-[#10271D] text-white px-5 py-3 rounded-2xl flex items-center gap-3 font-mono shrink-0 shadow-md">
            <Clock className="w-5 h-5 text-[#8BB69E] dark:text-[#2D6A4F]" />
            <div>
              <div className="text-[10px] uppercase text-[#8BB69E] dark:text-[#2D6A4F]">TOTAL TIMELINE</div>
              <div className="text-xl font-black">{currentTotalMonths} Months ({currentTotalWeeks} Wks)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Drag-and-Drop Reorderable Gantt Chart */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#10271D]/10 dark:border-white/10">
          <div>
            <div className="text-[10px] font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase tracking-wider">
              INTERACTIVE GANTT TIMELINE
            </div>
            <h3 className="text-lg font-bold font-heading text-[#10271D] dark:text-white">
              Drag Stages to Reorder • Adjust Duration Weeks
            </h3>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-[#3F5A4C] dark:text-white/80">
            <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Completed
            </span>
            <span className="flex items-center gap-1.5 font-bold text-[#10271D] dark:text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10271D] dark:bg-white" /> In Progress
            </span>
            <span className="flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" /> Critical Path
            </span>
          </div>
        </div>

        {/* Reorderable Stage List */}
        <Reorder.Group axis="y" values={stages} onReorder={setStages} className="space-y-3">
          {stages.map((stg, idx) => {
            const widthPercent = Math.min(100, Math.max(12, (stg.weeks / currentTotalWeeks) * 100));
            return (
              <Reorder.Item
                key={stg.id}
                value={stg}
                className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10 hover:border-[#2D6A4F] dark:hover:border-[#8BB69E] transition-all space-y-3 cursor-grab active:cursor-grabbing select-none"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <GripVertical className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="font-mono font-bold text-xs text-[#2D6A4F] dark:text-[#8BB69E]">STAGE {idx + 1}</span>
                    <h4 className="font-heading font-bold text-sm text-[#10271D] dark:text-white">{stg.name}</h4>
                    {stg.isCriticalPath && (
                      <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 font-mono text-[9px] font-bold">
                        CRITICAL PATH
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 font-mono text-xs">
                    {/* Status Button Toggle */}
                    <button
                      onClick={() => toggleStageStatus(stg.id)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                        stg.status === 'Completed'
                          ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300'
                          : stg.status === 'In Progress'
                          ? 'bg-[#10271D] dark:bg-white text-white dark:text-[#10271D]'
                          : 'bg-white dark:bg-white/10 border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/80'
                      }`}
                    >
                      {stg.status}
                    </button>

                    {/* Weeks Duration Adjuster */}
                    <div className="flex items-center gap-1.5 bg-white dark:bg-white/10 border border-[#10271D]/15 dark:border-white/15 rounded-xl px-2 py-1 font-bold">
                      <button
                        onClick={() => updateStageWeeks(stg.id, -1)}
                        className="p-0.5 hover:bg-gray-100 dark:hover:bg-white/20 rounded text-gray-600 dark:text-white"
                        title="Reduce Duration"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-1 text-xs text-[#10271D] dark:text-white">{stg.weeks} Wks</span>
                      <button
                        onClick={() => updateStageWeeks(stg.id, 1)}
                        className="p-0.5 hover:bg-gray-100 dark:hover:bg-white/20 rounded text-gray-600 dark:text-white"
                        title="Increase Duration"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Stage Detail Description */}
                <p className="text-xs text-[#3F5A4C] dark:text-white/80 font-mono leading-relaxed pl-7">
                  {stg.detail}
                </p>

                {/* Visual Gantt Duration Bar */}
                <div className="pl-7 pt-1">
                  <div className="h-3 w-full bg-gray-200/80 dark:bg-white/10 rounded-full overflow-hidden relative">
                    <motion.div
                      layout
                      className={`h-full rounded-full ${
                        stg.status === 'Completed'
                          ? 'bg-emerald-600 dark:bg-emerald-400'
                          : stg.status === 'In Progress'
                          ? 'bg-[#10271D] dark:bg-white'
                          : 'bg-[#2D6A4F]/60 dark:bg-[#8BB69E]/60'
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                </div>
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      </div>

      {/* AI Timeline Intelligence Panel */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#10271D] text-white border border-[#10271D] shadow-xl">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#8BB69E] uppercase">CRITICAL PATH DIAGNOSTICS</span>
            <h3 className="text-xl font-bold font-heading text-white mt-1">
              AI TIMELINE INTELLIGENCE
            </h3>
          </div>
          <ShieldCheck className="w-5 h-5 text-[#8BB69E]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
          <div className="p-5 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-xs font-mono font-bold text-[#8BB69E] mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>LARGEST SCHEDULE DRIVER</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed font-normal">
              Your RCC structure & slab phase is the primary critical path driver ({stages[2]?.weeks || 6} weeks). Ensure rebar supply is pre-booked 14 days prior in {project.location.city}.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-xs font-mono font-bold text-[#8BB69E] mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>EARLY PROCUREMENT GAIN</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed font-normal">
              Ordering structural TMT steel 10 days earlier cuts expected crew idle time, shaving up to 2.5 weeks off overall delivery.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-xs font-mono font-bold text-amber-400 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>MONSOON BUFFER WARNING</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed font-normal">
              Regional forecasting for {project.location.state} recommends introducing a 2-week curing buffer before exterior rendering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppTimeline;
