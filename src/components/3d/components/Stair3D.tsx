import React from 'react';

interface Stair3DProps {
  position: [number, number, number];
  steps?: number;
  width?: number;
  height?: number;
  depth?: number;
  isBlueprint?: boolean;
}

export const Stair3D: React.FC<Stair3DProps> = ({
  position,
  steps = 8,
  width = 1.8,
  height = 3.0,
  depth = 2.2,
  isBlueprint = false,
}) => {
  const stepHeight = height / steps;
  const stepDepth = depth / steps;

  return (
    <group position={position}>
      {Array.from({ length: steps }).map((_, i) => (
        <mesh key={i} position={[0, (i + 0.5) * stepHeight, (i + 0.5) * stepDepth]}>
          <boxGeometry args={[width, stepHeight, stepDepth]} />
          {isBlueprint ? (
            <meshBasicMaterial color="#00D4FF" wireframe />
          ) : (
            <meshStandardMaterial color="#8E542D" roughness={0.4} />
          )}
        </mesh>
      ))}
    </group>
  );
};
