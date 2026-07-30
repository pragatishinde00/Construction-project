import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Sky, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { Procedural3DHouseEngine } from './Procedural3DHouseEngine';
import { generateProceduralDesignSpec } from '../../ai/schemas/designSpecSchema';
import type { HouseDesignConcept } from '../../ai/schemas/aiResponseSchemas';
import { Rotate3D, ZoomIn, Info } from 'lucide-react';

interface Orbit3DViewerProps {
  concept?: HouseDesignConcept | null;
  constructionProgress?: number;
}

export const Orbit3DViewer: React.FC<Orbit3DViewerProps> = ({
  concept,
}) => {
  const controlsRef = useRef<any>(null);

  const resetView = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const setViewAngle = (angle: 'front' | 'left' | 'rear' | 'right') => {
    if (!controlsRef.current) return;
    switch (angle) {
      case 'front':
        controlsRef.current.object.position.set(0, 5, 20);
        break;
      case 'left':
        controlsRef.current.object.position.set(-20, 5, 0);
        break;
      case 'rear':
        controlsRef.current.object.position.set(0, 5, -20);
        break;
      case 'right':
        controlsRef.current.object.position.set(20, 5, 0);
        break;
    }
    controlsRef.current.target.set(0, 1.5, 0);
    controlsRef.current.update();
  };

  const activeSpec = concept?.designSpec || generateProceduralDesignSpec(
    'demo',
    {
      projectName: concept?.designName || 'Modern Villa',
      plotSize: concept?.estimatedArea || 2400,
      desiredBuiltUpArea: concept?.estimatedArea || 2800,
      floors: concept?.floors || 2,
      bedrooms: concept?.bedrooms || 4,
      bathrooms: concept?.bathrooms || 4,
      architecturalStyle: concept?.style || 'Modern',
    }
  );

  return (
    <div className="w-full h-full relative rounded-3xl overflow-hidden bg-slate-900 border border-white/10 shadow-2xl">
      
      {/* Top Floating Control Overlay */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] font-bold shadow-lg pointer-events-auto">
          <Rotate3D className="w-4 h-4 text-[#8BB69E] animate-spin-slow" />
          <span>360° INTERACTIVE ORBIT CANVAS</span>
        </div>

        {/* Camera Orientation Quick Presets */}
        <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full p-1 text-white font-mono text-[10px]">
          <button
            onClick={() => setViewAngle('front')}
            className="px-2.5 py-1 rounded-full hover:bg-white/20 transition-all font-bold"
          >
            FRONT
          </button>
          <button
            onClick={() => setViewAngle('left')}
            className="px-2.5 py-1 rounded-full hover:bg-white/20 transition-all font-bold"
          >
            LEFT
          </button>
          <button
            onClick={() => setViewAngle('rear')}
            className="px-2.5 py-1 rounded-full hover:bg-white/20 transition-all font-bold"
          >
            REAR
          </button>
          <button
            onClick={() => setViewAngle('right')}
            className="px-2.5 py-1 rounded-full hover:bg-white/20 transition-all font-bold"
          >
            RIGHT
          </button>
          <button
            onClick={resetView}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#8BB69E] transition-all font-bold flex items-center gap-1"
          >
            <ZoomIn className="w-3 h-3" />
            <span>RESET</span>
          </button>
        </div>
      </div>

      {/* Bottom Floating Instructions */}
      <div className="absolute bottom-4 left-4 z-20 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white/80 font-mono text-[10px]">
        <Info className="w-3.5 h-3.5 text-[#8BB69E]" />
        <span>Drag horizontally to rotate 360° • Scroll to zoom • View Front / Left / Rear / Right</span>
      </div>

      {/* R3F 3D Canvas */}
      <Canvas
        camera={{ position: [18, 7.5, 18], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
        dpr={[1, 2]}
      >
        {/* Interactive 360 OrbitControls */}
        <OrbitControls
          ref={controlsRef}
          enableZoom={true}
          enablePan={false}
          minDistance={10}
          maxDistance={36}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.05}
          rotateSpeed={0.8}
          zoomSpeed={0.9}
          dampingFactor={0.05}
        />

        {/* Lighting & Environment */}
        <Environment preset="sunset" background={false} />

        <Sky
          sunPosition={[100, 15, 100]}
          inclination={0.58}
          azimuth={0.25}
          mieCoefficient={0.005}
          mieDirectionalG={0.8}
          rayleigh={0.6}
          turbidity={8}
        />

        <ambientLight intensity={0.65} />
        <directionalLight
          position={[25, 18, 15]}
          intensity={2.4}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
          color="#FFC499"
        />
        <directionalLight
          position={[-20, 15, -15]}
          intensity={0.5}
          color="#38BDF8"
        />

        {/* Procedural 3D House Engine Model */}
        <Procedural3DHouseEngine designSpec={activeSpec} mode="realistic" />
        {concept && (
          <group position={[0, 4.5, 0]}>
            {/* Subtle floating 3D concept indicator */}
          </group>
        )}

        {/* Soft Ground Contact Shadows */}
        <ContactShadows
          position={[0, -1.82, 0]}
          opacity={0.7}
          scale={40}
          blur={2.2}
          far={10}
          resolution={1024}
          color="#050B14"
        />

        {/* Postprocessing Bloom */}
        <EffectComposer enableNormalPass={false}>
          <Bloom
            intensity={0.45}
            luminanceThreshold={0.7}
            luminanceSmoothing={0.9}
          />
          <Vignette offset={0.3} darkness={0.55} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
