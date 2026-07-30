import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html, MeshTransmissionMaterial } from '@react-three/drei';

interface VillaProps {
  mode: 'realistic' | 'blueprint' | 'construction';
  constructionProgress?: number; // 0 to 1
  onSelectPart?: (partName: string) => void;
}

// Low-poly modern architectural tree component
const ArchitecturalTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Trunk */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 2.4, 8]} />
        <meshStandardMaterial color="#3D2817" roughness={0.9} />
      </mesh>

      {/* Foliage Layers */}
      <mesh position={[0, 2.8, 0]}>
        <coneGeometry args={[1.1, 2.2, 7]} />
        <meshStandardMaterial color="#2D4F36" roughness={0.7} />
      </mesh>
      <mesh position={[0, 3.8, 0]}>
        <coneGeometry args={[0.85, 1.8, 7]} />
        <meshStandardMaterial color="#386343" roughness={0.6} />
      </mesh>
      <mesh position={[0, 4.6, 0]}>
        <coneGeometry args={[0.6, 1.4, 7]} />
        <meshStandardMaterial color="#447551" roughness={0.6} />
      </mesh>
    </group>
  );
};

// Sleek Window Frame with Mullions Component
const GlassWindowBlock: React.FC<{
  position: [number, number, number];
  size: [number, number, number];
  isBlueprint: boolean;
}> = ({ position, size, isBlueprint }) => {
  const [w, h, d] = size;
  const frameThickness = 0.08;

  return (
    <group position={position}>
      {/* Glass Pane */}
      <mesh>
        <boxGeometry args={[w - 0.04, h - 0.04, d]} />
        {isBlueprint ? (
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.35} wireframe />
        ) : (
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={128}
            transmission={0.92}
            roughness={0.08}
            ior={1.52}
            thickness={0.4}
            chromaticAberration={0.02}
            color="#E0F2FE"
          />
        )}
      </mesh>

      {/* Outer Aluminum Frame */}
      {!isBlueprint && (
        <group>
          {/* Top & Bottom Rails */}
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[w + 0.02, frameThickness, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh position={[0, -h / 2, 0]}>
            <boxGeometry args={[w + 0.02, frameThickness, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.95} roughness={0.15} />
          </mesh>
          {/* Left & Right Stile */}
          <mesh position={[-w / 2, 0, 0]}>
            <boxGeometry args={[frameThickness, h + 0.02, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh position={[w / 2, 0, 0]}>
            <boxGeometry args={[frameThickness, h + 0.02, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.95} roughness={0.15} />
          </mesh>
          {/* Center Vertical Mullion divider */}
          {w > 2.5 && (
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.06, h, d + 0.02]} />
              <meshStandardMaterial color="#111115" metalness={0.95} roughness={0.15} />
            </mesh>
          )}
        </group>
      )}
    </group>
  );
};

export const ProceduralVilla: React.FC<VillaProps> = ({
  mode,
  constructionProgress = 1,
  onSelectPart,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  // Gentle float / breath animation in hero mode
  useFrame((state) => {
    if (groupRef.current && mode === 'realistic') {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.04;
    }
  });

  const isBlueprint = mode === 'blueprint';
  const isConstruction = mode === 'construction';

  // Construction stage flags
  const showFoundation = !isConstruction || constructionProgress >= 0.05;
  const showGroundCols = !isConstruction || constructionProgress >= 0.25;
  const showGroundWalls = !isConstruction || constructionProgress >= 0.45;
  const showFirstFloor = !isConstruction || constructionProgress >= 0.65;
  const showRoof = !isConstruction || constructionProgress >= 0.85;

  // Premium PBR Materials
  const concreteMat = isBlueprint ? (
    <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.7} />
  ) : (
    <meshStandardMaterial color="#EAEAEA" roughness={0.35} metalness={0.05} />
  );

  const darkConcreteMat = isBlueprint ? (
    <meshBasicMaterial color="#4F8EF7" wireframe transparent opacity={0.6} />
  ) : (
    <meshStandardMaterial color="#1E1E24" roughness={0.45} metalness={0.15} />
  );

  const woodMat = isBlueprint ? (
    <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.6} />
  ) : (
    <meshStandardMaterial color="#8E542D" roughness={0.55} metalness={0.05} />
  );

  const steelMat = isBlueprint ? (
    <meshBasicMaterial color="#00D4FF" wireframe opacity={0.9} />
  ) : (
    <meshStandardMaterial color="#111115" roughness={0.15} metalness={0.95} />
  );

  const poolWaterMat = isBlueprint ? (
    <meshBasicMaterial color="#00D4FF" transparent opacity={0.2} wireframe />
  ) : (
    <meshPhysicalMaterial
      color="#0284C7"
      transparent
      opacity={0.82}
      roughness={0.05}
      metalness={0.2}
      transmission={0.6}
      ior={1.33}
    />
  );

  return (
    <group ref={groupRef} position={[0, -1.5, 0]}>
      {/* Warm Interior Spot Glows (Realistic Mode) */}
      {!isBlueprint && (
        <group>
          {/* Living Room Warm Ambient Glow */}
          <pointLight position={[-1, 1.8, 2]} intensity={2.5} distance={9} color="#FFB07C" />
          {/* Upper Master Suite Warm Ambient Glow */}
          <pointLight position={[1.5, 4.8, 0]} intensity={2.0} distance={8} color="#FFC499" />
          {/* Exterior Patio Accent Lights */}
          <pointLight position={[3, 1.2, 5.2]} intensity={1.8} distance={6} color="#FFE0B2" />
        </group>
      )}

      {/* ------------------------------------------------------------- */}
      {/* FOUNDATION & TERRAIN PLATFORM */}
      {/* ------------------------------------------------------------- */}
      {showFoundation && (
        <group position={[0, 0, 0]}>
          {/* Main Site Concrete Base */}
          <mesh position={[0, -0.3, 0]} onClick={() => onSelectPart?.('Concrete Foundation')}>
            <boxGeometry args={[23, 0.4, 17]} />
            {concreteMat}
          </mesh>

          {/* Dark Architectural Paving Deck */}
          <mesh position={[1, -0.08, 0]}>
            <boxGeometry args={[19, 0.05, 14]} />
            {darkConcreteMat}
          </mesh>

          {/* Infinity Pool Structure */}
          <mesh position={[-7, -0.15, 4.5]}>
            <boxGeometry args={[7.5, 0.3, 5.5]} />
            {darkConcreteMat}
          </mesh>

          {/* Pool Water Surface */}
          <mesh position={[-7, -0.02, 4.5]}>
            <boxGeometry args={[6.8, 0.08, 4.8]} />
            {poolWaterMat}
          </mesh>

          {/* Pool Edge Glass Railing */}
          {!isBlueprint && (
            <mesh position={[-7, 0.35, 7.2]}>
              <boxGeometry args={[6.8, 0.6, 0.04]} />
              <meshPhysicalMaterial color="#E0F2FE" transparent opacity={0.3} roughness={0.05} />
            </mesh>
          )}

          {/* Pathway Stepping Stones */}
          {[-2, 0, 2, 4].map((x, i) => (
            <mesh key={i} position={[x, -0.04, 7]}>
              <boxGeometry args={[1.5, 0.06, 1.1]} />
              {concreteMat}
            </mesh>
          ))}
        </group>
      )}

      {/* ------------------------------------------------------------- */}
      {/* GROUND FLOOR STRUCTURE & DETAILED FACADE */}
      {/* ------------------------------------------------------------- */}
      {showGroundCols && (
        <group position={[0, 0, 0]}>
          {/* Main Ground Slab */}
          <mesh position={[1, 0.15, -0.5]} onClick={() => onSelectPart?.('Slab Level 1')}>
            <boxGeometry args={[15.5, 0.3, 11.5]} />
            {concreteMat}
          </mesh>

          {/* Structural Steel I-Beams / Columns */}
          {[-5, 0, 5, 7.5].map((x, i) =>
            [-4.5, 4.5].map((z, j) => (
              <mesh key={`col-${i}-${j}`} position={[x, 1.65, z]}>
                <boxGeometry args={[0.25, 2.7, 0.25]} />
                {steelMat}
              </mesh>
            ))
          )}

          {/* Wood Accent Wall & Grand Entrance Frame */}
          <group position={[3.2, 1.65, 5.0]} onClick={() => onSelectPart?.('Wood Accent Facade')}>
            {/* Wood Wall Panel */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[3.2, 2.7, 0.15]} />
              {woodMat}
            </mesh>
            {/* Grand Pivot Door Detail */}
            {!isBlueprint && (
              <group position={[-0.8, 0, 0.1]}>
                <mesh>
                  <boxGeometry args={[1.2, 2.5, 0.08]} />
                  <meshStandardMaterial color="#5C3317" roughness={0.4} />
                </mesh>
                {/* Vertical Steel Handle */}
                <mesh position={[0.45, 0, 0.06]}>
                  <boxGeometry args={[0.04, 1.6, 0.04]} />
                  <meshStandardMaterial color="#111115" metalness={0.95} />
                </mesh>
              </group>
            )}
          </group>

          {/* Architectural Vertical Wood Louvers */}
          {Array.from({ length: 14 }).map((_, idx) => (
            <mesh key={`louver-${idx}`} position={[-4.8 + idx * 0.28, 1.65, 5.0]}>
              <boxGeometry args={[0.08, 2.7, 0.22]} />
              {woodMat}
            </mesh>
          ))}
        </group>
      )}

      {showGroundWalls && (
        <group position={[0, 0, 0]}>
          {/* Ground Living Room Front Glass Wall */}
          <GlassWindowBlock
            position={[-1.5, 1.65, 4.95]}
            size={[4.8, 2.7, 0.08]}
            isBlueprint={isBlueprint}
          />

          {/* Ground Rear Glass Facade */}
          <GlassWindowBlock
            position={[1, 1.65, -5.95]}
            size={[14.8, 2.7, 0.08]}
            isBlueprint={isBlueprint}
          />

          {/* Side Glass Curtain Walls */}
          <GlassWindowBlock
            position={[8.6, 1.65, -0.5]}
            size={[0.08, 2.7, 10.8]}
            isBlueprint={isBlueprint}
          />
          <GlassWindowBlock
            position={[-6.6, 1.65, -0.5]}
            size={[0.08, 2.7, 10.8]}
            isBlueprint={isBlueprint}
          />
        </group>
      )}

      {/* ------------------------------------------------------------- */}
      {/* FIRST FLOOR & CANTILEVER OVERHANG */}
      {/* ------------------------------------------------------------- */}
      {showFirstFloor && (
        <group position={[0, 0, 0]}>
          {/* Cantilevered Mid-Slab (Extends out over patio) */}
          <mesh position={[0.5, 3.15, 0]} onClick={() => onSelectPart?.('Cantilevered Slab')}>
            <boxGeometry args={[17.5, 0.35, 13.2]} />
            {concreteMat}
          </mesh>

          {/* Deep Underside Soffit Trim */}
          {!isBlueprint && (
            <mesh position={[0.5, 2.96, 5.8]}>
              <boxGeometry args={[17.5, 0.04, 1.2]} />
              {darkConcreteMat}
            </mesh>
          )}

          {/* First Floor Core Volume */}
          <mesh position={[1.5, 4.6, -0.5]}>
            <boxGeometry args={[13.5, 2.5, 9.8]} />
            {darkConcreteMat}
          </mesh>

          {/* Upper Master Suite Front Glass Window */}
          <GlassWindowBlock
            position={[1.5, 4.6, 4.35]}
            size={[12.8, 2.2, 0.08]}
            isBlueprint={isBlueprint}
          />

          {/* Upper Balcony Glass Railing */}
          <GlassWindowBlock
            position={[-4.2, 3.65, 6.1]}
            size={[7.8, 0.8, 0.04]}
            isBlueprint={isBlueprint}
          />
        </group>
      )}

      {/* ------------------------------------------------------------- */}
      {/* ROOF DECK & CANOPY BEAMS */}
      {/* ------------------------------------------------------------- */}
      {showRoof && (
        <group position={[0, 0, 0]}>
          {/* Flat Solar Roof Slab */}
          <mesh position={[0.5, 6.0, 0]} onClick={() => onSelectPart?.('Roof Deck Structure')}>
            <boxGeometry args={[16.8, 0.3, 12.4]} />
            {concreteMat}
          </mesh>

          {/* Black Metal Parapet Trim */}
          <mesh position={[0.5, 6.25, 6.1]}>
            <boxGeometry args={[16.8, 0.2, 0.15]} />
            {steelMat}
          </mesh>

          {/* Architectural Pergola / Steel Roof Beams */}
          {[-6, -2, 2, 6].map((x, i) => (
            <mesh key={`roof-beam-${i}`} position={[x, 6.15, 1]}>
              <boxGeometry args={[0.2, 0.25, 11.5]} />
              {steelMat}
            </mesh>
          ))}
        </group>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODERN ARCHITECTURAL LANDSCAPING (Trees & Planters) */}
      {/* ------------------------------------------------------------- */}
      {!isBlueprint && (
        <group>
          {/* Cypress Trees near Entrance & Patio */}
          <ArchitecturalTree position={[-9.5, -0.1, 3]} scale={1.1} />
          <ArchitecturalTree position={[-10.2, -0.1, 7]} scale={0.9} />
          <ArchitecturalTree position={[10.5, -0.1, 6]} scale={1.2} />
          <ArchitecturalTree position={[11.5, -0.1, -2]} scale={1.0} />

          {/* Minimalist Concrete Planter Box */}
          <mesh position={[4.5, 0.3, 6.8]}>
            <boxGeometry args={[2.5, 0.6, 0.8]} />
            {darkConcreteMat}
          </mesh>
        </group>
      )}

      {/* ------------------------------------------------------------- */}
      {/* ANNOTATION PINS (Realistic Mode) */}
      {/* ------------------------------------------------------------- */}
      {mode === 'realistic' && (
        <>
          <Html position={[-7, 0.2, 3]} distanceFactor={15}>
            <div className="group flex items-center gap-2 cursor-pointer transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4F8EF7] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#4F8EF7]"></span>
                </span>
              </div>
              <div className="bg-[#141414]/90 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-white shadow-xl flex items-center gap-1.5 hover:border-[#4F8EF7] transition-all">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4F8EF7]"></span>
                Concrete Foundation
              </div>
            </div>
          </Html>

          <Html position={[-1.5, 1.8, 5.2]} distanceFactor={15}>
            <div className="group flex items-center gap-2 cursor-pointer transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D4FF] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00D4FF]"></span>
                </span>
              </div>
              <div className="bg-[#141414]/90 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-white shadow-xl flex items-center gap-1.5 hover:border-[#00D4FF] transition-all">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]"></span>
                Low-E Transmission Glass
              </div>
            </div>
          </Html>

          <Html position={[7.5, 1.8, 4.2]} distanceFactor={15}>
            <div className="group flex items-center gap-2 cursor-pointer transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </span>
              </div>
              <div className="bg-[#141414]/90 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-white shadow-xl flex items-center gap-1.5 hover:border-blue-500 transition-all">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                Structural Steel Columns
              </div>
            </div>
          </Html>

          <Html position={[3.2, 1.8, 5.2]} distanceFactor={15}>
            <div className="group flex items-center gap-2 cursor-pointer transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
              </div>
              <div className="bg-[#141414]/90 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-white shadow-xl flex items-center gap-1.5 hover:border-amber-500 transition-all">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Wood Accent Pivot Entrance
              </div>
            </div>
          </Html>

          <Html position={[0, 6.1, 0]} distanceFactor={15}>
            <div className="group flex items-center gap-2 cursor-pointer transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
                </span>
              </div>
              <div className="bg-[#141414]/90 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-white shadow-xl flex items-center gap-1.5 hover:border-emerald-400 transition-all">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Solar Flat Roof Deck
              </div>
            </div>
          </Html>
        </>
      )}
    </group>
  );
};
