import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, ShieldCheck, CheckCircle2, Cpu } from 'lucide-react';


// Eager load frame images using Vite glob import sorted numerically (1 to 50)
const frameModules = import.meta.glob<string>('../asset/frames/*.png', { eager: true, import: 'default' });
const frameUrls = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/frame-(\d+)/)?.[1] || '0', 10);
    const numB = parseInt(b.match(/frame-(\d+)/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map((key) => frameModules[key]);

const STAGE_LABELS = [
  { min: 0, max: 0.15, text: '01 / YOUR DREAM HOME', stage: 'EXCAVATION & FOUNDATION' },
  { min: 0.15, max: 0.30, text: '02 / STRUCTURAL PLAN', stage: 'RCC COLUMNS & FOOTINGS' },
  { min: 0.30, max: 0.45, text: '03 / RCC FRAME', stage: 'SLAB & BEAM ERECTION' },
  { min: 0.45, max: 0.60, text: '04 / MATERIAL INTELLIGENCE', stage: 'MASONRY & WALL ENCLOSURE' },
  { min: 0.60, max: 0.75, text: '05 / COST + TIMELINE', stage: 'WINDOWS & FACADE GLAZING' },
  { min: 0.75, max: 0.90, text: '06 / AI OPTIMIZATION', stage: 'EXTERIOR FINISHES & WOOD LOUVERS' },
  { min: 0.90, max: 1.01, text: '07 / READY TO BUILD', stage: 'COMPLETED RESIDENTIAL VILLA' },
];

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const preloadedImagesRef = useRef<HTMLImageElement[]>([]);
  const activeFrameIndexRef = useRef<number>(0);
  
  const [loadedCount, setLoadedCount] = useState(0);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  // Draw a frame image onto the canvas with cover fit and proper transform scaling
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = preloadedImagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (width === 0 || height === 0) return;

    // Reset canvas buffer size to device pixel ratio if container size changed
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    // ALWAYS reset transform before scaling to prevent cumulative scale bugs
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Aspect ratio cover positioning
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    } else {
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    activeFrameIndexRef.current = index;
  }, []);

  // Preload all 50 frames synchronously into HTMLImageElement cache
  useEffect(() => {
    let isMounted = true;
    const loadedImgs: HTMLImageElement[] = [];
    let count = 0;

    frameUrls.forEach((url, idx) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        if (!isMounted) return;
        count++;
        setLoadedCount(count);
        // Draw frame 0 immediately when loaded
        if (idx === 0) {
          drawFrame(0);
        }
      };
      loadedImgs[idx] = img;
    });

    preloadedImagesRef.current = loadedImgs;

    return () => {
      isMounted = false;
    };
  }, [drawFrame]);

  // Handle window scroll & resize events
  useEffect(() => {
    let ticking = false;

    const handleScrollOrResize = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        ticking = false;
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const scrollableDist = rect.height - window.innerHeight;
        if (scrollableDist <= 0) return;

        const currentScroll = Math.max(0, -rect.top);
        const progress = Math.min(1, currentScroll / scrollableDist);

        // Map progress (0..1) to frame index (0..49)
        const frameIdx = Math.min(
          frameUrls.length - 1,
          Math.floor(progress * frameUrls.length)
        );

        setCurrentProgress(progress);
        setCurrentFrameIndex(frameIdx);

        // Draw current frame onto canvas
        drawFrame(frameIdx);
      });
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize);
    
    // Initial trigger
    handleScrollOrResize();

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [drawFrame]);

  const activeStage =
    STAGE_LABELS.find((s) => currentProgress >= s.min && currentProgress <= s.max) ||
    STAGE_LABELS[0];

  return (
    <div ref={containerRef} id="hero" className="relative w-full h-[320vh] bg-[#FAFBF7]">
      {/* Sticky Fullscreen Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Background Villa Construction Image Sequence Canvas (Camera 100% Locked & Static) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          style={{ opacity: loadedCount > 0 ? 1 : 0 }}
        />

        {/* Ultra-subtle ambient readability gradient behind text on left - Villa is 100% visible */}
        <div className="absolute top-0 left-0 bottom-0 w-full sm:w-[460px] md:w-[520px] bg-gradient-to-r from-[#FAFBF7]/60 via-[#FAFBF7]/20 to-transparent pointer-events-none z-10" />

        {/* Main Architectural Editorial Layout — Left Aligned (20px mobile, 32px sm, 48px md, 64px lg/xl) */}
        <div className="w-full h-full flex items-center pl-5 sm:pl-8 md:pl-12 lg:pl-16 relative z-20 pointer-events-none">
          <div className="max-w-xl pt-12 md:pt-16 pointer-events-auto">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#10271D]/15 backdrop-blur-md shadow-sm mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse"></span>
              <span className="text-[11px] font-mono tracking-wide text-[#10271D] font-bold uppercase">
                THE AI CONSTRUCTION CO-PILOT
              </span>
              <span className="text-[#10271D]/20">•</span>
              <span className="text-[11px] font-bold text-[#2D6A4F]">
                Plan. Estimate. Optimize. Build.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-[#10271D] dark:text-white tracking-tight leading-[1.08] mb-5 [text-shadow:_0_1px_12px_rgba(255,255,255,0.9)]"
            >
              BUILD SMARTER <br />
              <span className="text-[#2D6A4F] dark:text-[#8BB69E]">WITH AI.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-[#3F5A4C] dark:text-white/80 font-semibold leading-relaxed mb-7 max-w-lg [text-shadow:_0_1px_8px_rgba(255,255,255,0.9)]"
            >
              Plan, estimate, optimize, and manage construction projects with your AI Construction Co-Pilot.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8"
            >
              <Link
                to="/signup"
                className="px-7 py-3.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-semibold text-xs tracking-wide shadow-md shadow-[#2E5A44]/25 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Start Building</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="#how-it-works"
                className="px-7 py-3.5 rounded-full bg-white/95 dark:bg-[#10271D]/90 hover:bg-white border border-[#10271D]/20 dark:border-white/20 text-[#10271D] dark:text-white font-bold text-xs tracking-wide backdrop-blur-md shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#2D6A4F] dark:text-[#8BB69E]" />
                <span>Watch Demo</span>
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="flex flex-wrap items-center gap-4 text-[11px] text-[#3F5A4C] font-mono font-bold [text-shadow:_0_1px_6px_rgba(255,255,255,0.9)]"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" />
                96% Cost Accuracy
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#2D6A4F]" />
                RCC Frame Analysis
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2D6A4F]" />
                IS 456 Compliant
              </span>
            </motion.div>
          </div>
        </div>

        {/* Top Right Floating Stage Overlay */}
        <div className="absolute top-8 right-6 md:right-12 z-30 pointer-events-none">
          <div className="bg-white/95 border border-[#18221B]/10 px-4 py-2.5 rounded-2xl backdrop-blur-xl shadow-md flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2E5A44] animate-ping"></span>
            <div>
              <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#2E5A44]">
                {activeStage.text}
              </div>
              <div className="text-xs font-semibold text-[#18221B]">{activeStage.stage}</div>
            </div>
          </div>
        </div>

        {/* Bottom Right Synchronized Construction Progress Bar */}
        <div className="absolute bottom-8 right-6 md:right-12 z-30 pointer-events-none">
          <div className="bg-white/95 border border-[#18221B]/10 px-5 py-3 rounded-2xl backdrop-blur-xl shadow-md flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6B61]">
                Construction Progress
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-base font-extrabold font-mono text-[#2E5A44]">
                  {Math.round(currentProgress * 100)}%
                </span>
                <span className="text-[10px] font-mono text-[#5C6B61]">
                  (Frame {currentFrameIndex + 1}/50)
                </span>
              </div>
            </div>

            <div className="w-36 h-2 bg-[#E4E8E3] rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-[#2E5A44] to-[#437A5D] rounded-full transition-all duration-75"
                style={{ width: `${Math.round(currentProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Preload Status Indicator */}
        {loadedCount < frameUrls.length && (
          <div className="absolute bottom-8 left-8 z-30 text-[11px] font-mono text-[#5C6B61] bg-white/90 px-3.5 py-1.5 rounded-full border border-black/10 shadow-sm">
            Loading Construction Frames ({loadedCount}/{frameUrls.length})
          </div>
        )}
      </div>
    </div>
  );
};
