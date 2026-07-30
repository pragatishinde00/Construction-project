import React from 'react';

interface FloorSlab3DProps {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  isBlueprint?: boolean;
}

export const FloorSlab3D: React.FC<FloorSlab3DProps> = ({
  position,
  size,
  color = '#EAEAEA',
  isBlueprint = false,
}) => {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      {isBlueprint ? (
        <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.7} />
      ) : (
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.1} />
      )}
    </mesh>
  );
};
