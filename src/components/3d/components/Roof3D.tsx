import React from 'react';

interface Roof3DProps {
  position: [number, number, number];
  size: [number, number, number]; // [w, h, d]
  roofStyle?: string;
  isBlueprint?: boolean;
}

export const Roof3D: React.FC<Roof3DProps> = ({
  position,
  size,
  roofStyle = 'flat_pergola',
  isBlueprint = false,
}) => {
  const [w, h, d] = size;

  if (roofStyle === 'sloped_tile') {
    return (
      <mesh position={position}>
        <coneGeometry args={[Math.max(w, d) * 0.7, h * 1.5, 4]} />
        {isBlueprint ? (
          <meshBasicMaterial color="#00D4FF" wireframe />
        ) : (
          <meshStandardMaterial color="#B45309" roughness={0.6} />
        )}
      </mesh>
    );
  }

  return (
    <group position={position}>
      {/* Flat Roof Slab */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w, h, d]} />
        {isBlueprint ? (
          <meshBasicMaterial color="#00D4FF" wireframe />
        ) : (
          <meshStandardMaterial color="#EAEAEA" roughness={0.35} />
        )}
      </mesh>
      {/* Parapet Rail Trim */}
      {!isBlueprint && (
        <mesh position={[0, h / 2 + 0.15, d / 2]}>
          <boxGeometry args={[w, 0.3, 0.1]} />
          <meshStandardMaterial color="#111115" metalness={0.9} />
        </mesh>
      )}
      {/* Pergola Beams if Pergola */}
      {roofStyle === 'flat_pergola' && !isBlueprint && (
        <group position={[0, h / 2 + 0.2, 0]}>
          {[-w / 3, 0, w / 3].map((x, i) => (
            <mesh key={i} position={[x, 0, 0]}>
              <boxGeometry args={[0.15, 0.2, d * 0.9]} />
              <meshStandardMaterial color="#111115" metalness={0.9} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
