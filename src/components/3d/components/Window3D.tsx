import React from 'react';
import { MeshTransmissionMaterial } from '@react-three/drei';

interface Window3DProps {
  position: [number, number, number];
  size: [number, number, number]; // [w, h, d]
  glassTint?: string;
  isBlueprint?: boolean;
}

export const Window3D: React.FC<Window3DProps> = ({
  position,
  size,
  glassTint = '#E0F2FE',
  isBlueprint = false,
}) => {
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
            transmission={0.9}
            roughness={0.08}
            ior={1.5}
            thickness={0.3}
            chromaticAberration={0.02}
            color={glassTint}
          />
        )}
      </mesh>

      {/* Frame Rail Trim */}
      {!isBlueprint && (
        <group>
          {/* Top & Bottom */}
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[w + 0.02, frameThickness, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, -h / 2, 0]}>
            <boxGeometry args={[w + 0.02, frameThickness, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Left & Right */}
          <mesh position={[-w / 2, 0, 0]}>
            <boxGeometry args={[frameThickness, h + 0.02, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[w / 2, 0, 0]}>
            <boxGeometry args={[frameThickness, h + 0.02, d + 0.04]} />
            <meshStandardMaterial color="#111115" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
};
