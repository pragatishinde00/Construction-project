import React from 'react';
import { FileText, Upload, ShieldAlert, Sparkles } from 'lucide-react';

interface QuoteFlag {
  item: string;
  contractorPrice: number;
  marketPrice: number;
  issue: string;
  savingsPotential: number;
  severity: 'high' | 'medium' | 'low';
}

const SAMPLE_FLAGS: QuoteFlag[] = [
  {
    item: 'RCC Slab Casting & Shuttering (M25 Grade)',
    contractorPrice: 580,
    marketPrice: 420,
    issue: 'Price Inflation: 38% above CPWD DSR / Maharashtra PWD local market rates.',
    savingsPotential: 184000,
    severity: 'high',
  },
  {
    item: 'TMT Steel Rebar Binding Labour Rate',
    contractorPrice: 18,
    marketPrice: 12,
    issue: 'Overpriced Labour: Standard bar-bending rate is ₹10-12/kg in Western Pune.',
    savingsPotential: 43200,
    severity: 'medium',
  },
  {
    item: 'External Double Coat Plaster (1:4 Mortar)',
    contractorPrice: 95,
    marketPrice: 95,
    issue: 'Duplicate Line Item: Plastering listed twice under both Structural & Finishing sections.',
    savingsPotential: 114000,
    severity: 'high',
  },
  {
    item: 'Waterproofing Chemical Injection in Basement',
    contractorPrice: 75000,
    marketPrice: 35000,
    issue: 'Suspicious Billing: Specified chemical grade is standard acrylic instead of high-grade PU sealant.',
    savingsPotential: 40000,
    severity: 'high',
  },
];

export const AppQuoteVerification: React.FC = () => {
  const totalOverprice = SAMPLE_FLAGS.reduce((acc, f) => acc + f.savingsPotential, 0);
  const fairnessScore = 64; // Out of 100

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <FileText className="w-3.5 h-3.5" />
            <span>MODULE 11 — DOCUMENT INTELLIGENCE ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            AI CONTRACTOR QUOTE VERIFIER
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Detect duplicate line items, inflated rates, and missing work in contractor BOQ quotations
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-md cursor-pointer flex items-center gap-2 transition-all">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Quotation PDF / Image</span>
            <input type="file" className="hidden" />
          </label>
        </div>
      </div>

      {/* Main Analysis Result Banner */}
      <div className="bg-white border border-[#10271D]/15 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#10271D]/10">
          
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-mono text-[10px] font-bold uppercase flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
                OVERPRICING RISK DETECTED
              </span>
              <span className="text-xs font-mono text-[#3F5A4C]">CPWD DSR 2026 BENCHMARK</span>
            </div>

            <h2 className="text-3xl font-black font-heading text-[#10271D]">
              CONTRACTOR FAIRNESS SCORE: <span className="text-amber-700">{fairnessScore} / 100</span>
            </h2>
            
            <p className="text-xs font-mono text-[#3F5A4C] mt-1">
              Quotation contains 4 suspicious billing anomalies totaling ₹{totalOverprice.toLocaleString()} in potential negotiation savings.
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono shrink-0">
            <div className="p-4 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 text-right">
              <span className="text-[10px] text-[#3F5A4C] block uppercase">Contractor Quote</span>
              <span className="text-lg font-bold text-[#10271D]">₹68,50,000</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/30 text-right">
              <span className="text-[10px] text-[#2D6A4F] block font-bold uppercase">Fair Market Target</span>
              <span className="text-lg font-black text-[#2D6A4F]">₹64,68,000</span>
            </div>
          </div>

        </div>

        {/* Highlight Flag Cards */}
        <div className="mt-6 space-y-4">
          <div className="text-xs font-mono font-bold uppercase text-[#10271D] flex items-center justify-between">
            <span>DETECTED ANOMALIES & NEGOTIATION POINTS ({SAMPLE_FLAGS.length})</span>
            <span className="text-[#2D6A4F]">EST. SAVINGS: ₹{totalOverprice.toLocaleString()}</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {SAMPLE_FLAGS.map((flag, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                      flag.severity === 'high' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {flag.severity} RISK
                    </span>
                    <h4 className="font-bold font-heading text-[#10271D] text-sm">{flag.item}</h4>
                  </div>
                  <p className="text-xs text-[#3F5A4C] font-mono">{flag.issue}</p>
                </div>

                <div className="flex items-center gap-6 font-mono text-xs shrink-0 self-end md:self-center">
                  <div className="text-right">
                    <span className="text-[10px] text-[#3F5A4C] block">Quote Rate</span>
                    <span className="font-bold text-rose-700">₹{flag.contractorPrice}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#3F5A4C] block">Market Rate</span>
                    <span className="font-bold text-[#2D6A4F]">₹{flag.marketPrice}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/30 text-right">
                    <span className="text-[9px] text-[#2D6A4F] block font-bold">POTENTIAL SAVINGS</span>
                    <span className="font-black text-[#2D6A4F]">₹{flag.savingsPotential.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggested Negotiation Script */}
      <div className="bg-[#10271D] text-white rounded-3xl p-6 sm:p-8 shadow-md font-sans">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-5 h-5 text-[#8BB69E]" />
          <h3 className="text-lg font-bold font-heading text-white">AI-GENERATED CONTRACTOR NEGOTIATION SCRIPT</h3>
        </div>
        <div className="p-4 rounded-2xl bg-white/05 border border-white/10 text-xs font-mono text-white/80 space-y-2 leading-relaxed">
          <p>"Hi [Contractor Name], we reviewed the BOQ quotation against CPWD DSR 2026 rate benchmarks for Western Pune."</p>
          <p>"We noticed the M25 RCC shuttering is quoted at ₹580/sq.ft, whereas current market material rate is ₹420/sq.ft. Additionally, external plastering appears under both structural and finishing line items. If we realign these to standard market rates, the target contract value comes to ₹64.68 Lakhs. Let's discuss finalizing at this figure."</p>
        </div>
      </div>

    </div>
  );
};

export default AppQuoteVerification;
