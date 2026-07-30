import React, { useState } from 'react';
import { VillaScene } from './VillaScene';
import { ModelViewer } from './ModelViewer';
import { RotateCw, RefreshCw, Eye, Box } from 'lucide-react';

interface BuildingSceneProps {
  mode?: 'realistic' | 'blueprint' | 'construction';
  modelUrl?: string;
}

export const BuildingScene: React.FC<BuildingSceneProps> = ({
  mode = 'realistic',
  modelUrl = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Duck/glTF-Binary/Duck.glb',
}) => {
  const [viewerType, setViewerType] = useState<'procedural' | 'model_viewer'>('procedural');
  const [currentMode, setCurrentMode] = useState<'realistic' | 'blueprint' | 'construction'>(mode);
  const [progress, setProgress] = useState<number>(1.0);
  const [rotationKey, setRotationKey] = useState<number>(0);

  const handleReset = () => {
    setCurrentMode('realistic');
    setProgress(1.0);
    setRotationKey((prev) => prev + 1);
  };

  const handleToggleRotateMode = () => {
    const modes: ('realistic' | 'blueprint' | 'construction')[] = ['realistic', 'blueprint', 'construction'];
    const nextIdx = (modes.indexOf(currentMode) + 1) % modes.length;
    setCurrentMode(modes[nextIdx]);
  };

  return (
    <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-[#0A1A13] border border-[#10271D]/15 dark:border-white/15 shadow-xl group">
      {/* 3D View Render */}
      <div key={rotationKey} className="w-full h-full">
        {viewerType === 'procedural' ? (
          <VillaScene mode={currentMode} constructionProgress={progress} />
        ) : (
          <ModelViewer
            url={modelUrl}
            width="100%"
            height="100%"
            environmentPreset="forest"
            autoRotate={true}
            autoRotateSpeed={0.5}
            enableMouseParallax={true}
            enableHoverRotation={true}
            showScreenshotButton={true}
          />
        )}
      </div>

      {/* Floating Controls Overlay */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 font-mono text-xs">
        <button
          onClick={() => setViewerType(viewerType === 'procedural' ? 'model_viewer' : 'procedural')}
          className="px-3 py-1.5 rounded-xl bg-[#2D6A4F] text-white border border-[#8BB69E] font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
        >
          <Box className="w-3.5 h-3.5 text-[#8BB69E]" />
          <span>{viewerType === 'procedural' ? 'Switch to ModelViewer' : 'Switch to Digital Twin'}</span>
        </button>

        {viewerType === 'procedural' && (
          <span className="px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md text-[#8BB69E] border border-white/15 font-bold uppercase">
            MODE: {currentMode}
          </span>
        )}
      </div>

      {viewerType === 'procedural' && (
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 font-mono text-xs">
          <button
            onClick={handleToggleRotateMode}
            className="px-3.5 py-2 rounded-xl bg-[#2D6A4F] hover:bg-[#234735] text-white border border-[#8BB69E]/40 font-bold transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            title="Rotate & Switch Camera Angle"
          >
            <RotateCw className="w-4 h-4 text-[#8BB69E]" />
            <span>Rotate View</span>
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-black/60 hover:bg-black/80 text-white/80 hover:text-white border border-white/15 font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            title="Reset Camera & Model"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      )}

      {/* Interactive Hotspot Annotation */}
      <div className="absolute top-4 right-4 z-20">
        <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-bold uppercase flex items-center gap-1">
          <Eye className="w-3 h-3 text-emerald-400" />
          <span>{viewerType === 'procedural' ? '3D TELEMETRY ACTIVE' : 'MODEL VIEWER ACTIVE'}</span>
        </span>
      </div>
    </div>
  );
};

export default BuildingScene;
