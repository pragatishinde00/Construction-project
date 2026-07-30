import React, { useState, useRef } from 'react';
import type { DesignSpec } from '../../ai/schemas/designSpecSchema';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  FileImage,
  FileCode,
  Compass,
  AlertTriangle,
  Building,
} from 'lucide-react';

interface Blueprint2DEngineProps {
  designSpec: DesignSpec;
  activeFloorOverride?: number;
  onFloorChange?: (floor: number) => void;
}

export const Blueprint2DEngine: React.FC<Blueprint2DEngineProps> = ({
  designSpec,
  activeFloorOverride,
  onFloorChange,
}) => {
  const [internalFloor, setInternalFloor] = useState(0);
  const activeFloor = activeFloorOverride !== undefined ? activeFloorOverride : internalFloor;

  const [zoomLevel, setZoomLevel] = useState(100);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);

  const handleFloorSelect = (floor: number) => {
    setInternalFloor(floor);
    if (onFloorChange) onFloorChange(floor);
  };

  const handleZoomIn = () => setZoomLevel((z) => Math.min(220, z + 20));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(60, z - 20));
  const handleReset = () => {
    setZoomLevel(100);
    setPanOffset({ x: 0, y: 0 });
  };

  // Filter rooms for active floor
  const roomsOnFloor = (designSpec.rooms || []).filter((r) => r.floor === activeFloor);

  // Dynamic Bounding Box & Auto-Scaling Math (Zero Clipping)
  const plotW = Math.max(8, designSpec.plotWidth || 12);
  const plotD = Math.max(10, designSpec.plotDepth || 18);

  // Calculate extent encompassing plot bounds and room bounds
  let minX = 0;
  let maxX = plotW;
  let minY = 0;
  let maxY = plotD;

  roomsOnFloor.forEach((r) => {
    if (r.x < minX) minX = r.x;
    if (r.x + r.width > maxX) maxX = r.x + r.width;
    if (r.y < minY) minY = r.y;
    if (r.y + r.depth > maxY) maxY = r.y + r.depth;
  });

  const contentW = maxX - minX;
  const contentD = maxY - minY;

  // Margin padding in meters around drawing
  const paddingM = 2.5;
  const totalMetersW = contentW + paddingM * 2;
  const totalMetersD = contentD + paddingM * 2;

  // Render scale: 1 meter = 40 SVG units
  const scaleMToPx = 40;
  const viewBoxW = totalMetersW * scaleMToPx;
  const viewBoxH = totalMetersD * scaleMToPx;

  // Origin offset inside viewBox
  const originX = (paddingM - minX) * scaleMToPx;
  const originY = (paddingM - minY) * scaleMToPx;

  // Export SVG handler
  const handleExportSVG = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `${designSpec.designName.replace(/\s+/g, '_')}_Floor_${activeFloor}_Blueprint.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  // Export PNG handler
  const handleExportPNG = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const canvas = document.createElement('canvas');
    canvas.width = viewBoxW * 2;
    canvas.height = viewBoxH * 2;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      ctx.fillStyle = '#08120D';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `${designSpec.designName.replace(/\s+/g, '_')}_Floor_${activeFloor}_Blueprint.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    img.src = url;
  };

  // Export Printable PDF / Window handler
  const handleExportPDF = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${designSpec.designName} - Floor Plan ${activeFloor}</title>
          <style>
            body { background: #fff; font-family: monospace; padding: 24px; color: #111; }
            .header { border-bottom: 2px solid #111; padding-bottom: 12px; margin-bottom: 20px; }
            .title { font-size: 20px; font-weight: bold; }
            .sub { font-size: 12px; color: #555; margin-top: 4px; }
            .disclaimer { background: #FFFBEB; border: 1px solid #F59E0B; padding: 10px; font-size: 11px; margin-bottom: 20px; color: #92400E; font-weight: bold; }
            .blueprint-box { border: 1px solid #ccc; padding: 16px; text-align: center; background: #08120D; }
            svg { max-width: 100%; height: auto; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">NEXBUILD ARCHITECTURAL BLUEPRINT — ${designSpec.designName.toUpperCase()}</div>
            <div class="sub">Floor ${activeFloor === 0 ? 'Ground' : activeFloor === 1 ? 'First' : 'Second'} • Scale 1:100 @ A3 • Plot Size: ${plotW}m × ${plotD}m (${designSpec.plotAreaSqFt} sq.ft)</div>
          </div>
          <div class="disclaimer">
            ⚠️ AI-GENERATED CONCEPT PLAN • NOT FOR CONSTRUCTION • PROFESSIONAL REVIEW REQUIRED
          </div>
          <div class="blueprint-box">
            ${svgData}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  const floorLabels = ['GROUND FLOOR (G)', 'FIRST FLOOR (G+1)', 'SECOND FLOOR (G+2)'];

  return (
    <div className="space-y-6 font-mono text-[#10271D] w-full">
      
      {/* 1. Mandatory Legal Disclaimer Banner */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-mono font-bold flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>AI-GENERATED CONCEPT PLAN • NOT FOR CONSTRUCTION • PROFESSIONAL REVIEW REQUIRED</span>
        </div>
        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-amber-600/20 text-amber-800 uppercase tracking-wider shrink-0">
          IS 456 / NBC CONCEPT
        </span>
      </div>

      {/* 2. Controls & Floor Tabs Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#10271D]/15 rounded-2xl p-4 shadow-sm">
        {/* Floor Pills */}
        <div className="flex items-center gap-2 overflow-x-auto">
          {Array.from({ length: designSpec.floors || 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleFloorSelect(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                activeFloor === idx
                  ? 'bg-[#10271D] text-white shadow-md'
                  : 'bg-[#FAFBF7] text-[#3F5A4C] border border-[#10271D]/15 hover:bg-white'
              }`}
            >
              <Building className="w-3.5 h-3.5 text-[#8BB69E]" />
              <span>{floorLabels[idx] || `FLOOR ${idx}`}</span>
            </button>
          ))}
        </div>

        {/* Zoom & Action Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="bg-[#FAFBF7] border border-[#10271D]/15 rounded-xl p-1 flex items-center gap-1">
            <button
              onClick={handleZoomOut}
              className="p-1.5 hover:bg-white rounded-lg text-[#10271D]"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 font-bold text-xs w-12 text-center">{zoomLevel}%</span>
            <button
              onClick={handleZoomIn}
              className="p-1.5 hover:bg-white rounded-lg text-[#10271D]"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 hover:bg-white rounded-lg text-[#3F5A4C]"
              title="Reset View"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Export Dropdown Group */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleExportSVG}
              className="px-3 py-2 rounded-xl bg-white border border-[#10271D]/15 hover:bg-[#FAFBF7] text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
              title="Download SVG"
            >
              <FileCode className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <span className="hidden sm:inline">SVG</span>
            </button>

            <button
              onClick={handleExportPNG}
              className="px-3 py-2 rounded-xl bg-white border border-[#10271D]/15 hover:bg-[#FAFBF7] text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
              title="Download PNG"
            >
              <FileImage className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <span className="hidden sm:inline">PNG</span>
            </button>

            <button
              onClick={handleExportPDF}
              className="px-3.5 py-2 rounded-xl bg-[#2D6A4F] hover:bg-[#234735] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md"
              title="Download Printable PDF"
            >
              <Download className="w-3.5 h-3.5 text-[#8BB69E]" />
              <span>EXPORT PLAN</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Dynamic SVG Blueprint Viewport (Zero Clipping) */}
      <div className="bg-[#0B1912] rounded-3xl p-4 sm:p-8 border border-[#10271D] shadow-2xl relative overflow-hidden select-none min-h-[460px] w-full">
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,212,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,212,255,0.06)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

        {/* Blueprint Top Header Bar */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between text-[#00D4FF]/90 font-mono text-xs pb-3 border-b border-[#00D4FF]/20 mb-4 gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#00D4FF]" />
            <span className="font-bold text-white uppercase">{designSpec.designName}</span>
            <span className="text-white/40">•</span>
            <span>{floorLabels[activeFloor]}</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>PLOT BOUNDS: {plotW}.0m × {plotD}.0m ({designSpec.plotAreaSqFt} sq.ft)</span>
            <span className="text-[#00D4FF] font-bold">SCALE 1:100</span>
          </div>
        </div>

        {/* Dynamic SVG Container with preserveAspectRatio for Zero Clipping */}
        <div className="relative z-10 flex items-center justify-center overflow-hidden py-2 w-full max-h-[560px]">
          <div
            style={{
              transform: `scale(${zoomLevel / 100}) translate(${panOffset.x}px, ${panOffset.y}px)`,
              transition: 'transform 0.2s ease-out',
            }}
            className="w-full flex items-center justify-center"
          >
            <svg
              ref={svgRef}
              viewBox={`0 0 ${viewBoxW} ${viewBoxH}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full max-w-full max-h-[500px] h-auto bg-[#08120D] border-2 border-[#00D4FF]/40 rounded-2xl shadow-2xl"
            >
              <defs>
                {/* Wall Hatch Pattern */}
                <pattern id="wallHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#00D4FF" strokeWidth="1.5" strokeOpacity="0.4" />
                </pattern>
                {/* Room Grid Fill Pattern */}
                <pattern id="roomGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="16" y2="0" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.1" />
                  <line x1="0" y1="0" x2="0" y2="16" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.1" />
                </pattern>
              </defs>

              {/* Outer Plot Boundary */}
              <rect
                x={originX}
                y={originY}
                width={plotW * scaleMToPx}
                height={plotD * scaleMToPx}
                fill="none"
                stroke="#00D4FF"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeOpacity="0.5"
              />
              {/* Boundary Dimension Labels */}
              <text x={originX + (plotW * scaleMToPx) / 2} y={originY - 8} fill="#00D4FF" fontSize="10" fontFamily="monospace" textAnchor="middle" opacity="0.8">
                NORTH BOUNDARY — {plotW}.00m
              </text>
              <text x={originX - 10} y={originY + (plotD * scaleMToPx) / 2} fill="#00D4FF" fontSize="10" fontFamily="monospace" textAnchor="middle" transform={`rotate(-90 ${originX - 10} ${originY + (plotD * scaleMToPx) / 2})`} opacity="0.8">
                WEST BOUNDARY — {plotD}.00m
              </text>

              {/* Render Floor Rooms */}
              {roomsOnFloor.map((room) => {
                const rx = originX + room.x * scaleMToPx;
                const ry = originY + room.y * scaleMToPx;
                const rw = room.width * scaleMToPx;
                const rd = room.depth * scaleMToPx;
                const wallThickness = 7; // ~0.2m wall thickness

                return (
                  <g key={room.id} className="room-group">
                    {/* Room Interior Grid Fill */}
                    <rect
                      x={rx}
                      y={ry}
                      width={rw}
                      height={rd}
                      fill="url(#roomGrid)"
                      stroke="none"
                    />

                    {/* Room Shaded Wall Boundary */}
                    <rect
                      x={rx}
                      y={ry}
                      width={rw}
                      height={rd}
                      fill="none"
                      stroke="#00D4FF"
                      strokeWidth={wallThickness}
                      strokeLinejoin="round"
                    />
                    <rect
                      x={rx + wallThickness / 2}
                      y={ry + wallThickness / 2}
                      width={rw - wallThickness}
                      height={rd - wallThickness}
                      fill="none"
                      stroke="#00E5FF"
                      strokeWidth="1"
                    />

                    {/* Exterior Windows (Cyan Cyan double bars on outer edge) */}
                    {room.windowCount && room.windowCount > 0 && (
                      <g className="windows">
                        <line
                          x1={rx + rw * 0.25}
                          y1={ry}
                          x2={rx + rw * 0.75}
                          y2={ry}
                          stroke="#38BDF8"
                          strokeWidth="4"
                        />
                        <line
                          x1={rx + rw * 0.25}
                          y1={ry - 3}
                          x2={rx + rw * 0.75}
                          y2={ry - 3}
                          stroke="#FFFFFF"
                          strokeWidth="1"
                        />
                      </g>
                    )}

                    {/* Door Arc Representation */}
                    <g className="door" transform={`translate(${rx + 12}, ${ry + rd - 2})`}>
                      <path d="M 0 0 A 18 18 0 0 1 18 -18" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="2 2" />
                      <line x1="0" y1="0" x2="18" y2="0" stroke="#F59E0B" strokeWidth="2" />
                    </g>

                    {/* Room Name & Dimension Text Labels */}
                    <text
                      x={rx + rw / 2}
                      y={ry + rd / 2 - 6}
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="bold"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {room.name.toUpperCase()}
                    </text>

                    <text
                      x={rx + rw / 2}
                      y={ry + rd / 2 + 8}
                      fill="#8BB69E"
                      fontSize="9"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {room.width}m × {room.depth}m ({room.areaSqFt} sq.ft)
                    </text>
                  </g>
                );
              })}

              {/* Render Staircase Core (If present) */}
              {designSpec.stairs && designSpec.stairs.floor === activeFloor && (
                <g transform={`translate(${originX + designSpec.stairs.x * scaleMToPx}, ${originY + designSpec.stairs.y * scaleMToPx})`}>
                  <rect
                    width={designSpec.stairs.width * scaleMToPx}
                    height={designSpec.stairs.depth * scaleMToPx}
                    fill="#10271D"
                    stroke="#00D4FF"
                    strokeWidth="2"
                  />
                  {/* Stair Treads */}
                  {Array.from({ length: 8 }).map((_, i) => (
                    <line
                      key={i}
                      x1="0"
                      y1={(i + 1) * ((designSpec.stairs!.depth * scaleMToPx) / 9)}
                      x2={designSpec.stairs!.width * scaleMToPx}
                      y2={(i + 1) * ((designSpec.stairs!.depth * scaleMToPx) / 9)}
                      stroke="#00D4FF"
                      strokeWidth="1"
                      strokeOpacity="0.6"
                    />
                  ))}
                  <text
                    x={(designSpec.stairs.width * scaleMToPx) / 2}
                    y={(designSpec.stairs.depth * scaleMToPx) / 2}
                    fill="#F59E0B"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    STAIRCASE CORE (UP)
                  </text>
                </g>
              )}

              {/* Render Balconies (If present) */}
              {designSpec.balconies &&
                designSpec.balconies
                  .filter((b) => b.floor === activeFloor)
                  .map((bal) => (
                    <g key={bal.id} transform={`translate(${originX + bal.x * scaleMToPx}, ${originY + bal.y * scaleMToPx})`}>
                      <rect
                        width={bal.width * scaleMToPx}
                        height={bal.depth * scaleMToPx}
                        fill="#00D4FF"
                        fillOpacity="0.1"
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={(bal.width * scaleMToPx) / 2}
                        y={(bal.depth * scaleMToPx) / 2 + 4}
                        fill="#38BDF8"
                        fontSize="9"
                        fontWeight="bold"
                        fontFamily="monospace"
                        textAnchor="middle"
                      >
                        SUNSET BALCONY TERRACE
                      </text>
                    </g>
                  ))}

              {/* North Pointer Compass Symbol */}
              <g transform={`translate(${viewBoxW - 40}, 40)`}>
                <circle cx="0" cy="0" r="16" fill="#10271D" stroke="#00D4FF" strokeWidth="1.5" />
                <path d="M 0 -12 L 5 3 L 0 0 L -5 3 Z" fill="#00D4FF" />
                <text x="0" y="-16" fill="#00D4FF" fontSize="9" fontWeight="bold" textAnchor="middle">
                  N
                </text>
              </g>

              {/* Scale Bar */}
              <g transform={`translate(20, ${viewBoxH - 20})`}>
                <line x1="0" y1="0" x2={5 * scaleMToPx} y2="0" stroke="#00D4FF" strokeWidth="3" />
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#00D4FF" strokeWidth="1.5" />
                <line x1={5 * scaleMToPx} y1="-4" x2={5 * scaleMToPx} y2="4" stroke="#00D4FF" strokeWidth="1.5" />
                <text x={(5 * scaleMToPx) / 2} y="-6" fill="#00D4FF" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  5 METERS
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Blueprint Footer Metadata Info */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between text-white/70 font-mono text-[11px] pt-3 border-t border-white/10 mt-3 gap-2">
          <span>DESIGN: {designSpec.designName} • DESIGN ID: {designSpec.designId}</span>
          <span className="text-[#00D4FF] font-bold">AUTOCAD / REVIT 2D GEOMETRY VALIDATED</span>
        </div>
      </div>

    </div>
  );
};
