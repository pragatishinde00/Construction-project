import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface PropItemProps {
  type: 'brick' | 'beam' | 'helmet' | 'blueprint' | 'ruler' | 'cube' | 'hook';
}

const PropItemMesh: React.FC<PropItemProps> = ({ type }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.6;
      meshRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {type === 'brick' && (
        <mesh>
          <boxGeometry args={[1.6, 0.8, 0.8]} />
          <meshStandardMaterial color="#B85C38" roughness={0.6} metalness={0.1} />
        </mesh>
      )}

      {type === 'beam' && (
        <group>
          {/* Main Structural Beam */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.2, 0.15, 0.8]} />
            <meshStandardMaterial color="#2E3A33" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[2.2, 0.15, 1.2]} />
            <meshStandardMaterial color="#3D4D43" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <boxGeometry args={[2.2, 0.15, 1.2]} />
            <meshStandardMaterial color="#3D4D43" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      )}

      {type === 'helmet' && (
        <group>
          <mesh position={[0, 0.2, 0]}>
            <sphereGeometry args={[1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#EAB308" roughness={0.3} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.15, 0.1]}>
            <cylinderGeometry args={[1.2, 1.2, 0.1, 32]} />
            <meshStandardMaterial color="#CA8A04" roughness={0.4} metalness={0.2} />
          </mesh>
        </group>
      )}

      {type === 'blueprint' && (
        <group rotation={[0, 0, Math.PI / 4]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 2.4, 32]} />
            <meshStandardMaterial color="#2E5A44" roughness={0.4} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.37, 0.37, 0.1, 32]} />
            <meshStandardMaterial color="#437A5D" roughness={0.2} />
          </mesh>
        </group>
      )}

      {type === 'ruler' && (
        <group rotation={[0.4, 0.4, 0]}>
          <mesh>
            <boxGeometry args={[2.4, 0.4, 0.05]} />
            <meshStandardMaterial color="#5C6B61" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      )}

      {type === 'cube' && (
        <mesh>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshStandardMaterial color="#2E5A44" transparent opacity={0.85} roughness={0.2} metalness={0.4} />
        </mesh>
      )}

      {type === 'hook' && (
        <group>
          <mesh position={[0, 0.5, 0]}>
            <torusGeometry args={[0.5, 0.12, 16, 32, Math.PI * 1.5]} />
            <meshStandardMaterial color="#DC2626" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
            <meshStandardMaterial color="#2E3A33" metalness={0.9} />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const DecorativePropCanvas: React.FC<{ type: PropItemProps['type']; className?: string }> = ({
  type,
  className = 'w-24 h-24',
}) => {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} gl={{ alpha: true }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.8} color="#FFFFFF" />
        <directionalLight position={[-5, -5, -5]} intensity={0.6} color="#A3B899" />
        <Float speed={3} rotationIntensity={1.5} floatIntensity={1.2}>
          <PropItemMesh type={type} />
        </Float>
      </Canvas>
    </div>
  );
};
