import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NexBuildLogo } from '../common/NexBuildLogo';

// Eager load frame images sorted numerically (1 to 50)
const frameModules = import.meta.glob<string>('../asset/frames/*.png', { eager: true, import: 'default' });
const frameUrls = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/frame-(\d+)/)?.[1] || '0', 10);
    const numB = parseInt(b.match(/frame-(\d+)/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map((key) => frameModules[key]);

interface AuthLayoutProps {
  type: 'login' | 'signup';
  title: string;
  subtitle: string;
  badgeText: string;
  altLinkText: string;
  altLinkAction: string;
  altLinkTo: string;
  children: React.ReactNode;
  activeInputIndex?: number;
}

const STAGES = [
  { id: 0, label: '01 RCC FRAME', frameIdx: 14, tag: 'STRUCTURAL ERECTION' },
  { id: 1, label: '02 MASONRY', frameIdx: 29, tag: 'WALL ENCLOSURE' },
  { id: 2, label: '03 TURNKEY VILLA', frameIdx: 49, tag: 'COMPLETED RESIDENTIAL VILLA' },
];

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  title,
  subtitle,
  badgeText,
  altLinkText,
  altLinkAction,
  altLinkTo,
  children,
  activeInputIndex = 2,
}) => {
  const [manualStageIdx, setManualStageIdx] = useState<number | null>(null);

  // Determine active frame based on manual selection or focused input (clamp negative values to default stage)
  const safeInputIdx = activeInputIndex < 0 ? STAGES.length - 1 : Math.min(activeInputIndex, STAGES.length - 1);
  const currentStageIdx = manualStageIdx !== null ? manualStageIdx : safeInputIdx;
  const activeStage = STAGES[currentStageIdx] || STAGES[STAGES.length - 1];
  const activeFrameUrl = frameUrls[activeStage.frameIdx] || frameUrls[frameUrls.length - 1] || '';

  return (
    <div className="min-h-screen bg-[#FAFBF7] text-[#10271D] font-sans flex flex-col lg:flex-row relative overflow-hidden">
      
      {/* ================================================== */}
      {/* LEFT SIDE (~55-60%) — ARCHITECTURAL VISUAL BOARD   */}
      {/* ================================================== */}
      <div className="lg:w-[58%] relative min-h-[35vh] lg:min-h-screen bg-[#F5F7F2] border-b lg:border-b-0 lg:border-r border-[#10271D]/10 flex flex-col justify-between p-6 sm:p-8 lg:p-12 overflow-hidden select-none">
        
        {/* Background Villa Frame Renderer with Subtle Zoom */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeStage.frameIdx}
              src={activeFrameUrl}
              alt="Villa Construction Stage"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="w-full h-full object-cover opacity-90 filter brightness-[0.98] contrast-[1.02]"
            />
          </AnimatePresence>

          {/* Architectural Paper Grid Wash */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#10271D]/80 via-transparent to-[#FAFBF7]/40 pointer-events-none" />
          <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />
        </div>

        {/* TOP LEFT — Architectural Project Specs Overlay */}
        <div className="relative z-10 flex items-start justify-between">
          <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-[#10271D]/15 backdrop-blur-xl shadow-lg max-w-xs sm:max-w-sm">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#10271D]/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-ping" />
                <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider">
                  PROJECT SPECIFICATION
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#3F5A4C] font-semibold">
                REV 04.2
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-mono">
              <div>
                <span className="text-[9px] uppercase text-[#3F5A4C] block">PROJECT</span>
                <span className="font-bold text-[#10271D]">DREAM VILLA</span>
              </div>
              <div>
                <span className="text-[9px] uppercase text-[#3F5A4C] block">LOCATION</span>
                <span className="font-bold text-[#10271D]">PUNE, INDIA</span>
              </div>
              <div>
                <span className="text-[9px] uppercase text-[#3F5A4C] block">STRUCTURE</span>
                <span className="font-bold text-[#2D6A4F]">RCC FRAMED</span>
              </div>
              <div>
                <span className="text-[9px] uppercase text-[#3F5A4C] block">FLOORS</span>
                <span className="font-bold text-[#10271D]">G + 1</span>
              </div>
              <div>
                <span className="text-[9px] uppercase text-[#3F5A4C] block">EST. COST</span>
                <span className="font-bold text-[#2D6A4F]">₹58.4 LAKHS</span>
              </div>
              <div>
                <span className="text-[9px] uppercase text-[#3F5A4C] block">TIMELINE</span>
                <span className="font-bold text-[#10271D]">11 MONTHS</span>
              </div>
            </div>
          </div>

          {/* Top Right Stage Selector Pills */}
          <div className="hidden sm:flex flex-col gap-1.5 z-10">
            {STAGES.map((s, idx) => (
              <button
                key={s.label}
                onClick={() => setManualStageIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-bold transition-all backdrop-blur-md text-left flex items-center justify-between gap-3 ${
                  currentStageIdx === idx
                    ? 'bg-[#10271D] text-white shadow-md border border-white/20'
                    : 'bg-white/70 border border-[#10271D]/10 text-[#3F5A4C] hover:bg-white'
                }`}
              >
                <span>{s.label}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F]"></span>
              </button>
            ))}
          </div>
        </div>

        {/* CENTER — Architectural Dimension Markers Overlaid on Villa */}
        <div className="relative z-10 hidden sm:block my-auto">
          {/* Horizontal Dimension Marking */}
          <div className="absolute top-0 left-12 right-12 flex items-center justify-between text-[10px] font-mono text-white/90 font-bold drop-shadow-md">
            <div className="h-4 w-px bg-white/60"></div>
            <div className="flex-1 h-px bg-white/40 border-t border-dashed border-white/60 relative flex items-center justify-center">
              <span className="px-2 py-0.5 rounded bg-black/40 backdrop-blur-md border border-white/20">
                18.40 m SPAN
              </span>
            </div>
            <div className="h-4 w-px bg-white/60"></div>
          </div>

          {/* Elevation Level Annotations */}
          <div className="space-y-6 pt-8 pl-4 border-l border-dashed border-white/40 text-[10px] font-mono text-white drop-shadow-md">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] border border-white" />
              <span className="bg-black/40 px-2 py-0.5 rounded border border-white/20">
                +7.20 m ROOF PARAPET LEVEL
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white border border-[#10271D]" />
              <span className="bg-black/40 px-2 py-0.5 rounded border border-white/20">
                +3.60 m RCC SLAB CASTING LEVEL
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] border border-white" />
              <span className="bg-black/40 px-2 py-0.5 rounded border border-white/20">
                ±0.00 m GROUND EXCAVATION LEVEL
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM — System Ready Status Badge */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#10271D]/90 border border-white/20 text-white backdrop-blur-xl shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F] animate-pulse"></span>
            <span className="text-xs font-mono font-bold tracking-wide">
              AI CONSTRUCTION CO-PILOT
            </span>
            <span className="text-white/30">•</span>
            <span className="text-xs font-mono text-[#8BB69E] font-bold">
              SYSTEM READY
            </span>
          </div>

          <div className="text-[11px] font-mono text-white/80 drop-shadow-md font-semibold">
            {activeStage.tag}
          </div>
        </div>

      </div>

      {/* ================================================== */}
      {/* RIGHT SIDE (~40-45%) — AUTHENTICATION INTERFACE    */}
      {/* ================================================== */}
      <div className="lg:w-[42%] relative min-h-screen bg-[#FAFBF7] flex flex-col justify-between p-6 sm:p-10 lg:p-14 z-20">
        
        {/* CRAZY BLUEPRINT DETAIL — Faint CAD Floor-plan lines wake up on form focus */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-700 bg-[radial-gradient(#2D6A4F_1px,transparent_1px)] [background-size:16px_16px] ${
            activeInputIndex >= 0 ? 'opacity-25' : 'opacity-5'
          }`}
        />

        {/* TOP HEADER — Logo & Alternate Auth Link */}
        <div className="flex items-center justify-between relative z-10 mb-8 sm:mb-12">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-md shadow-[#2E5A44]/20 group-hover:scale-105 transition-transform overflow-hidden border border-[#10271D]/10">
              <NexBuildLogo size={32} />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-extrabold text-lg tracking-tight text-[#10271D]">
                NexBuild
              </span>
              <span className="text-[10px] uppercase font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded bg-[#2E5A44]/10 text-[#2E5A44] border border-[#2E5A44]/20">
                AI
              </span>
            </div>
          </Link>

          <Link
            to={altLinkTo}
            className="text-xs font-mono font-bold text-[#3F5A4C] hover:text-[#10271D] transition-colors"
          >
            {altLinkText} <span className="text-[#2D6A4F] underline ml-1">{altLinkAction}</span>
          </Link>
        </div>

        {/* CENTER AUTH FORM CONTAINER */}
        <div className="w-full max-w-md mx-auto my-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge & Title Header */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[10px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{badgeText}</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-black font-heading text-[#10271D] tracking-tight leading-[1.12]">
                {title.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i === 0 && <br />}
                  </React.Fragment>
                ))}
              </h1>

              <p className="text-xs sm:text-sm text-[#3F5A4C] mt-3 leading-relaxed">
                {subtitle}
              </p>
            </div>

            {/* Form Fields Injected Here */}
            {children}

          </motion.div>
        </div>

        {/* BOTTOM FOOTER — Security Badge */}
        <div className="mt-8 pt-6 border-t border-[#10271D]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#3F5A4C] relative z-10">
          <div className="flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#2D6A4F]" />
            <span>256-Bit Encrypted Workspace</span>
          </div>
          <div>
            <span>© {new Date().getFullYear()} NexBuild</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AuthLayout;
