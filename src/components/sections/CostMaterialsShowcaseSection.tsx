import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Package, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BUDGET_BREAKDOWN = [
  { category: 'Structural Materials', percent: 52, amount: '₹30.37 Lakhs', color: '#2D6A4F' },
  { category: 'Labour & Machinery', percent: 23, amount: '₹13.43 Lakhs', color: '#3F5A4C' },
  { category: 'Finishing & Joinery', percent: 12, amount: '₹7.01 Lakhs', color: '#52796F' },
  { category: 'Electrical & Plumbing', percent: 8, amount: '₹4.67 Lakhs', color: '#84A98C' },
  { category: 'Permits & Contingency', percent: 5, amount: '₹2.92 Lakhs', color: '#CAD2C5' },
];

const MATERIALS_SAMPLE = [
  { name: '43 Grade OPC Cement', qty: '1,420 Bags', spec: 'Foundation & RCC Slab Grade' },
  { name: 'Fe-550D TMT Steel', qty: '14.8 Metric Tons', spec: 'High-ductility seismic grade' },
  { name: 'M-Sand & 20mm Aggregate', qty: '4,850 Cu.Ft', spec: 'Washed concrete river sand' },
  { name: 'Class-A Fly-Ash Bricks', qty: '22,500 Units', spec: 'High thermal insulation block' },
];

export const CostMaterialsShowcaseSection: React.FC = () => {
  return (
    <section id="cost-materials" className="py-24 md:py-32 bg-[#FAFBF7] border-t border-[#10271D]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10271D]/5 border border-[#10271D]/10 text-[11px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-4">
            <PieChart className="w-3.5 h-3.5" />
            <span>Product Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
            COST & MATERIAL <br />
            <span className="text-[#2D6A4F]">INTELLIGENCE PREVIEW.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#3F5A4C] leading-relaxed max-w-2xl">
            See exactly what your construction will cost and what materials will be required before you sign contractor agreements.
          </p>
        </div>

        {/* Showcase Grid (Product Mockup / Showcase Frame) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card 1: Budget Allocation Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/15 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#10271D]/10">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#2D6A4F] uppercase">BUDGET ALLOCATION</span>
                  <h3 className="text-2xl font-bold font-heading text-[#10271D] mt-1">
                    Estimated Cost: ₹58.4 Lakhs
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] font-mono text-xs font-bold">
                  2,400 SQ.FT VILLA
                </span>
              </div>

              {/* Progress bar visualizer */}
              <div className="h-4 w-full bg-[#F5F7F2] rounded-full overflow-hidden flex mb-8 border border-[#10271D]/10">
                {BUDGET_BREAKDOWN.map((b) => (
                  <div
                    key={b.category}
                    style={{ width: `${b.percent}%`, backgroundColor: b.color }}
                    className="h-full transition-all"
                    title={`${b.category}: ${b.percent}%`}
                  />
                ))}
              </div>

              {/* Category Breakdown Table */}
              <div className="space-y-3">
                {BUDGET_BREAKDOWN.map((b) => (
                  <div key={b.category} className="flex items-center justify-between p-3 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/05 text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: b.color }} />
                      <span className="font-bold text-[#10271D]">{b.category}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[#3F5A4C]">{b.amount}</span>
                      <span className="font-mono font-bold text-[#10271D] w-12 text-right">{b.percent}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#10271D]/10 text-xs text-[#3F5A4C] font-mono flex items-center justify-between">
              <span>PROJECTION ACCURACY: 96%</span>
              <span>BASED ON LOCAL REGIONAL RATES</span>
            </div>
          </motion.div>

          {/* Card 2: Material Intelligence Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-white border border-[#10271D]/15 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#10271D]/10">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#2D6A4F] uppercase">BILL OF MATERIALS (BOQ)</span>
                  <h3 className="text-2xl font-bold font-heading text-[#10271D] mt-1">
                    Quantities Computed by AI
                  </h3>
                </div>
                <Package className="w-6 h-6 text-[#2D6A4F]" />
              </div>

              <div className="space-y-4">
                {MATERIALS_SAMPLE.map((m) => (
                  <div key={m.name} className="p-4 rounded-2xl bg-[#F5F7F2] border border-[#10271D]/08 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm text-[#10271D]">{m.name}</div>
                      <div className="text-xs text-[#3F5A4C] mt-0.5">{m.spec}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-black font-mono text-[#2D6A4F]">{m.qty}</div>
                      <div className="text-[10px] font-mono text-[#3F5A4C] uppercase">ESTIMATED NEED</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#10271D]/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#3F5A4C] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
                Zero material waste margin calculated
              </span>
              <Link
                to="/login"
                className="text-xs font-bold text-[#2D6A4F] hover:text-[#10271D] flex items-center gap-1 transition-colors"
              >
                <span>View Full Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default CostMaterialsShowcaseSection;
