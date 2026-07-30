import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { PieChart, TrendingUp } from 'lucide-react';

const COST_DRIVERS = [
  { factor: 'Built-up Plot Area', impact: 'HIGH IMPACT', desc: 'Every 100 sq.ft adds ~₹2.1L in structural concrete & foundation footings.', level: 'high' },
  { factor: 'Structural Quality Grade', impact: 'HIGH IMPACT', desc: 'Premium grade increases cement & rebar specification multiplier by 20%.', level: 'high' },
  { factor: 'TMT Steel Tonnage', impact: 'HIGH IMPACT', desc: 'Seismic FE550D rebar accounts for 14.8% of total raw material procurement.', level: 'high' },
  { factor: 'Flooring & Joinery Material', impact: 'MEDIUM IMPACT', desc: 'Italian marble adds ₹4.2L vs standard vitrified tile specification.', level: 'medium' },
  { factor: 'Exterior Facade Glazing', impact: 'MEDIUM IMPACT', desc: 'Double-glazed UPVC windows thermal envelope adds ~₹2.8L.', level: 'medium' },
  { factor: 'Wall Paint & Render', impact: 'LOW IMPACT', desc: 'Low-VOC exterior render coating represents less than 3% of project budget.', level: 'low' },
];

export const AppBudget: React.FC = () => {
  const { project, estimatedCost, appliedSavings, baseCost, formatAmount } = useProject();

  const materialsCost = Math.round(estimatedCost * 0.52);
  const laborCost = Math.round(estimatedCost * 0.23);
  const finishingCost = Math.round(estimatedCost * 0.12);
  const electricalCost = Math.round(estimatedCost * 0.08);
  const permitsCost = Math.round(estimatedCost * 0.05);

  const breakdown = [
    { name: 'Structural Materials', amount: materialsCost, percentage: 52, color: '#2D6A4F' },
    { name: 'Labour & Crew', amount: laborCost, percentage: 23, color: '#3F5A4C' },
    { name: 'Finishing & Joinery', amount: finishingCost, percentage: 12, color: '#52796F' },
    { name: 'Electrical & MEP', amount: electricalCost, percentage: 8, color: '#84A98C' },
    { name: 'Permits & Misc', amount: permitsCost, percentage: 5, color: '#CAD2C5' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <PieChart className="w-3.5 h-3.5" />
            <span>FINANCIAL ALLOCATION ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            COST INTELLIGENCE WORKSPACE
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Real-time financial breakdown & cost driver analysis for {project.name}
          </p>
        </div>

        {/* Budget Summary Pills */}
        <div className="flex items-center gap-4 font-mono text-xs shrink-0">
          <div className="bg-white border border-[#10271D]/15 p-3.5 rounded-2xl shadow-xs">
            <span className="text-[#3F5A4C] block text-[10px] uppercase">Target Cap</span>
            <span className="text-base font-black text-[#10271D]">{formatAmount(project.targetBudget, true)}</span>
          </div>
          <div className="bg-[#10271D] text-white p-3.5 rounded-2xl shadow-md">
            <span className="block text-[10px] uppercase text-[#8BB69E]">Estimated Cost</span>
            <span className="text-base font-black">{formatAmount(estimatedCost, true)}</span>
          </div>
        </div>
      </div>

      {/* Main Cost Banner Card */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/15 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 mb-8 border-b border-[#10271D]/10">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider">
              TOTAL ESTIMATED PROJECT COST
            </span>
            <div className="text-4xl sm:text-5xl font-black font-mono text-[#10271D] tracking-tight mt-1">
              {formatAmount(estimatedCost)}
            </div>
            <div className="text-xs font-mono text-[#3F5A4C] mt-2">
              Base structural calculation: {formatAmount(baseCost)} • Active AI Savings: {formatAmount(appliedSavings)}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 text-right font-mono">
              <div className="text-[10px] text-[#3F5A4C] uppercase">RATE PER AREA</div>
              <div className="text-xl font-bold text-[#2D6A4F]">{formatAmount(Math.round(estimatedCost / project.plotSize))} / sq.ft</div>
            </div>
          </div>
        </div>

        {/* Category Distribution Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs font-mono font-bold text-[#10271D] mb-2">
            <span>COST BREAKDOWN DISTRIBUTION</span>
            <span>100% ACCOUNTED</span>
          </div>
          <div className="h-5 w-full bg-[#F5F7F2] rounded-full overflow-hidden flex border border-[#10271D]/10">
            {breakdown.map((b) => (
              <div
                key={b.name}
                style={{ width: `${b.percentage}%`, backgroundColor: b.color }}
                className="h-full transition-all hover:opacity-90"
                title={`${b.name}: ${b.percentage}%`}
              />
            ))}
          </div>
        </div>

        {/* Detailed Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {breakdown.map((item) => (
            <div key={item.name} className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/08 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="font-bold font-mono text-xs text-[#10271D] truncate">{item.name}</span>
                </div>
                <div className="text-lg font-black font-mono text-[#10271D]">
                  {formatAmount(item.amount, true)}
                </div>
              </div>
              <div className="text-[10px] font-mono text-[#3F5A4C] mt-3 font-semibold">
                {item.percentage}% of project cost
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cost Drivers Sensitivity Matrix */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/15 shadow-md">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#10271D]/10">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase">FINANCIAL SENSITIVITY</span>
            <h3 className="text-xl font-bold font-heading text-[#10271D] mt-1">
              WHAT DRIVES YOUR CONSTRUCTION COST?
            </h3>
          </div>
          <TrendingUp className="w-5 h-5 text-[#2D6A4F]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COST_DRIVERS.map((d) => (
            <div key={d.factor} className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-sm font-heading text-[#10271D]">{d.factor}</span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                    d.level === 'high'
                      ? 'bg-rose-100 text-rose-800'
                      : d.level === 'medium'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {d.impact}
                  </span>
                </div>
                <p className="text-xs text-[#3F5A4C] leading-relaxed">
                  {d.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AppBudget;
