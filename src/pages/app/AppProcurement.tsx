import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { ShoppingBag, Calendar, TrendingDown, CheckCircle2, MapPin } from 'lucide-react';

interface Vendor {
  name: string;
  category: string;
  rating: number;
  location: string;
  deliveryDays: number;
  bestPrice: string;
  verified: boolean;
}

const VENDORS: Vendor[] = [
  { name: 'UltraTech Cement Authorized Depot', category: 'Cement', rating: 4.9, location: 'Kothrud, Pune', deliveryDays: 1, bestPrice: '₹380 / Bag', verified: true },
  { name: 'Tata Tiscon Steel Stockist', category: 'Steel', rating: 4.8, location: 'Hadapsar, Pune', deliveryDays: 2, bestPrice: '₹67.5 / kg', verified: true },
  { name: 'EcoFly Ash Bricks Co.', category: 'Masonry', rating: 4.7, location: 'Chakan, Pune', deliveryDays: 3, bestPrice: '₹9.2 / Brick', verified: true },
  { name: 'Kajaria Tiles Direct Outlet', category: 'Finishes', rating: 4.9, location: 'Viman Nagar, Pune', deliveryDays: 4, bestPrice: '₹54 / sq.ft', verified: true },
];

export const AppProcurement: React.FC = () => {
  const { project } = useProject();

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>MODULE 12 — SMART PROCUREMENT ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            PROCUREMENT & PURCHASE CALENDAR
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Optimized delivery schedules, local supplier recommendations & price trend forecasts
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold text-[#2D6A4F]">
          <TrendingDown className="w-4 h-4" />
          <span>BEST BUYING WINDOW: WEEK 2 (SAVINGS ~4.2%)</span>
        </div>
      </div>

      {/* Procurement Schedule Timeline */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10">
          <h3 className="text-lg font-bold font-heading text-[#10271D] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#2D6A4F]" />
            SMART MATERIAL PURCHASE CALENDAR
          </h3>
          <span className="text-xs font-mono text-[#3F5A4C] font-bold">CRITICAL PATH OPTIMIZED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-2">
            <div className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase">PHASE 1: FOUNDATION</div>
            <div className="font-bold text-sm text-[#10271D]">Order TMT Steel & Cement</div>
            <div className="text-xs font-mono text-[#3F5A4C]">Target Delivery: Day 1 - Day 5</div>
            <div className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold inline-block">
              PRIORITY: URGENT
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-2">
            <div className="text-[10px] font-mono font-bold text-[#3F5A4C] uppercase">PHASE 2: STRUCTURE</div>
            <div className="font-bold text-sm text-[#10271D]">Fly-Ash Bricks & M-Sand</div>
            <div className="text-xs font-mono text-[#3F5A4C]">Target Delivery: Day 25 - Day 30</div>
            <div className="text-[10px] font-mono bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold inline-block">
              SCHEDULED
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-2">
            <div className="text-[10px] font-mono font-bold text-[#3F5A4C] uppercase">PHASE 3: ENVELOPE</div>
            <div className="font-bold text-sm text-[#10271D]">UPVC Window Frames</div>
            <div className="text-xs font-mono text-[#3F5A4C]">Target Delivery: Month 4</div>
            <div className="text-[10px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold inline-block">
              LEAD TIME: 14 DAYS
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 space-y-2">
            <div className="text-[10px] font-mono font-bold text-[#3F5A4C] uppercase">PHASE 4: FINISHES</div>
            <div className="font-bold text-sm text-[#10271D]">Vitrified Tiles & Paint</div>
            <div className="text-xs font-mono text-[#3F5A4C]">Target Delivery: Month 7</div>
            <div className="text-[10px] font-mono bg-gray-100 text-gray-800 px-2 py-0.5 rounded font-bold inline-block">
              PLANNING
            </div>
          </div>
        </div>
      </div>

      {/* Supplier Marketplace Directory */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10">
          <h3 className="text-lg font-bold font-heading text-[#10271D]">
            RECOMMENDED LOCAL SUPPLIERS ({project.location.city})
          </h3>
          <span className="text-xs font-mono text-[#2D6A4F] font-bold">VERIFIED BEST RATES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VENDORS.map((vendor, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex justify-between items-center">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold font-heading text-[#10271D] text-sm">{vendor.name}</span>
                  {vendor.verified && (
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#3F5A4C]">
                  <MapPin className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <span>{vendor.location}</span>
                  <span>•</span>
                  <span>Rating: {vendor.rating} ★</span>
                </div>
              </div>

              <div className="text-right font-mono">
                <div className="text-sm font-black text-[#2D6A4F]">{vendor.bestPrice}</div>
                <div className="text-[10px] text-[#3F5A4C]">{vendor.deliveryDays} Day Delivery</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppProcurement;
