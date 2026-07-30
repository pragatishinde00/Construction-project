import React from 'react';
import type { BuildingMassSpec } from '../../../ai/schemas/designSpecSchema';
import { MeshTransmissionMaterial } from '@react-three/drei';

interface BuildingMass3DProps {
  mass: BuildingMassSpec;
  isBlueprint?: boolean;
}

export const BuildingMass3D: React.FC<BuildingMass3DProps> = ({ mass, isBlueprint = false }) => {
  const [w, h, d] = [mass.width, mass.height, mass.depth];

  if (isBlueprint) {
    return (
      <mesh position={[mass.x + w / 2, mass.floor * 3.0 + h / 2 + 0.15, mass.y + d / 2]}>
        <boxGeometry args={[w, h, d]} />
        <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.5} />
      </mesh>
    );
  }

  // Material selection based on mass material type
  const renderMaterial = () => {
    switch (mass.material) {
      case 'wood_louver':
        return <meshStandardMaterial color="#8E542D" roughness={0.65} metalness={0.05} />;
      case 'dark_steel':
        return <meshStandardMaterial color="#1E1E24" roughness={0.35} metalness={0.8} />;
      case 'glass_curtain':
        return (
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={128}
            transmission={0.9}
            roughness={0.05}
            ior={1.5}
            thickness={0.3}
            color="#E0F2FE"
          />
        );
      case 'concrete':
      default:
        return <meshStandardMaterial color={mass.color || '#EAEAEA'} roughness={0.4} metalness={0.05} />;
    }
  };

  return (
    <group position={[mass.x + w / 2, mass.floor * 3.0 + h / 2 + 0.15, mass.y + d / 2]}>
      {/* Primary Architectural Mass Volume */}
      <mesh>
        <boxGeometry args={[w, h, d]} />
        {renderMaterial()}
      </mesh>

      {/* Dark Soffit Trim under Cantilever overhangs */}
      {mass.type === 'cantilever' && (
        <mesh position={[0, -h / 2 - 0.05, 0]}>
          <boxGeometry args={[w + 0.1, 0.08, d + 0.1]} />
          <meshStandardMaterial color="#111115" metalness={0.85} roughness={0.2} />
        </mesh>
      )}
    </group>
  );
};
