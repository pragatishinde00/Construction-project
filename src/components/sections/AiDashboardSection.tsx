import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, DollarSign, TrendingDown, Clock, ShieldCheck, PieChart, Search, Download } from 'lucide-react';

const BUDGET_BREAKDOWN = [
  { name: 'Materials', percentage: 52, amount: '₹30,36,800', color: '#2E5A44' },
  { name: 'Labor & Crew', percentage: 23, amount: '₹13,43,200', color: '#437A5D' },
  { name: 'Finishing & Decor', percentage: 12, amount: '₹7,00,800', color: '#5C8E70' },
  { name: 'Electrical & MEP', percentage: 8, amount: '₹4,67,200', color: '#85A893' },
  { name: 'Permits & Misc', percentage: 5, amount: '₹2,92,000', color: '#A8BBAE' },
];

const MATERIAL_TABLE_DATA = [
  { name: 'Cement (M25 Grade)', qty: '840 Bags', unitPrice: '₹410/bag', status: 'Optimized', supplier: 'Ultratech' },
  { name: 'Fe550D TMT Steel Rebar', qty: '7.2 Metric Tons', unitPrice: '₹72,000/ton', status: 'Optimal', supplier: 'Tata Tiscon' },
  { name: 'Fly Ash Bricks', qty: '48,000 Units', unitPrice: '₹7.0/unit', status: 'Substituted', supplier: 'EcoMason' },
  { name: 'River Sand & Aggregate', qty: '320 Tons', unitPrice: '₹1,250/ton', status: 'Verified', supplier: 'Local Quarry' },
  { name: 'Vitrified Floor Tiles', qty: '2,300 sq.ft.', unitPrice: '₹95/sq.ft.', status: 'Discounted', supplier: 'Kajaria' },
  { name: 'Low-VOC Acrylic Paint', qty: '210 Litres', unitPrice: '₹450/litre', status: 'Eco-Grade', supplier: 'Asian Paints' },
];

export const AiDashboardSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMaterials = MATERIAL_TABLE_DATA.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="dashboard" className="relative w-full py-24 bg-[#F4F6F1] border-y border-[#18221B]/10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[#2E5A44]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
            <Cpu className="w-3.5 h-3.5" />
            SECTION 05 — AI ANALYTICS DASHBOARD
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
            Complete Financial & <br />
            <span className="gradient-text-forest">Structural Visibility.</span>
          </h2>
          <p className="text-[#5C6B61] mt-4 text-lg">
            Real-time algorithmic updates as market material prices fluctuate or design tweaks occur.
          </p>
        </div>

        {/* 4 Metric Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
          <motion.div
            whileHover={{ y: -3 }}
            className="glass-panel p-6 rounded-3xl border border-[#18221B]/10 relative overflow-hidden"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#5C6B61] mb-2">
              <span>Estimated Budget</span>
              <DollarSign className="w-4 h-4 text-[#2E5A44]" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-[#18221B]">₹58,40,000</div>
            <div className="text-xs text-[#5C6B61] mt-2 flex items-center gap-1">
              <span className="text-[#2E5A44] font-semibold">Locked In</span> • RCC Villa
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="glass-panel p-6 rounded-3xl border border-[#18221B]/10 relative overflow-hidden"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#5C6B61] mb-2">
              <span>AI Optimized Savings</span>
              <TrendingDown className="w-4 h-4 text-[#2E5A44]" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-[#2E5A44]">₹3,45,000</div>
            <div className="text-xs text-[#2E5A44] font-semibold mt-2">
              5.9% Net Reduction
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="glass-panel p-6 rounded-3xl border border-[#18221B]/10 relative overflow-hidden"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#5C6B61] mb-2">
              <span>Estimation Accuracy</span>
              <ShieldCheck className="w-4 h-4 text-[#2E5A44]" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-[#18221B]">96%</div>
            <div className="text-xs text-[#5C6B61] mt-2">Verified via IS standard codes</div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="glass-panel p-6 rounded-3xl border border-[#18221B]/10 relative overflow-hidden"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#5C6B61] mb-2">
              <span>Completion Duration</span>
              <Clock className="w-4 h-4 text-[#2E5A44]" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-[#18221B]">11 Months</div>
            <div className="text-xs text-[#5C6B61] mt-2">Critical path optimized</div>
          </motion.div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Left: Donut SVG Budget Graph */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold font-heading text-[#18221B] flex items-center gap-2">
                <PieChart className="w-5 h-5 text-[#2E5A44]" />
                Budget Allocation
              </h3>
              <span className="text-xs font-mono text-[#2E5A44] bg-[#2E5A44]/10 px-2.5 py-1 rounded-full border border-[#2E5A44]/20 font-semibold">
                100% Accounted
              </span>
            </div>

            {/* SVG Donut Chart */}
            <div className="relative w-48 h-48 mx-auto my-4 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  strokeWidth="3.8"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  strokeWidth="3.8"
                  strokeDasharray="52, 100"
                  stroke="#2E5A44"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  strokeWidth="3.8"
                  strokeDasharray="23, 100"
                  strokeDashoffset="-52"
                  stroke="#437A5D"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  strokeWidth="3.8"
                  strokeDasharray="12, 100"
                  strokeDashoffset="-75"
                  stroke="#5C8E70"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  strokeWidth="3.8"
                  strokeDasharray="8, 100"
                  strokeDashoffset="-87"
                  stroke="#85A893"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-xs font-mono text-[#5C6B61]">Total</span>
                <span className="text-base font-bold font-mono text-[#18221B]">₹58.4L</span>
              </div>
            </div>

            {/* Legend List */}
            <div className="space-y-2.5 mt-4">
              {BUDGET_BREAKDOWN.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[#18221B] font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#5C6B61]">{item.percentage}%</span>
                    <span className="text-[#18221B] font-semibold">{item.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Material Quantity Table */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold font-heading text-[#18221B]">Material Breakdown</h3>
                  <p className="text-xs text-[#5C6B61] mt-0.5">Quantities calculated directly from RCC CAD geometry</p>
                </div>

                <div className="relative w-full sm:w-56">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search material or vendor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white border border-[#18221B]/15 rounded-xl pl-9 pr-4 py-2 text-xs text-[#18221B] placeholder-gray-400 focus:outline-none focus:border-[#2E5A44]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-[#18221B]/10 text-[#5C6B61] uppercase text-[10px]">
                      <th className="pb-3 font-semibold">Item</th>
                      <th className="pb-3 font-semibold">Quantity</th>
                      <th className="pb-3 font-semibold">Rate</th>
                      <th className="pb-3 font-semibold">AI Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#18221B]/5 text-[#18221B]">
                    {filteredMaterials.map((row) => (
                      <tr key={row.name} className="hover:bg-[#FAFBF7] transition-colors">
                        <td className="py-3 font-semibold text-[#18221B]">{row.name}</td>
                        <td className="py-3 text-[#2E5A44] font-semibold">{row.qty}</td>
                        <td className="py-3 text-[#5C6B61]">{row.unitPrice}</td>
                        <td className="py-3">
                          <span className="px-2 py-0.5 rounded-full bg-[#2E5A44]/10 text-[#2E5A44] border border-[#2E5A44]/20 text-[10px] font-semibold">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#18221B]/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#5C6B61]">Showing {filteredMaterials.length} of 6 key materials</span>
              <button className="flex items-center gap-1.5 text-[#2E5A44] hover:underline font-semibold">
                <Download className="w-3.5 h-3.5" />
                Export Full BOQ (Excel)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
