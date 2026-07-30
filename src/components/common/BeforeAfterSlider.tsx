import React, { useState } from 'react';
import { Sparkles, Layers } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeLabel = 'Raw 2D Blueprint',
  afterLabel = 'Finished 3D AI Villa',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 select-none">
      <div className="flex items-center justify-between font-mono text-xs px-2">
        <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold">
          <Layers className="w-4 h-4" />
          <span>{beforeLabel}</span>
        </div>

        <div className="text-[#2D6A4F] dark:text-[#8BB69E] font-bold">
          ← DRAG SLIDER TO COMPARE →
        </div>

        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold">
          <Sparkles className="w-4 h-4" />
          <span>{afterLabel}</span>
        </div>
      </div>

      {/* Slider Container */}
      <div
        className="relative h-96 sm:h-[480px] w-full rounded-3xl overflow-hidden border border-[#10271D]/15 dark:border-white/15 shadow-2xl cursor-ew-resize"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* AFTER IMAGE (Finished Villa Rendering) */}
        <div className="absolute inset-0 bg-[#0B1712]">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
            alt="Finished Modern Villa"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-3.5 py-1.5 rounded-xl backdrop-blur-md text-xs font-mono font-bold">
            ✦ AI GENERATED FINISHED VILLA
          </div>
        </div>

        {/* BEFORE IMAGE (Blueprint CAD Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <div className="absolute inset-0 bg-[#071318] w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
              alt="Raw Blueprint Cad"
              className="w-full h-full object-cover grayscale contrast-125 opacity-70"
            />
            {/* Blueprint Grid Overlay Line effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c715_1px,transparent_1px),linear-gradient(to_bottom,#0284c715_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>
          <div className="absolute top-4 left-4 bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 px-3.5 py-1.5 rounded-xl backdrop-blur-md text-xs font-mono font-bold">
            📐 VECTOR CAD FLOORPLAN BLUEPRINT
          </div>
        </div>

        {/* DRAG HANDLE BAR */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#10271D] shadow-2xl flex items-center justify-center font-bold text-sm border-2 border-[#10271D]">
            ⇆
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
