import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, GradientTexture } from '@react-three/drei';
import * as THREE from 'three';

interface Balcony3DProps {
  position: [number, number, number];
  size: [number, number, number]; // [w, h, d]
  railingStyle?: 'modern' | 'classic' | 'glass' | 'minimal';
  isBlueprint?: boolean;
  isInteractive?: boolean;
  materialColor?: string;
  onHover?: (hovered: boolean) => void;
  animationDelay?: number;
}

export const Balcony3D: React.FC<Balcony3DProps> = ({
  position,
  size,
  railingStyle = 'modern',
  isBlueprint = false,
  isInteractive = true,
  materialColor = '#EAEAEA',
  onHover,
  animationDelay = 0,
}) => {
  const [w, h, d] = size;
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Floating animation
  useFrame((state) => {
    if (groupRef.current && !hovered && !isBlueprint) {
      const floatY = Math.sin(state.clock.getElapsedTime() * 0.5 + animationDelay) * 0.05;
      groupRef.current.position.y = floatY;
    }
  });

  // Railing configurations
  const railingConfigs = useMemo(() => ({
    modern: {
      color: '#94A3B8',
      opacity: 0.6,
      metalness: 0.8,
      roughness: 0.2,
      pattern: 'grid',
    },
    classic: {
      color: '#78350F',
      opacity: 1,
      metalness: 0.3,
      roughness: 0.7,
      pattern: 'bars',
    },
    glass: {
      color: '#E0F2FE',
      opacity: 0.3,
      metalness: 0.1,
      roughness: 0.05,
      pattern: 'glass',
    },
    minimal: {
      color: '#64748B',
      opacity: 0.8,
      metalness: 0.5,
      roughness: 0.4,
      pattern: 'cable',
    },
  }), []);

  const currentStyle = railingConfigs[railingStyle];

  // Handle interaction
  const handlePointerOver = () => {
    if (isInteractive) {
      setHovered(true);
      onHover?.(true);
    }
  };

  const handlePointerOut = () => {
    if (isInteractive) {
      setHovered(false);
      onHover?.(false);
    }
  };

  const handleClick = () => {
    if (isInteractive) {
      setClicked(!clicked);
    }
  };

  // Glass railing with realistic reflections
  const renderGlassRailing = () => (
    <>
      {/* Front glass panel */}
      <mesh position={[0, h / 2 + 0.1, d / 2]}>
        <boxGeometry args={[w * 0.95, h * 0.85, 0.04]} />
        <MeshDistortMaterial
          color={currentStyle.color}
          transparent
          opacity={currentStyle.opacity}
          roughness={currentStyle.roughness}
          metalness={currentStyle.metalness}
          distort={0.1}
          speed={0.5}
        />
      </mesh>
      {/* Side glass panels */}
      <mesh position={[w / 2 + 0.02, h / 2 + 0.1, 0]}>
        <boxGeometry args={[0.04, h * 0.85, d * 0.95]} />
        <MeshDistortMaterial
          color={currentStyle.color}
          transparent
          opacity={currentStyle.opacity * 0.8}
          roughness={currentStyle.roughness}
          metalness={currentStyle.metalness}
          distort={0.05}
          speed={0.3}
        />
      </mesh>
      <mesh position={[-w / 2 - 0.02, h / 2 + 0.1, 0]}>
        <boxGeometry args={[0.04, h * 0.85, d * 0.95]} />
        <MeshDistortMaterial
          color={currentStyle.color}
          transparent
          opacity={currentStyle.opacity * 0.8}
          roughness={currentStyle.roughness}
          metalness={currentStyle.metalness}
          distort={0.05}
          speed={0.3}
        />
      </mesh>
    </>
  );

  // Modern grid railing
  const renderGridRailing = () => {
    const bars = [];
    const barCount = 6;
    for (let i = 0; i < barCount; i++) {
      const t = i / (barCount - 1);
      bars.push(
        <mesh key={`bar-${i}`} position={[-w * 0.4 + t * w * 0.8, h / 2 + 0.1, d / 2 + 0.02]}>
          <cylinderGeometry args={[0.02, 0.02, h * 0.8, 6]} />
          <meshStandardMaterial
            color={currentStyle.color}
            metalness={currentStyle.metalness}
            roughness={currentStyle.roughness}
          />
        </mesh>
      );
    }
    return bars;
  };

  // Classic railing with detailed spindles
  const renderClassicRailing = () => {
    const spindles = [];
    const spindleCount = 8;
    for (let i = 0; i < spindleCount; i++) {
      const t = i / (spindleCount - 1);
      spindles.push(
        <mesh key={`spindle-${i}`} position={[-w * 0.45 + t * w * 0.9, h / 2 + 0.1, d / 2 + 0.02]}>
          <cylinderGeometry args={[0.03, 0.04, h * 0.7, 8]} />
          <meshStandardMaterial
            color={currentStyle.color}
            metalness={currentStyle.metalness}
            roughness={currentStyle.roughness}
          />
        </mesh>
      );
    }
    // Top rail
    spindles.push(
      <mesh key="top-rail" position={[0, h + 0.05, d / 2 + 0.02]}>
        <boxGeometry args={[w * 0.9, 0.04, 0.06]} />
        <meshStandardMaterial
          color={currentStyle.color}
          metalness={currentStyle.metalness}
          roughness={currentStyle.roughness}
        />
      </mesh>
    );
    return spindles;
  };

  // Minimal cable railing
  const renderCableRailing = () => {
    const cables = [];
    const cableCount = 5;
    for (let i = 0; i < cableCount; i++) {
      const t = i / (cableCount - 1);
      cables.push(
        <mesh key={`cable-${i}`} position={[-w * 0.45, h * 0.1 + t * h * 0.7, d / 2 + 0.02]}>
          <cylinderGeometry args={[0.01, 0.01, w * 0.9, 4]} />
          <meshStandardMaterial
            color={currentStyle.color}
            metalness={0.9}
            roughness={0.3}
          />
        </mesh>
      );
    }
    return cables;
  };

  // Render railing based on style
  const renderRailing = () => {
    if (isBlueprint) {
      return (
        <mesh position={[0, h / 2 + 0.1, d / 2]}>
          <boxGeometry args={[w, h, 0.04]} />
          <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.8} />
        </mesh>
      );
    }

    switch (railingStyle) {
      case 'glass':
        return renderGlassRailing();
      case 'classic':
        return renderClassicRailing();
      case 'minimal':
        return renderCableRailing();
      default:
        return renderGridRailing();
    }
  };

  // Base slab with gradient texture
  const renderBase = () => (
    <mesh position={[0, 0, 0]} receiveShadow castShadow>
      <boxGeometry args={[w, 0.15, d]} />
      <meshStandardMaterial
        color={materialColor}
        roughness={hovered ? 0.2 : 0.4}
        metalness={hovered ? 0.1 : 0}
        envMapIntensity={0.5}
      >
        {!isBlueprint && (
          <GradientTexture
            stops={[0, 1]}
            colors={['#EAEAEA', '#D4D4D4']}
            size={256}
          />
        )}
      </meshStandardMaterial>
    </mesh>
  );

  // Decorative elements
  const renderDecorations = () => {
    if (isBlueprint) return null;
    return (
      <>
        {/* Planters */}
        {hovered && (
          <>
            <mesh position={[-w * 0.4, 0.15, d * 0.35]}>
              <cylinderGeometry args={[0.08, 0.1, 0.15, 8]} />
              <meshStandardMaterial color="#2E5A44" roughness={0.8} />
            </mesh>
            <mesh position={[w * 0.4, 0.15, d * 0.35]}>
              <cylinderGeometry args={[0.08, 0.1, 0.15, 8]} />
              <meshStandardMaterial color="#2E5A44" roughness={0.8} />
            </mesh>
          </>
        )}
      </>
    );
  };

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Base slab */}
      {renderBase()}

      {/* Railing */}
      {renderRailing()}

      {/* Decorative elements */}
      {renderDecorations()}

      {/* Hover glow effect */}
      {hovered && !isBlueprint && (
        <mesh position={[0, -0.1, 0]} scale={[1.2, 0.05, 1.2]}>
          <planeGeometry args={[w, d]} />
          <meshBasicMaterial
            color="#2E5A44"
            transparent
            opacity={0.15}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* Clicked state indicator */}
      {clicked && !isBlueprint && (
        <mesh position={[0, h + 0.3, 0]} scale={[0.5, 0.02, 0.5]}>
          <ringGeometry args={[0.3, 0.4, 16]} />
          <meshBasicMaterial
            color="#2E5A44"
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};

// Export with memo for performance
export default React.memo(Balcony3D);