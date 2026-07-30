import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Sky, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { ProceduralVilla } from './ProceduralVilla';

interface VillaSceneProps {
  mode: 'realistic' | 'blueprint' | 'construction';
  constructionProgress?: number;
  scrollProgress?: number;
}

// Camera Rig for Mouse Parallax + Scripted Scroll Damping Choreography
const CameraController: React.FC<{
  mode: 'realistic' | 'blueprint' | 'construction';
  scrollProgress: number;
}> = ({ mode, scrollProgress }) => {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (mode === 'realistic') {
      // Scripted camera trajectory based on scroll + subtle idle breathing + mouse parallax
      const baseAngle = 0.4 + scrollProgress * 0.5 + mouse.current.x * 0.12;
      const baseDist = 18 - scrollProgress * 4;
      const baseHeight = 7.5 - scrollProgress * 2.5 + mouse.current.y * 1.2 + Math.sin(time * 0.6) * 0.1;

      const targetX = baseDist * Math.sin(baseAngle);
      const targetZ = baseDist * Math.cos(baseAngle);
      const targetY = Math.max(3.5, baseHeight);

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3, delta);
      camera.lookAt(0, 1.2, 0);
    } else if (mode === 'blueprint') {
      // Front elevation camera framing
      const targetX = 0 + mouse.current.x * 0.4;
      const targetY = 3.2 + mouse.current.y * 0.4;
      const targetZ = 16 - scrollProgress * 3;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 4, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 4, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4, delta);
      camera.lookAt(0, 1.5, 0);
    } else if (mode === 'construction') {
      // Dynamic isometric aerial perspective
      const targetX = 14;
      const targetY = 11;
      const targetZ = 14;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3, delta);
      camera.lookAt(0, 1.5, 0);
    }
  });

  return null;
};

export const VillaScene: React.FC<VillaSceneProps> = ({
  mode,
  constructionProgress = 1,
  scrollProgress = 0,
}) => {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [18, 7.5, 18], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        dpr={[1, 2]}
      >
        <CameraController mode={mode} scrollProgress={scrollProgress} />

        {/* Photorealistic HDRI Sunset Environment reflections */}
        <Environment preset="sunset" background={false} />

        {/* Dusk Sky Atmosphere */}
        {mode === 'realistic' && (
          <Sky
            sunPosition={[100, 15, 100]}
            inclination={0.58}
            azimuth={0.25}
            mieCoefficient={0.005}
            mieDirectionalG={0.8}
            rayleigh={0.6}
            turbidity={8}
          />
        )}

        {/* Lighting setup: Warm low-angle key sun + cool sky fill */}
        <ambientLight intensity={mode === 'blueprint' ? 0.2 : 0.6} />
        <directionalLight
          position={[25, 18, 15]}
          intensity={mode === 'blueprint' ? 0.3 : 2.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
          color="#FFC499"
        />
        <directionalLight
          position={[-20, 15, -15]}
          intensity={mode === 'blueprint' ? 0.8 : 0.5}
          color={mode === 'blueprint' ? '#00D4FF' : '#38BDF8'}
        />

        {/* Villa Model */}
        <ProceduralVilla mode={mode} constructionProgress={constructionProgress} />

        {/* Ground Soft Contact Shadows */}
        {mode === 'realistic' && (
          <ContactShadows
            position={[0, -1.82, 0]}
            opacity={0.65}
            scale={40}
            blur={2.2}
            far={10}
            resolution={1024}
            color="#050B14"
          />
        )}

        {/* Blueprint CAD Grid Floor */}
        {mode === 'blueprint' && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]}>
            <planeGeometry args={[60, 60, 60, 60]} />
            <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.12} />
          </mesh>
        )}

        {/* Postprocessing Bloom & Vignette */}
        <EffectComposer enableNormalPass={false}>
          <Bloom
            intensity={mode === 'blueprint' ? 0.8 : 0.45}
            luminanceThreshold={0.7}
            luminanceSmoothing={0.9}
          />
          <Vignette offset={0.3} darkness={0.55} />
        </EffectComposer>

      </Canvas>
    </div>
  );
};
