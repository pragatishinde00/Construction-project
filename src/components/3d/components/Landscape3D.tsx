import React from 'react';

interface Landscape3DProps {
  plotSize: [number, number]; // [w, d]
  isBlueprint?: boolean;
}

export const Landscape3D: React.FC<Landscape3DProps> = ({
  plotSize,
  isBlueprint = false,
}) => {
  const [w, d] = plotSize;

  if (isBlueprint) return null;

  return (
    <group position={[0, -0.2, 0]}>
      {/* Main Ground Plot Platform */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w + 6, 0.2, d + 6]} />
        <meshStandardMaterial color="#1A3323" roughness={0.9} />
      </mesh>

      {/* Paved Entrance Path */}
      <mesh position={[0, 0.11, d / 2 + 1.5]}>
        <boxGeometry args={[3.5, 0.05, 3.0]} />
        <meshStandardMaterial color="#1E1E24" roughness={0.4} />
      </mesh>

      {/* Low poly cypress trees */}
      {[-w / 2 - 1.5, w / 2 + 1.5].map((x, i) => (
        <group key={i} position={[x, 1.0, d / 3]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 1.8, 8]} />
            <meshStandardMaterial color="#3D2817" />
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <coneGeometry args={[0.8, 2.0, 7]} />
            <meshStandardMaterial color="#2D4F36" roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
