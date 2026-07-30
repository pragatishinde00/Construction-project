import React from 'react';
import { Link } from 'react-router-dom';
import { useProject } from '../../context/ProjectContext';
import {
  Sparkles,
  Hammer,
  Activity,
  Compass,
  ArrowRight,
} from 'lucide-react';

// Import villa frame assets
const frameModules = import.meta.glob<string>('../../components/asset/frames/*.png', { eager: true, import: 'default' });
const frameUrls = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/frame-(\d+)/)?.[1] || '0', 10);
    const numB = parseInt(b.match(/frame-(\d+)/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map((key) => frameModules[key]);

const JOURNEY_PHASES = [
  { name: 'Planning', status: 'completed' },
  { name: 'Foundation', status: 'completed' },
  { name: 'Structure', status: 'current' },
  { name: 'Roof', status: 'upcoming' },
  { name: 'Interior', status: 'upcoming' },
  { name: 'Completion', status: 'upcoming' },
];

export const AppOverview: React.FC = () => {
  const { project, estimatedCost, durationMonths, confidenceResult, appliedSavings, materials, recommendations, baseCost, formatAmount, formatArea, tasks, team } = useProject();

  const buffer = Math.max(0, project.targetBudget - estimatedCost);
  const heroVillaImage = frameUrls[49] || frameUrls[0];

  // Dynamically computed metrics for layout presentation
  const plotWidthMeters = (Math.sqrt(project.plotSize * 0.67) * 0.3048).toFixed(1);
  const plotDepthMeters = ((project.plotSize / Math.sqrt(project.plotSize * 0.67)) * 0.3048).toFixed(1);
  const builtUpAreaSqFt = Math.round(project.plotSize * project.floors * 0.85);
  const builtUpAreaSqM = Math.round(builtUpAreaSqFt * 0.092903);

  // Dynamic Health Index calculation based on active project state
  const budgetHealth = Math.min(100, Math.max(60, Math.round(85 + (buffer / project.targetBudget) * 30)));
  const timelineHealth = Math.min(100, Math.max(60, Math.round(95 - (durationMonths > 12 ? (durationMonths - 12) * 2 : 0))));
  const materialsOptHealth = Math.min(100, Math.max(60, Math.round(75 + (appliedSavings / Math.max(1, baseCost)) * 200)));
  const structuralHealth = Math.min(100, Math.max(70, Math.round(confidenceResult.score * 0.95)));
  const overallHealthIndex = Math.round((budgetHealth + timelineHealth + materialsOptHealth + structuralHealth) / 4);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* 1. GREETING & COMMAND CENTRE HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10 dark:border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>PROJECT COMMAND CENTRE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-heading text-[#10271D] dark:text-white tracking-tight">
            GOOD MORNING. <br />
            <span className="text-[#2D6A4F] dark:text-[#8BB69E]">YOUR {project.name.toUpperCase()} IS READY TO PLAN.</span>
          </h1>
          <p className="text-xs text-[#3F5A4C] dark:text-white/80 font-mono font-semibold mt-1">
            {project.location.city}, {project.location.district}, {project.location.state} • {project.floors} Floors (G+{(project.floors - 1)}) • {project.bedrooms} Bedrooms • {project.quality} Grade Specification
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/app/project"
            className="px-4 py-2.5 rounded-full bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 text-[#10271D] dark:text-white font-mono font-bold text-xs shadow-xs transition-all"
          >
            Edit Parameters
          </Link>
          <Link
            to="/app/optimizer"
            className="px-5 py-2.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-md flex items-center gap-2 transition-all hover:scale-105"
          >
            <Sparkles className="w-4 h-4 text-[#8BB69E]" />
            <span>Run AI Optimizer</span>
          </Link>
        </div>
      </div>

      {/* 2. THE CENTRAL VILLA MODEL CANVAS */}
      <div className="relative rounded-3xl bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 shadow-xl overflow-hidden p-6 sm:p-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Villa Model Presentation Image Frame */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#FAFBF7] dark:bg-black/40 border border-[#10271D]/10 dark:border-white/10">
            <img
              src={heroVillaImage}
              alt="Project Live Model"
              className="w-full h-full object-cover"
            />

            {/* Overlay Gradient Wash */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#10271D]/70 via-transparent to-transparent pointer-events-none" />

            {/* Floating Dimension Markers */}
            <div className="absolute top-4 left-4 bg-white/95 dark:bg-[#10271D]/90 border border-[#10271D]/10 dark:border-white/15 px-3.5 py-1.5 rounded-xl backdrop-blur-md text-[10px] font-mono font-bold text-[#10271D] dark:text-white">
              PLOT: {plotWidthMeters}m × {plotDepthMeters}m ({formatArea(project.plotSize)})
            </div>

            <div className="absolute top-4 right-4 bg-white/95 dark:bg-[#10271D]/90 border border-[#10271D]/10 dark:border-white/15 px-3.5 py-1.5 rounded-xl backdrop-blur-md text-[10px] font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E]">
              BUILT-UP AREA: {builtUpAreaSqM} m² ({formatArea(builtUpAreaSqFt)})
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-[11px] font-mono font-bold drop-shadow-md">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-[#2D6A4F] text-white">
                  STRUCTURE: RCC FRAME
                </span>
                <span className="px-2.5 py-1 rounded bg-black/40 backdrop-blur-md border border-white/20">
                  FLOORS: G + {project.floors - 1}
                </span>
              </div>
              <span className="hidden sm:inline text-white/80">
                STABLE SEISMIC ZONE III COMPLIANT
              </span>
            </div>
          </div>

          {/* Right Side: Quick Spec Card & Construction Journey */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-6">
            
            {/* Spec Highlights */}
            <div className="p-5 rounded-2xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10">
              <div className="text-[10px] font-mono font-bold uppercase text-[#2D6A4F] dark:text-[#8BB69E] tracking-wider mb-2">
                PROJECT METRICS SPECIFICATION
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-[#10271D]/05 dark:border-white/05 pb-1.5">
                  <span className="text-[#3F5A4C] dark:text-white/70">Target Budget:</span>
                  <span className="font-bold text-[#10271D] dark:text-white">{formatAmount(project.targetBudget, true)}</span>
                </div>
                <div className="flex justify-between border-b border-[#10271D]/05 dark:border-white/05 pb-1.5">
                  <span className="text-[#3F5A4C] dark:text-white/70">Estimated Build Cost:</span>
                  <span className="font-bold text-[#2D6A4F] dark:text-[#8BB69E]">{formatAmount(estimatedCost, true)}</span>
                </div>
                <div className="flex justify-between border-b border-[#10271D]/05 dark:border-white/05 pb-1.5">
                  <span className="text-[#3F5A4C] dark:text-white/70">Est. Duration:</span>
                  <span className="font-bold text-[#10271D] dark:text-white">{durationMonths} Months</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#3F5A4C] dark:text-white/70">Materials Tracked:</span>
                  <span className="font-bold text-[#10271D] dark:text-white">{materials.length} Items</span>
                </div>
              </div>
            </div>

            {/* Construction Journey Status */}
            <div>
              <div className="text-[10px] font-mono font-bold uppercase text-[#3F5A4C] dark:text-white/70 tracking-wider mb-3 flex items-center justify-between">
                <span>CONSTRUCTION JOURNEY STAGES</span>
                <span className="text-[#2D6A4F] dark:text-[#8BB69E]">STAGE 3/6</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {JOURNEY_PHASES.map((p) => (
                  <div
                    key={p.name}
                    className={`p-2.5 rounded-xl border text-center text-[10px] font-mono font-bold transition-all ${
                      p.status === 'completed'
                        ? 'bg-[#2D6A4F]/10 border-[#2D6A4F]/30 text-[#2D6A4F] dark:text-[#8BB69E]'
                        : p.status === 'current'
                        ? 'bg-[#10271D] dark:bg-white text-white dark:text-[#10271D] border-[#10271D] dark:border-white'
                        : 'bg-white dark:bg-white/05 border-[#10271D]/10 dark:border-white/10 text-[#3F5A4C]/60 dark:text-white/40'
                    }`}
                  >
                    <div>{p.name}</div>
                    <div className="text-[8px] opacity-80 mt-0.5 uppercase">{p.status}</div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/app/construction"
              className="w-full py-3 rounded-xl bg-[#10271D] dark:bg-white dark:text-[#10271D] hover:bg-[#234735] text-white font-mono font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Hammer className="w-4 h-4 text-[#8BB69E] dark:text-[#2D6A4F]" />
              <span>Launch 3D Digital Twin Visualizer</span>
            </Link>

          </div>

        </div>
      </div>

      {/* 3. PRIMARY STAT CARDS & PROGRESS ACTIVITY CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 4 Stat Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">TOTAL PROJECTS</span>
              <div className="text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">1 Active</div>
            </div>
            <span className="text-[10px] font-mono text-[#2D6A4F] dark:text-[#8BB69E] font-bold mt-2">100% On Track</span>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">ACTIVE TASKS</span>
              <div className="text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">
                {tasks.filter((t) => t.status !== 'done').length} Pending
              </div>
            </div>
            <Link to="/app/timeline" className="text-[10px] font-mono text-[#2D6A4F] dark:text-[#8BB69E] font-bold mt-2 hover:underline">
              View Gantt Timeline →
            </Link>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">BUDGET OVERVIEW</span>
              <div className="text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">
                {formatAmount(estimatedCost, true)}
              </div>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 dark:text-[#8BB69E] font-bold mt-2">Cap: {formatAmount(project.targetBudget, true)}</span>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">TEAM MEMBERS</span>
              <div className="text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">{team.length} Active</div>
            </div>
            <span className="text-[10px] font-mono text-[#3F5A4C] dark:text-white/60 font-semibold mt-2">Arch, Civil, MEP</span>
          </div>
        </div>

        {/* Activity Progress Line Chart */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-[#10271D]/10 dark:border-white/10">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">TIMELINE PROGRESS TRAJECTORY</span>
              <h3 className="text-lg font-bold font-heading text-[#10271D] dark:text-white">Cumulative Project Progress (%)</h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-[10px] font-mono font-bold">
              34% Complete
            </span>
          </div>

          {/* SVG Progress Line Chart */}
          <div className="py-4">
            <svg viewBox="0 0 500 120" className="w-full h-28 overflow-visible">
              <line x1="0" y1="30" x2="500" y2="30" stroke="#10271D" strokeOpacity="0.08" strokeDasharray="4,4" />
              <line x1="0" y1="60" x2="500" y2="60" stroke="#10271D" strokeOpacity="0.08" strokeDasharray="4,4" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#10271D" strokeOpacity="0.08" strokeDasharray="4,4" />

              <defs>
                <linearGradient id="progressGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2D6A4F" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#2D6A4F" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <path
                d="M 0 110 L 80 95 L 160 82 L 240 70 L 320 48 L 400 32 L 500 15 L 500 120 L 0 120 Z"
                fill="url(#progressGrad)"
              />
              <path
                d="M 0 110 Q 100 90, 200 75 T 400 35 T 500 15"
                fill="none"
                stroke="#2D6A4F"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <circle cx="0" cy="110" r="4" fill="#2D6A4F" />
              <circle cx="100" cy="90" r="4" fill="#2D6A4F" />
              <circle cx="200" cy="75" r="4" fill="#2D6A4F" />
              <circle cx="300" cy="50" r="5" fill="#10271D" stroke="#8BB69E" strokeWidth="2" />
              <circle cx="400" cy="35" r="4" fill="#2D6A4F" opacity="0.6" />
              <circle cx="500" cy="15" r="4" fill="#2D6A4F" opacity="0.4" />
            </svg>

            <div className="flex justify-between font-mono text-[10px] text-[#3F5A4C] dark:text-white/70 pt-2">
              <span>Month 1 (Excavation)</span>
              <span>Month 3 (Footings)</span>
              <span>Month 6 (Active Slab)</span>
              <span>Month 9 (Masonry)</span>
              <span>Month {durationMonths} (Handover)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3B. SINGLE CONNECTED INTELLIGENCE METRICS STRIP */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        
        <div className="p-4 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-xs">
          <div className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">ESTIMATED COST</div>
          <div className="text-xl sm:text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">
            {formatAmount(estimatedCost, true)}
          </div>
          <div className="text-[10px] font-mono text-[#2D6A4F] dark:text-[#8BB69E] mt-1 font-semibold">Engine Calculated</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-xs">
          <div className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">YOUR BUDGET</div>
          <div className="text-xl sm:text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">
            {formatAmount(project.targetBudget, true)}
          </div>
          <div className="text-[10px] font-mono text-[#3F5A4C] dark:text-white/60 mt-1">Target Cap</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-xs">
          <div className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">BUDGET BUFFER</div>
          <div className="text-xl sm:text-2xl font-black font-mono text-[#2D6A4F] dark:text-[#8BB69E] mt-1">
            {formatAmount(buffer, true)}
          </div>
          <div className="text-[10px] font-mono text-[#2D6A4F] dark:text-[#8BB69E] mt-1 font-semibold">Sufficient Cap</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-xs">
          <div className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">EST. DURATION</div>
          <div className="text-xl sm:text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">
            {durationMonths} Months
          </div>
          <div className="text-[10px] font-mono text-[#3F5A4C] dark:text-white/60 mt-1">Critical Path</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-xs">
          <div className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">AI CONFIDENCE</div>
          <div className="text-xl sm:text-2xl font-black font-mono text-[#10271D] dark:text-white mt-1">
            {confidenceResult.score}%
          </div>
          <div className="text-[9px] font-mono text-amber-700 dark:text-amber-400 font-bold uppercase mt-1">
            {confidenceResult.rating.replace('_', ' ')}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/10 dark:border-white/10 shadow-xs">
          <div className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">POTENTIAL SAVINGS</div>
          <div className="text-xl sm:text-2xl font-black font-mono text-[#2D6A4F] dark:text-[#8BB69E] mt-1">
            {formatAmount(appliedSavings, true)}
          </div>
          <div className="text-[10px] font-mono text-[#2D6A4F] dark:text-[#8BB69E] mt-1 font-semibold">Applied Value Eng.</div>
        </div>

      </div>

      {/* 5. PROJECT HEALTH & RISK RADAR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Project Health Index */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#10271D]/10 dark:border-white/10">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">MULTI-DIMENSIONAL ASSESSMENT</span>
                <h3 className="text-xl font-bold font-heading text-[#10271D] dark:text-white mt-1">
                  PROJECT HEALTH INDEX
                </h3>
              </div>
              <div className="text-right">
                <span className="text-3xl font-black font-mono text-[#2D6A4F] dark:text-[#8BB69E]">{overallHealthIndex}</span>
                <span className="text-xs font-mono text-[#3F5A4C] dark:text-white/70"> / 100</span>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-[#10271D] dark:text-white">BUDGET HEALTH</span>
                  <span className="font-bold text-[#2D6A4F] dark:text-[#8BB69E]">{budgetHealth} / 100</span>
                </div>
                <div className="h-2 w-full bg-[#F5F7F2] dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2D6A4F] dark:bg-[#8BB69E]" style={{ width: `${budgetHealth}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-[#10271D] dark:text-white">TIMELINE HEALTH</span>
                  <span className="font-bold text-[#2D6A4F] dark:text-[#8BB69E]">{timelineHealth} / 100</span>
                </div>
                <div className="h-2 w-full bg-[#F5F7F2] dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2D6A4F] dark:bg-[#8BB69E]" style={{ width: `${timelineHealth}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-[#10271D] dark:text-white">MATERIALS OPTIMISATION</span>
                  <span className="font-bold text-[#2D6A4F] dark:text-[#8BB69E]">{materialsOptHealth} / 100</span>
                </div>
                <div className="h-2 w-full bg-[#F5F7F2] dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2D6A4F] dark:bg-[#8BB69E]" style={{ width: `${materialsOptHealth}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-[#10271D] dark:text-white">STRUCTURAL SAFETY SCORE</span>
                  <span className="font-bold text-[#2D6A4F] dark:text-[#8BB69E]">{structuralHealth} / 100</span>
                </div>
                <div className="h-2 w-full bg-[#F5F7F2] dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2D6A4F] dark:bg-[#8BB69E]" style={{ width: `${structuralHealth}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#10271D]/10 dark:border-white/10 text-xs font-mono text-[#3F5A4C] dark:text-white/70 flex items-center justify-between">
            <span>HEALTH STATUS: {overallHealthIndex >= 85 ? 'EXCELLENT' : 'GOOD'}</span>
            <span className="text-[#2D6A4F] dark:text-[#8BB69E] font-bold">READY FOR TENDER</span>
          </div>
        </div>

        {/* Risk Radar & Activity */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#10271D]/10 dark:border-white/10">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">RISK RADAR & ACTIVITY</span>
                <h3 className="text-xl font-bold font-heading text-[#10271D] dark:text-white mt-1">
                  PROJECT ACTIVITY & RISKS
                </h3>
              </div>
              <Activity className="w-5 h-5 text-[#2D6A4F] dark:text-[#8BB69E]" />
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/08 dark:border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#10271D] dark:text-white block">Material Price Volatility</span>
                  <span className="text-[#3F5A4C] dark:text-white/70 text-[10px]">TMT Steel & Cement rates in {project.location.city} market</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 text-[10px] font-bold">MEDIUM RISK</span>
              </div>

              <div className="p-3 rounded-xl bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/08 dark:border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#10271D] dark:text-white block">Timeline Lock Schedule</span>
                  <span className="text-[#3F5A4C] dark:text-white/70 text-[10px]">{durationMonths}-month critical path verified for {project.plotSize} sq.ft</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">LOW RISK</span>
              </div>

              <div className="pt-2 border-t border-[#10271D]/08 dark:border-white/10 text-[11px] text-[#3F5A4C] dark:text-white/70">
                <div className="font-bold text-[#10271D] dark:text-white mb-1">Recent Activity Log</div>
                <div className="space-y-1 text-[10px]">
                  <div>• Today: AI estimate generated for {project.name} ({formatAmount(estimatedCost, true)})</div>
                  <div>• Today: {materials.length} material BOQ items resolved for {project.location.city}</div>
                  <div>• Active: {recommendations.filter(r=>r.applied).length} value engineering optimizations applied</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#10271D]/10 dark:border-white/10 flex items-center justify-between">
            <Link to="/app/scenarios" className="text-xs font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E] hover:underline flex items-center gap-1">
              <span>Run Scenario Simulation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AppOverview;
