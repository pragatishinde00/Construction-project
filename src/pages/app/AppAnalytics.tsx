import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { BarChart3, TrendingUp, Activity } from 'lucide-react';

export const AppAnalytics: React.FC = () => {
  const { estimatedCost, durationMonths } = useProject();

  const monthlyBurn = Math.round(estimatedCost / durationMonths);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>MODULE 20 — FINANCIAL & PROJECT ANALYTICS DASHBOARD</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            ANALYTICS & CASH FLOW PREDICTION
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Monthly cash flow projection, spending velocity & material cost inflation trends
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold text-[#2D6A4F]">
          <Activity className="w-4 h-4" />
          <span>PREDICTIVE ACCURACY: 96%</span>
        </div>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md font-mono space-y-2">
          <span className="text-[10px] font-bold text-[#3F5A4C] uppercase">ESTIMATED MONTHLY CASH FLOW BURN</span>
          <div className="text-3xl font-black text-[#10271D]">₹{(monthlyBurn / 100000).toFixed(2)}L <span className="text-xs font-normal text-[#3F5A4C]">/ month</span></div>
          <div className="text-[10px] text-[#2D6A4F] font-bold">Predictable Cash Outflow Schedule</div>
        </div>

        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md font-mono space-y-2">
          <span className="text-[10px] font-bold text-[#3F5A4C] uppercase">PROJECTED VALUE ENGINEERING SAVINGS</span>
          <div className="text-3xl font-black text-[#2D6A4F]">₹3,45,000</div>
          <div className="text-[10px] text-[#2D6A4F] font-bold">Applied Design & Material AI</div>
        </div>

        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md font-mono space-y-2">
          <span className="text-[10px] font-bold text-[#3F5A4C] uppercase">REGIONAL INFLATION FACTOR</span>
          <div className="text-3xl font-black text-amber-700">+3.8% <span className="text-xs font-normal text-[#3F5A4C]">/ year</span></div>
          <div className="text-[10px] text-amber-800 font-bold">Monsoon Material Buffer Factored</div>
        </div>

      </div>

      {/* Monthly Spending Projection Visualiser */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-xl font-mono space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10">
          <h3 className="text-base font-bold font-heading text-[#10271D] flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#2D6A4F]" />
            11-MONTH CAPITAL OUTFLOW PREDICTION
          </h3>
          <span className="text-xs text-[#2D6A4F] font-bold">SMOOTH CASH-FLOW CURVE</span>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-11 gap-2 items-end h-40 pt-6 border-b border-[#10271D]/10 pb-4">
          {[12, 18, 24, 28, 22, 15, 12, 10, 8, 5, 2].map((height, i) => (
            <div key={i} className="flex flex-col items-center gap-2 h-full justify-end">
              <div
                className="w-full bg-[#2D6A4F] rounded-t-lg hover:bg-[#10271D] transition-colors"
                style={{ height: `${height * 3.5}%` }}
                title={`Month ${i + 1}: ~₹${((estimatedCost * (height / 176)) / 100000).toFixed(1)}L`}
              />
              <span className="text-[9px] text-[#3F5A4C]">M{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppAnalytics;
