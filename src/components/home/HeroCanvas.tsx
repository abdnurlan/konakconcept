'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Float,
  PresentationControls,
} from '@react-three/drei';
import * as THREE from 'three';

function LoungeObject() {
  const groupRef = useRef<THREE.Group>(null);

  const upholstery = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#d8c5ad',
        roughness: 0.9,
        metalness: 0.02,
        clearcoat: 0.18,
        clearcoatRoughness: 0.92,
      }),
    []
  );

  const wood = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#4e3725',
        roughness: 0.55,
        metalness: 0.16,
      }),
    []
  );

  const accent = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#f7efe4',
        roughness: 0.25,
        metalness: 0.2,
        transmission: 0.15,
        thickness: 0.8,
      }),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.08;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.42) * 0.04;
  });

  return (
    <PresentationControls
      global
      speed={1.4}
      rotation={[0.04, -0.34, 0]}
      polar={[-0.12, 0.14]}
      azimuth={[-0.55, 0.4]}
      snap
    >
      <Float speed={1.8} rotationIntensity={0.18} floatIntensity={0.35}>
        <group ref={groupRef} scale={1.04}>
          <mesh position={[0, -0.06, 0]} material={upholstery} castShadow>
            <boxGeometry args={[2.1, 0.24, 1.05]} />
          </mesh>
          <mesh position={[0, 0.56, -0.4]} material={upholstery} castShadow>
            <boxGeometry args={[2.1, 0.86, 0.22]} />
          </mesh>
          <mesh position={[-0.92, 0.22, 0.02]} material={upholstery} castShadow>
            <boxGeometry args={[0.18, 0.52, 1.02]} />
          </mesh>
          <mesh position={[0.92, 0.22, 0.02]} material={upholstery} castShadow>
            <boxGeometry args={[0.18, 0.52, 1.02]} />
          </mesh>
          <mesh position={[-0.46, 0.18, 0.06]} material={accent} castShadow>
            <boxGeometry args={[0.82, 0.14, 0.82]} />
          </mesh>
          <mesh position={[0.46, 0.18, 0.06]} material={accent} castShadow>
            <boxGeometry args={[0.82, 0.14, 0.82]} />
          </mesh>
          <mesh position={[0, 0.98, -0.56]} material={wood} castShadow>
            <torusGeometry args={[0.32, 0.035, 18, 60]} />
          </mesh>
          {[
            [-0.82, -0.38, 0.38],
            [0.82, -0.38, 0.38],
            [-0.82, -0.38, -0.38],
            [0.82, -0.38, -0.38],
          ].map((position, index) => (
            <mesh
              key={index}
              position={position as [number, number, number]}
              material={wood}
              castShadow
            >
              <cylinderGeometry args={[0.03, 0.025, 0.48, 10]} />
            </mesh>
          ))}
        </group>
      </Float>
    </PresentationControls>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [3.1, 1.55, 3.4], fov: 32 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <AdaptiveDpr pixelated />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[4, 5, 3]}
        intensity={1.4}
        color="#fff7ee"
        castShadow
      />
      <directionalLight position={[-4, 2, -3]} intensity={0.36} color="#d8b99d" />
      <pointLight position={[0, 2.5, 2]} intensity={0.45} color="#ffe7c8" />

      <LoungeObject />

      <ContactShadows
        position={[0, -0.82, 0]}
        opacity={0.34}
        scale={10}
        blur={2.4}
        far={3.2}
        color="#483224"
      />
      <Environment preset="apartment" />
      <fog attach="fog" args={['#f5eee6', 5.5, 14]} />
    </Canvas>
  );
}
