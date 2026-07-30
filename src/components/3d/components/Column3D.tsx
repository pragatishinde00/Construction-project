import React from 'react';

interface Column3DProps {
  position: [number, number, number];
  height?: number;
  isBlueprint?: boolean;
}

export const Column3D: React.FC<Column3DProps> = ({
  position,
  height = 3.0,
  isBlueprint = false,
}) => {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.25, height, 0.25]} />
      {isBlueprint ? (
        <meshBasicMaterial color="#00D4FF" wireframe />
      ) : (
        <meshStandardMaterial color="#111115" metalness={0.9} roughness={0.15} />
      )}
    </mesh>
  );
};
