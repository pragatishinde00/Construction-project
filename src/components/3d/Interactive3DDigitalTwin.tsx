import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import { Compass, Move, Home } from 'lucide-react';

interface MaterialOption {
  id: string;
  name: string;
  category: 'Structure' | 'Facade' | 'Flooring' | 'Roof';
  costImpact: number; // In INR delta
  carbonImpact: number; // In Tons CO2e delta
  colorHex: string;
}

const MATERIALS: MaterialOption[] = [
  { id: 'mat1', name: 'M25 RCC Concrete', category: 'Structure', costImpact: 0, carbonImpact: 0, colorHex: '#8E9A92' },
  { id: 'mat2', name: 'AAC Eco Bricks', category: 'Structure', costImpact: -45000, carbonImpact: -3.2, colorHex: '#A2B5A8' },
  { id: 'mat3', name: 'Double-Glazed Low-E Glass', category: 'Facade', costImpact: 85000, carbonImpact: -1.8, colorHex: '#8BB69E' },
  { id: 'mat4', name: 'Italian Marble Flooring', category: 'Flooring', costImpact: 420000, carbonImpact: 2.4, colorHex: '#F0EFEA' },
  { id: 'mat5', name: 'Vitrified Premium Tiles', category: 'Flooring', costImpact: 120000, carbonImpact: 0.5, colorHex: '#D1D9D4' },
  { id: 'mat6', name: 'Insulated Green Roof Deck', category: 'Roof', costImpact: 65000, carbonImpact: -4.5, colorHex: '#2D6A4F' },
];

import { VillaScene } from './VillaScene';

export const Interactive3DDigitalTwin: React.FC = () => {
  const { project, estimatedCost, durationMonths } = useProject();

  // 3D View State
  const [viewStyle, setViewStyle] = useState<'r3f' | 'floor_stack'>('r3f');
  const [cameraMode, setCameraMode] = useState<'realistic' | 'blueprint' | 'construction'>('realistic');
  const [activeFloorLayer, setActiveFloorLayer] = useState<'all' | 'ground' | 'floor1' | 'roof'>('all');
  const [constructionStage, setConstructionStage] = useState<number>(1.0); // 0.3 = Foundation, 0.65 = Structure, 1.0 = Finishing
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialOption>(MATERIALS[0]);
  const [wallColor, setWallColor] = useState('#2D6A4F');
  const [timeOfDay, setTimeOfDay] = useState<'day' | 'sunset' | 'night'>('day');
  const [rotationAngle, setRotationAngle] = useState(25);
  const zoomLevel = 1;

  // Computed Live Metrics
  const liveCost = estimatedCost + selectedMaterial.costImpact;
  const liveCarbon = Math.round((project.plotSize * 0.018 * project.floors + selectedMaterial.carbonImpact) * 10) / 10;
  const liveDuration = durationMonths;

  return (
    <div className="bg-[#10271D] text-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 border border-[#10271D] relative overflow-hidden font-sans">
      
      {/* Top Controls Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#2D6A4F] flex items-center justify-center text-white font-bold">
            <Compass className="w-4 h-4 text-[#8BB69E]" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-white">INTERACTIVE 3D DIGITAL TWIN</h3>
            <span className="text-[10px] text-[#8BB69E]">THREE.JS @REACT-THREE/FIBER ENGINE ACTIVE</span>
          </div>
        </div>

        {/* View Mode & Engine Style Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewStyle('r3f')}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              viewStyle === 'r3f' ? 'bg-[#2D6A4F] text-white border border-[#8BB69E]' : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Move className="w-3.5 h-3.5" />
            <span>3D Canvas View</span>
          </button>

          <button
            onClick={() => setViewStyle('floor_stack')}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              viewStyle === 'floor_stack' ? 'bg-[#2D6A4F] text-white border border-[#8BB69E]' : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Floor Layer View</span>
          </button>

          <div className="h-4 w-px bg-white/20 mx-1" />

          {(['realistic', 'blueprint', 'construction'] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setCameraMode(m);
                if (m === 'construction') setConstructionStage(0.65);
                else setConstructionStage(1.0);
              }}
              className={`px-2.5 py-1.5 rounded-xl uppercase font-bold text-[10px] transition-all cursor-pointer ${
                cameraMode === m ? 'bg-[#2D6A4F] text-white border border-[#8BB69E]' : 'bg-white/10 text-white/60 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D Canvas Container */}
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#0A1A13] border border-white/15 flex items-center justify-center">
        
        {viewStyle === 'r3f' ? (
          <VillaScene mode={cameraMode} constructionProgress={constructionStage} />
        ) : (
          <>
            {/* Dynamic Daylight Background Wash */}
            <div
              className={`absolute inset-0 transition-colors duration-700 pointer-events-none ${
                timeOfDay === 'day'
                  ? 'bg-gradient-to-b from-[#1A3D2F]/80 via-[#0A1A13] to-[#0A1A13]'
                  : timeOfDay === 'sunset'
                  ? 'bg-gradient-to-b from-amber-900/40 via-[#0A1A13] to-[#0A1A13]'
                  : 'bg-black/90'
              }`}
            />

            {/* 3D Isometric / Walkthrough Visual Simulation */}
            <div
              className="relative transition-all duration-300 flex items-center justify-center"
              style={{
                transform: `rotate3d(0.5, 1, 0, ${rotationAngle}deg) scale(${zoomLevel})`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Simulated 3D Building Floors Stack */}
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 border-2 border-dashed border-[#8BB69E]/40 rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between">
                
                {/* Roof Deck Layer */}
                {(activeFloorLayer === 'all' || activeFloorLayer === 'roof') && (
                  <div
                    className="h-20 rounded-xl border border-white/30 p-3 shadow-2xl transition-all flex items-center justify-between"
                    style={{ backgroundColor: selectedMaterial.colorHex, opacity: 0.9 }}
                  >
                    <span className="text-[10px] font-mono font-bold text-black bg-white/80 px-2 py-0.5 rounded">
                      ROOF DECK LAYER
                    </span>
                    <span className="text-xs font-mono font-bold text-black">{selectedMaterial.name}</span>
                  </div>
                )}

                {/* First Floor Layer */}
                {(activeFloorLayer === 'all' || activeFloorLayer === 'floor1') && (
                  <div
                    className="h-24 rounded-xl border border-white/30 p-4 shadow-xl transition-all flex items-center justify-between"
                    style={{ backgroundColor: wallColor }}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-white bg-black/40 px-2 py-0.5 rounded">
                        1ST FLOOR BEDROOMS & BALCONY
                      </span>
                      <div className="text-xs font-mono text-white/90">230mm RCC Beam Frame</div>
                    </div>
                  </div>
                )}

                {/* Ground Floor Layer */}
                {(activeFloorLayer === 'all' || activeFloorLayer === 'ground') && (
                  <div
                    className="h-28 rounded-xl border border-white/30 p-4 shadow-2xl transition-all flex items-center justify-between"
                    style={{ backgroundColor: '#1A3A2C' }}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-white bg-black/40 px-2 py-0.5 rounded">
                        GROUND FLOOR LIVING & KITCHEN
                      </span>
                      <div className="text-xs font-mono text-[#8BB69E]">Double Glazed Low-E Entrance</div>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </>
        )}

        {/* Floating Top Left Controls */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 font-mono text-xs">
          <div className="bg-black/60 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-xl font-bold text-[#8BB69E]">
            {cameraMode === 'construction' ? 'CAMERA: CONSTRUCTION VIEW' : `CAMERA: ${cameraMode.toUpperCase()} 360°`}
          </div>
        </div>

        {/* Floating Top Right Time-of-Day Selector */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/15 p-1.5 rounded-xl font-mono text-[10px]">
          {(['day', 'sunset', 'night'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeOfDay(t)}
              className={`px-2.5 py-1 rounded-lg uppercase font-bold transition-all cursor-pointer ${
                timeOfDay === t ? 'bg-[#2D6A4F] text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Floating Bottom Left Layer Controls */}
        <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/15 p-1.5 rounded-xl font-mono text-[10px]">
          <span className="text-white/60 font-bold px-2">LAYERS:</span>
          {(['all', 'ground', 'floor1', 'roof'] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setActiveFloorLayer(layer)}
              className={`px-2.5 py-1 rounded-lg uppercase font-bold transition-all cursor-pointer ${
                activeFloorLayer === layer ? 'bg-[#2D6A4F] text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>

        {/* Rotation Slider */}
        <div className="absolute bottom-4 right-4 z-20 bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-xl font-mono text-[10px] flex items-center gap-2">
          <span className="text-white/60">ROTATE:</span>
          <input
            type="range"
            min={-90}
            max={90}
            value={rotationAngle}
            onChange={(e) => setRotationAngle(Number(e.target.value))}
            className="w-24 accent-[#8BB69E]"
          />
        </div>

      </div>

      {/* Material & Color Swappers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 font-mono text-xs">
        
        {/* Material Selection */}
        <div className="space-y-3 bg-white/05 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between text-[#8BB69E] font-bold">
            <span>INTERACTIVE MATERIAL SWAPPER</span>
            <span>INSTANT BOQ CALCULATION</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {MATERIALS.map((mat) => (
              <button
                key={mat.id}
                onClick={() => setSelectedMaterial(mat)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedMaterial.id === mat.id
                    ? 'bg-[#2D6A4F] text-white border-[#8BB69E]'
                    : 'bg-white/05 border-white/10 text-white/70 hover:bg-white/10'
                }`}
              >
                <div className="font-bold text-[11px] truncate">{mat.name}</div>
                <div className="text-[9px] text-[#8BB69E] mt-0.5">
                  {mat.costImpact >= 0 ? `+₹${mat.costImpact.toLocaleString()}` : `-₹${Math.abs(mat.costImpact).toLocaleString()}`}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Exterior Facade Color Swapper */}
        <div className="space-y-3 bg-white/05 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between text-[#8BB69E] font-bold">
            <span>FACADE ACCENT FINISH COLOR</span>
            <span>WEATHER PROOF COATING</span>
          </div>
          <div className="flex items-center gap-3 pt-2">
            {['#2D6A4F', '#1B3D2F', '#40916C', '#2B4C3F', '#D1D9D4'].map((color) => (
              <button
                key={color}
                onClick={() => setWallColor(color)}
                className={`w-10 h-10 rounded-xl border-2 transition-transform cursor-pointer ${
                  wallColor === color ? 'scale-110 border-white' : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Real-time Recalculated Project Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 font-mono text-xs">
        <div className="p-3.5 rounded-2xl bg-white/05 border border-white/10">
          <span className="text-white/60 text-[10px] block">LIVE ESTIMATED COST</span>
          <span className="font-extrabold text-lg text-white">₹{(liveCost / 100000).toFixed(2)} Lakhs</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/05 border border-white/10">
          <span className="text-white/60 text-[10px] block">CRITICAL PATH DURATION</span>
          <span className="font-extrabold text-lg text-white">{liveDuration} Months</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/05 border border-white/10">
          <span className="text-white/60 text-[10px] block">ACTIVE MATERIAL IMPACT</span>
          <span className="font-extrabold text-lg text-[#8BB69E]">{selectedMaterial.name}</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/05 border border-white/10">
          <span className="text-white/60 text-[10px] block">CARBON EMBODIED</span>
          <span className="font-extrabold text-lg text-[#8BB69E]">{liveCarbon} Tons CO₂e</span>
        </div>
      </div>

    </div>
  );
};

export default Interactive3DDigitalTwin;
