import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingDown, CheckCircle2 } from 'lucide-react';
import { DecorativePropCanvas } from '../3d/Decorative3DProps';

interface MaterialItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  estimatedCost: string;
  aiOptimization: string;
  savings: string;
  propType: 'brick' | 'beam' | 'helmet' | 'blueprint' | 'ruler' | 'cube' | 'hook';
  highlight: string;
}

const MATERIALS: MaterialItem[] = [
  {
    id: 'concrete',
    name: 'M25 Ready-Mix Concrete',
    category: 'RCC Structural Core',
    quantity: '840 Bags Cement / 320 Tons Sand',
    estimatedCost: '₹8,45,000',
    aiOptimization: 'Optimized mix ratio with fly-ash silica fume blend for RCC slab durability',
    savings: '₹1,20,000',
    propType: 'cube',
    highlight: '14% Material Reduction',
  },
  {
    id: 'steel',
    name: 'Fe550D TMT Rebar Steel',
    category: 'RCC Reinforcement',
    quantity: '7.2 Metric Tons',
    estimatedCost: '₹5,18,400',
    aiOptimization: 'AI cut-length optimization eliminates 92% column rebar scrap waste',
    savings: '₹95,000',
    propType: 'beam',
    highlight: 'Zero Scrap Wastage',
  },
  {
    id: 'bricks',
    name: 'High-Density Fly Ash Bricks',
    category: 'Masonry & Enclosure',
    quantity: '48,000 Bricks',
    estimatedCost: '₹3,36,000',
    aiOptimization: 'Switched from red clay to eco fly ash bricks for superior thermal rating',
    savings: '₹68,000',
    propType: 'brick',
    highlight: 'Higher Thermal Rating',
  },
  {
    id: 'glass',
    name: 'Double-Glazed Low-E Glass',
    category: 'Facade Envelope',
    quantity: '2,300 sq.ft.',
    estimatedCost: '₹6,90,000',
    aiOptimization: 'Solar heat gain coefficient tuned for optimal HVAC insulation',
    savings: '₹42,000',
    propType: 'blueprint',
    highlight: '18% Energy Savings',
  },
  {
    id: 'electrical',
    name: 'FR-LS Copper Cables & DB',
    category: 'MEP Infrastructure',
    quantity: '1,450 Meters Conduit',
    estimatedCost: '₹4,67,200',
    aiOptimization: 'Smart conduit routing cuts wire runs by 140 meters',
    savings: '₹20,000',
    propType: 'helmet',
    highlight: 'Smart Conduit Routing',
  },
  {
    id: 'paint',
    name: 'Low-VOC Acrylic & Render',
    category: 'Interiors & Exterior',
    quantity: '210 Litres',
    estimatedCost: '₹2,10,000',
    aiOptimization: 'Precision surface area calculation eliminates overordering stock',
    savings: '₹15,000',
    propType: 'ruler',
    highlight: 'Zero Excess Stock',
  },
];

export const MaterialIntelligenceSection: React.FC = () => {
  return (
    <section id="materials" className="relative w-full py-24 bg-[#FAFBF7] overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-[#2E5A44]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#2E5A44]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              SECTION 04 — MATERIAL INTELLIGENCE
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
              Precision Material Specs & <br />
              <span className="gradient-text-forest">Algorithmic Savings.</span>
            </h2>
          </div>
          <p className="text-[#5C6B61] text-base max-w-md">
            NexBuild cross-references live market rates with structural RCC CAD models to optimize material orders with zero waste.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MATERIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel-interactive rounded-3xl p-6 relative flex flex-col justify-between group cursor-pointer overflow-hidden border border-[#18221B]/10 hover:border-[#2E5A44]"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#2E5A44] font-bold">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#18221B] mt-1 group-hover:text-[#2E5A44] transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <DecorativePropCanvas type={item.propType} className="w-20 h-20 -mt-2 -mr-2" />
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-semibold mb-6">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {item.highlight}
                </div>

                <div className="space-y-3 pt-4 border-t border-[#18221B]/10 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#5C6B61] font-mono text-xs">Estimated Quantity</span>
                    <span className="text-[#18221B] font-semibold text-xs">{item.quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C6B61] font-mono text-xs">Base Cost</span>
                    <span className="text-[#18221B] font-mono font-semibold">{item.estimatedCost}</span>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-2xl bg-[#FAFBF7] border border-[#18221B]/10 text-xs text-[#5C6B61]">
                  <span className="text-[#2E5A44] font-semibold block mb-1">AI Recommendation:</span>
                  {item.aiOptimization}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#18221B]/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#5C6B61]">
                  <TrendingDown className="w-4 h-4 text-[#2E5A44]" />
                  <span>AI Savings:</span>
                </div>
                <span className="text-lg font-extrabold font-mono text-[#2E5A44]">
                  {item.savings}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
