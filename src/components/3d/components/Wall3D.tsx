import React from 'react';

interface Wall3DProps {
  position: [number, number, number];
  size: [number, number, number]; // [width, height, depth]
  color?: string;
  materialFinish?: string;
  isBlueprint?: boolean;
}

export const Wall3D: React.FC<Wall3DProps> = ({
  position,
  size,
  color = '#FAFBF7',
  isBlueprint = false,
}) => {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      {isBlueprint ? (
        <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.6} />
      ) : (
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.05} />
      )}
    </mesh>
  );
};
