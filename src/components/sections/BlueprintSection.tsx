import React, { useState } from 'react';
import { Layers, Compass, Ruler, Cpu, Check, Activity, FileText, ArrowUpRight } from 'lucide-react';

export const BlueprintSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'blueprint' | 'plan'>('blueprint');
  const [showDimensions, setShowDimensions] = useState(true);

  return (
    <section id="blueprint" className="relative w-full py-24 bg-[#FAFBF7] border-y border-[#18221B]/10 overflow-hidden blueprint-grid">
      {/* Background Soft Green Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#2E5A44]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '12s' }} />
              SECTION 02 — ARCHITECTURAL BLUEPRINT ENGINE
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
              Every Great Home Starts With A <br />
              <span className="gradient-text-accent">Perfect Plan.</span>
            </h2>
            <p className="text-[#5C6B61] mt-3 text-lg max-w-xl">
              AI understands your architectural design, RCC structural load distributions, and material quantities before construction begins.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 bg-white/90 p-1.5 rounded-2xl border border-[#18221B]/10 backdrop-blur-xl shadow-sm">
            <button
              onClick={() => setActiveTab('blueprint')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all flex items-center gap-2 ${
                activeTab === 'blueprint'
                  ? 'bg-[#2E5A44] text-white shadow-md shadow-[#2E5A44]/20'
                  : 'text-[#5C6B61] hover:text-[#18221B]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              CAD Architectural Drafter
            </button>
            <button
              onClick={() => setActiveTab('plan')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all flex items-center gap-2 ${
                activeTab === 'plan'
                  ? 'bg-[#2E5A44] text-white shadow-md shadow-[#2E5A44]/20'
                  : 'text-[#5C6B61] hover:text-[#18221B]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              2D Floor Plan
            </button>
            <button
              onClick={() => setShowDimensions(!showDimensions)}
              className={`px-3 py-2 rounded-xl text-xs font-mono border transition-all ${
                showDimensions
                  ? 'border-[#2E5A44] text-[#2E5A44] bg-[#2E5A44]/10'
                  : 'border-[#18221B]/10 text-gray-400 hover:text-[#18221B]'
              }`}
              title="Toggle Dimensions"
            >
              <Ruler className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main CAD Interactive Display & Project Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Architectural Drawing Display */}
          <div className="lg:col-span-8 bg-white/90 border border-[#2E5A44]/30 rounded-3xl p-6 relative min-h-[480px] flex flex-col justify-between overflow-hidden shadow-xl shadow-[#2E5A44]/5">
            {/* Header Metadata */}
            <div className="flex items-center justify-between text-xs font-mono text-[#2E5A44] pb-3 border-b border-[#2E5A44]/15">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#2E5A44] animate-ping"></span>
                  NEXBUILD CAD-v4.2
                </span>
                <span>•</span>
                <span>PROJECT: RESIDENTIAL VILLA A-01</span>
              </div>
              <div className="hidden sm:flex items-center gap-4">
                <span>SCALE: 1:100</span>
                <span>TYPE: RCC FRAMED</span>
              </div>
            </div>

            {/* View Switching */}
            {activeTab === 'blueprint' ? (
              <div className="w-full h-[400px] md:h-[460px] my-4 relative bg-[#F4F6F1] rounded-2xl border border-[#2E5A44]/20 p-6 flex flex-col justify-between blueprint-grid-fine overflow-hidden">
                {/* Elevation Architectural CAD SVG Wireframe */}
                <div className="w-full h-full relative flex items-center justify-center">
                  <svg className="w-full h-full max-h-[360px]" viewBox="0 0 800 450" fill="none" stroke="#2E5A44">
                    {/* Ground Line */}
                    <line x1="40" y1="380" x2="760" y2="380" strokeWidth="2.5" stroke="#18221B" />
                    <line x1="40" y1="390" x2="760" y2="390" strokeWidth="1" strokeDasharray="4 4" stroke="#5C6B61" />

                    {/* RCC Footing & Foundation Lines */}
                    <rect x="120" y="380" width="560" height="20" fill="#2E5A44" fillOpacity="0.08" strokeWidth="1.5" />
                    
                    {/* Ground Floor Massing */}
                    <rect x="140" y="240" width="520" height="140" fill="#2E5A44" fillOpacity="0.04" strokeWidth="2" />
                    {/* Living Room Large Glass Facade */}
                    <rect x="170" y="260" width="180" height="120" strokeWidth="1.5" strokeDasharray="2 2" />
                    <line x1="260" y1="260" x2="260" y2="380" strokeWidth="1" />

                    {/* Ground Entrance Pivot Door Panel */}
                    <rect x="370" y="260" width="90" height="120" strokeWidth="1.5" fill="#2E5A44" fillOpacity="0.1" />
                    <circle cx="440" cy="320" r="3" fill="#2E5A44" />

                    {/* First Floor Cantilevered Overhang */}
                    <rect x="100" y="100" width="600" height="140" fill="#2E5A44" fillOpacity="0.06" strokeWidth="2.5" />
                    
                    {/* Upper Master Window Glazing */}
                    <rect x="220" y="120" width="360" height="100" strokeWidth="1.5" strokeDasharray="3 3" />
                    <line x1="340" y1="120" x2="340" y2="220" strokeWidth="1" />
                    <line x1="460" y1="120" x2="460" y2="220" strokeWidth="1" />

                    {/* Top Roof Parapet Deck */}
                    <line x1="80" y1="100" x2="720" y2="100" strokeWidth="3" stroke="#2E5A44" />

                    {/* Dimension Marker Annotations */}
                    {showDimensions && (
                      <g stroke="#2E5A44" strokeWidth="1" fontSize="11" fontFamily="monospace" fill="#2E5A44">
                        {/* Horizontal Width */}
                        <line x1="140" y1="420" x2="660" y2="420" strokeWidth="1.5" />
                        <line x1="140" y1="410" x2="140" y2="430" />
                        <line x1="660" y1="410" x2="660" y2="430" />
                        <text x="370" y="415" textAnchor="middle">15.90 m (WIDTH)</text>

                        {/* Height */}
                        <line x1="730" y1="100" x2="730" y2="380" strokeWidth="1.5" />
                        <line x1="720" y1="100" x2="740" y2="100" />
                        <line x1="720" y1="380" x2="740" y2="380" />
                        <text x="745" y="245" textAnchor="start">7.20 m (G+1 HEIGHT)</text>
                      </g>
                    )}
                  </svg>

                  {showDimensions && (
                    <>
                      <div className="absolute top-4 left-4 bg-white/90 border border-[#2E5A44]/30 px-3 py-1.5 rounded-lg text-xs font-mono text-[#2E5A44] shadow-sm">
                        Built-Up Area: 208.50 m²
                      </div>
                      <div className="absolute bottom-6 right-4 bg-white/90 border border-[#2E5A44]/30 px-3 py-1.5 rounded-lg text-xs font-mono text-[#2E5A44] shadow-sm">
                        RCC Framed Structural Envelope
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              /* 2D Floor Plan View */
              <div className="w-full h-[400px] md:h-[460px] my-4 relative bg-[#F4F6F1] rounded-2xl border border-[#2E5A44]/20 p-6 flex flex-col justify-between blueprint-grid-fine">
                <div className="w-full h-full border-2 border-[#2E5A44] relative p-4 flex flex-col justify-between bg-white/50">
                  <div className="absolute top-2 left-3 text-[10px] font-mono text-[#2E5A44] font-bold">
                    GROUND FLOOR PLAN — 208.50 m²
                  </div>
                  <div className="w-full h-full border border-dashed border-[#2E5A44]/40 flex flex-col">
                    <div className="h-1/2 border-b border-[#2E5A44]/50 flex">
                      <div className="w-1/2 border-r border-[#2E5A44]/50 p-4 flex flex-col justify-between bg-[#2E5A44]/5">
                        <span className="text-xs font-mono font-bold text-[#18221B]">LIVING AREA (6.0m x 5.2m)</span>
                        <span className="text-[10px] font-mono text-[#5C6B61]">150mm RCC Slab • Low-E Glass Facade</span>
                      </div>
                      <div className="w-1/2 p-4 flex flex-col justify-between">
                        <span className="text-xs font-mono font-bold text-[#18221B]">KITCHEN & DINING (5.1m x 4.2m)</span>
                        <span className="text-[10px] font-mono text-[#2E5A44]">Plumbing Conduit & Island Counter</span>
                      </div>
                    </div>
                    <div className="h-1/2 flex">
                      <div className="w-1/3 border-r border-[#2E5A44]/50 p-4 flex flex-col justify-between">
                        <span className="text-xs font-mono font-bold text-[#18221B]">CAR PORCH</span>
                        <span className="text-[10px] font-mono text-[#5C6B61]">5.2m x 5.4m</span>
                      </div>
                      <div className="w-1/3 border-r border-[#2E5A44]/50 p-4 flex flex-col justify-between bg-[#2E5A44]/5">
                        <span className="text-xs font-mono font-bold text-[#18221B]">FOYER & STAIRS</span>
                        <span className="text-[10px] font-mono text-[#5C6B61]">Floating Stair Core</span>
                      </div>
                      <div className="w-1/3 p-4 flex flex-col justify-between">
                        <span className="text-xs font-mono font-bold text-[#18221B]">UTILITY / BATH</span>
                        <span className="text-[10px] font-mono text-[#5C6B61]">2.4m x 2.1m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom CAD Bar */}
            <div className="flex items-center justify-between text-xs font-mono text-[#5C6B61] pt-3 border-t border-[#2E5A44]/15">
              <div className="flex items-center gap-2 text-[#2E5A44] font-semibold">
                <Activity className="w-4 h-4 animate-pulse text-[#2E5A44]" />
                <span>AI Live Scanning Structure... 100% Load Verified</span>
              </div>
              <span>IS 456 & IS 875 Compliant</span>
            </div>
          </div>

          {/* Right Column: Project Summary & AI Specs */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="bg-white/90 border border-[#2E5A44]/20 rounded-3xl p-6 shadow-sm backdrop-blur-xl">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#2E5A44] font-bold mb-4 flex items-center justify-between">
                <span>Project Summary</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#2E5A44]/10 text-[10px]">A-01</span>
              </h3>
              <div className="space-y-3 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b border-[#18221B]/5">
                  <span className="text-[#5C6B61]">Plot Size</span>
                  <span className="text-[#18221B] font-semibold">12.00m x 18.00m</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#18221B]/5">
                  <span className="text-[#5C6B61]">Built-Up Area</span>
                  <span className="text-[#18221B] font-semibold">208.50 m²</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#18221B]/5">
                  <span className="text-[#5C6B61]">Total Floors</span>
                  <span className="text-[#18221B] font-semibold">G + 1 Residential</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#18221B]/5">
                  <span className="text-[#5C6B61]">Structure Type</span>
                  <span className="text-[#2E5A44] font-bold">RCC Framed Structure</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#18221B]/5">
                  <span className="text-[#5C6B61]">Estimated Cost</span>
                  <span className="text-[#2E5A44] font-bold text-sm">₹58,40,000</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#5C6B61]">Estimated Duration</span>
                  <span className="text-[#2E5A44] font-semibold">11 Months</span>
                </div>
              </div>
            </div>

            <div className="bg-white/90 border border-[#2E5A44]/20 rounded-3xl p-6 shadow-sm backdrop-blur-xl flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#2E5A44] font-bold mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#2E5A44]" />
                  AI Structural Analysis
                </h3>

                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-[#2E5A44]/5 border border-[#2E5A44]/15 flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2E5A44] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#18221B]">RCC Beam Spacing Optimization</div>
                      <div className="text-[11px] text-[#5C6B61]">Saved 1.2 Tons of rebar steel in ground floor slab S-02.</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#2E5A44]/5 border border-[#2E5A44]/15 flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2E5A44] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#18221B]">Thermal Envelope Calculation</div>
                      <div className="text-[11px] text-[#5C6B61]">Low-E glass coating reduces HVAC power demand by 18%.</div>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="#dashboard"
                className="mt-4 w-full py-3 rounded-2xl bg-[#2E5A44]/10 hover:bg-[#2E5A44]/20 border border-[#2E5A44]/30 text-[#2E5A44] text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <span>Export Engineering Report</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
