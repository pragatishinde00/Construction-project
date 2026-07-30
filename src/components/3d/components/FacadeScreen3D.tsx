import React from 'react';

interface FacadeScreen3DProps {
  position: [number, number, number];
  size: [number, number, number]; // [width, height, depth]
  count?: number;
  color?: string;
  isBlueprint?: boolean;
}

export const FacadeScreen3D: React.FC<FacadeScreen3DProps> = ({
  position,
  size,
  count = 12,
  color = '#8E542D',
  isBlueprint = false,
}) => {
  if (isBlueprint) return null;

  const [w, h, d] = size;
  const slatSpacing = w / count;

  return (
    <group position={position}>
      {Array.from({ length: count }).map((_, idx) => (
        <mesh key={idx} position={[-w / 2 + idx * slatSpacing, 0, 0]}>
          <boxGeometry args={[0.08, h, d]} />
          <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
};
