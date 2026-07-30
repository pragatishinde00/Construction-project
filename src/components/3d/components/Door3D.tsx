import React from 'react';

interface Door3DProps {
  position: [number, number, number];
  size?: [number, number, number];
  isBlueprint?: boolean;
}

export const Door3D: React.FC<Door3DProps> = ({
  position,
  size = [1.2, 2.4, 0.1],
  isBlueprint = false,
}) => {
  const [w, h, d] = size;
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[w, h, d]} />
        {isBlueprint ? (
          <meshBasicMaterial color="#F59E0B" wireframe transparent opacity={0.6} />
        ) : (
          <meshStandardMaterial color="#5C3317" roughness={0.5} />
        )}
      </mesh>
      {!isBlueprint && (
        <mesh position={[w / 2 - 0.1, 0, d / 2 + 0.02]}>
          <boxGeometry args={[0.04, 1.2, 0.04]} />
          <meshStandardMaterial color="#111115" metalness={0.9} />
        </mesh>
      )}
    </group>
  );
};
