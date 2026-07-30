import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { DesignSpec } from '../../ai/schemas/designSpecSchema';
import { BuildingMass3D } from './components/BuildingMass3D';
import { FacadeScreen3D } from './components/FacadeScreen3D';
import { Column3D } from './components/Column3D';
import { Window3D } from './components/Window3D';
import { Door3D } from './components/Door3D';
import { Stair3D } from './components/Stair3D';
import { Balcony3D } from './components/Balcony3D';
import { Roof3D } from './components/Roof3D';
import { Landscape3D } from './components/Landscape3D';

interface Procedural3DHouseEngineProps {
  designSpec: DesignSpec;
  mode?: 'realistic' | 'blueprint';
}

export const Procedural3DHouseEngine: React.FC<Procedural3DHouseEngineProps> = ({
  designSpec,
  mode = 'realistic',
}) => {
  const groupRef = useRef<THREE.Group>(null);

  // Gentle float animation in realistic mode
  useFrame((state) => {
    if (groupRef.current && mode === 'realistic') {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.03;
    }
  });

  const isBlueprint = mode === 'blueprint';
  const plotW = designSpec.plotWidth || 12;
  const plotD = designSpec.plotDepth || 18;
  const floorsCount = designSpec.floors || 1;
  const facade = designSpec.facade || {
    wallColor: '#FAFBF7',
    glassTint: '#E0F2FE',
    roofStyle: 'flat_pergola',
    accentColor: '#10271D',
  };

  const floorHeightM = 3.0;
  const offsetX = -plotW / 2;
  const offsetZ = -plotD / 2;

  const masses = designSpec.buildingMasses || [];
  const rooms = designSpec.rooms || [];

  return (
    <group ref={groupRef} position={[0, -1.2, 0]}>
      {/* Warm Ambient Lights */}
      {!isBlueprint && (
        <group>
          <pointLight position={[0, 2.5, 2.5]} intensity={2.2} distance={10} color="#FFB07C" />
          {floorsCount > 1 && (
            <pointLight position={[0, 5.5, 0]} intensity={2.0} distance={10} color="#FFC499" />
          )}
          <pointLight position={[plotW / 3, 1.2, plotD / 3]} intensity={1.8} distance={8} color="#FFE0B2" />
        </group>
      )}

      {/* 1. Landscape & Plot Platform */}
      <Landscape3D plotSize={[plotW, plotD]} isBlueprint={isBlueprint} />

      {/* 2. Architectural Massing Volumes */}
      <group position={[offsetX, 0, offsetZ]}>
        {masses.map((m) => (
          <BuildingMass3D key={m.id} mass={m} isBlueprint={isBlueprint} />
        ))}
      </group>

      {/* 3. Structural Steel Columns for Cantilever Support */}
      {!isBlueprint && (
        <group position={[offsetX, 0, offsetZ]}>
          <Column3D position={[1.5, floorHeightM / 2 + 0.15, plotD - 1.5]} height={floorHeightM} />
          <Column3D position={[plotW - 1.5, floorHeightM / 2 + 0.15, plotD - 1.5]} height={floorHeightM} />
        </group>
      )}

      {/* 4. Facade Louvers & Shading Screen Details */}
      {!isBlueprint && (
        <group position={[offsetX + plotW * 0.7, floorHeightM * 0.5 + 0.15, offsetZ + plotD * 0.2]}>
          <FacadeScreen3D
            position={[0, 0, 0]}
            size={[2.8, 2.8, 0.2]}
            count={10}
            color={facade.accentColor || '#8E542D'}
          />
        </group>
      )}

      {/* 5. Detailed Facade Openings & Windows for Rooms */}
      <group position={[offsetX, 0, offsetZ]}>
        {rooms.map((room) => {
          const rx = room.x + room.width / 2;
          const rz = room.y + room.depth / 2;
          const ry = room.floor * floorHeightM + floorHeightM / 2 + 0.15;

          return (
            <group key={`win_${room.id}`} position={[rx, ry, rz]}>
              {/* Window if room has exterior windows */}
              {room.windowCount && room.windowCount > 0 && (
                <Window3D
                  position={[0, 0.2, room.depth / 2 + 0.04]}
                  size={[room.width * 0.6, 1.8, 0.08]}
                  glassTint={facade.glassTint}
                  isBlueprint={isBlueprint}
                />
              )}

              {/* Entrance Door for ground living room */}
              {room.floor === 0 && room.type === 'living' && (
                <Door3D
                  position={[-room.width * 0.25, -floorHeightM / 2 + 1.2, room.depth / 2 + 0.06]}
                  size={[1.3, 2.4, 0.1]}
                  isBlueprint={isBlueprint}
                />
              )}
            </group>
          );
        })}
      </group>

      {/* 6. Staircase Core */}
      {designSpec.stairs && (
        <group position={[offsetX, 0, offsetZ]}>
          <Stair3D
            position={[
              designSpec.stairs.x + designSpec.stairs.width / 2,
              0.15,
              designSpec.stairs.y + designSpec.stairs.depth / 2,
            ]}
            width={designSpec.stairs.width}
            height={floorsCount * floorHeightM}
            depth={designSpec.stairs.depth}
            isBlueprint={isBlueprint}
          />
        </group>
      )}

      {/* 7. Balconies */}
      {designSpec.balconies &&
        designSpec.balconies.map((bal) => (
          <group key={bal.id} position={[offsetX, 0, offsetZ]}>
            <Balcony3D
              position={[
                bal.x + bal.width / 2,
                bal.floor * floorHeightM + 0.15,
                bal.y + bal.depth / 2,
              ]}
              size={[bal.width, 0.9, bal.depth]}
              isBlueprint={isBlueprint}
            />
          </group>
        ))}

      {/* 8. Roof Canopy & Beams */}
      <Roof3D
        position={[0, floorsCount * floorHeightM + 0.15, 0]}
        size={[plotW * 0.88, 0.3, plotD * 0.88]}
        roofStyle={facade.roofStyle}
        isBlueprint={isBlueprint}
      />
    </group>
  );
};
