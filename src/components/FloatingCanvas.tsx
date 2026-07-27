"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// Individual Floating Shape Component
interface FloatingShapeProps {
  geometry: React.ReactNode;
  color: string;
  position: [number, number, number];
  scale: number;
  speed: number;
}

function FloatingShape({ geometry, color, position, scale, speed }: FloatingShapeProps) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const initialY = position[1];
  const phase = useMemo(() => Math.random() * 100, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    // Rotate shape
    meshRef.current.rotation.x = time * 0.25 * speed;
    meshRef.current.rotation.y = time * 0.3 * speed;
    // Bobbing height
    meshRef.current.position.y = initialY + Math.sin(time * 0.6 * speed + phase) * 0.45;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometry}
      <meshStandardMaterial
        color={color}
        roughness={0.15}
        metalness={0.85}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

// Particle field (Star dust) drifting upward and responsive to cursor position
function ParticleField({ count = 100 }) {
  const pointsRef = useRef<THREE.Points | null>(null);

  // Generate random positions
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      arr[i] = (Math.random() - 0.5) * 30; // X
      arr[i + 1] = (Math.random() - 0.5) * 30; // Y
      arr[i + 2] = (Math.random() - 0.5) * 30; // Z
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const positionsAttr = pointsRef.current.geometry.attributes.position;
    const array = positionsAttr.array as Float32Array;

    // Sway points slightly towards mouse position
    const targetX = state.pointer.x * 3.5;
    const targetY = state.pointer.y * 3.5;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      // Drift upwards
      array[idx + 1] += 0.003;
      
      // If particle drifts out of upper bounds, reset it to bottom
      if (array[idx + 1] > 15) {
        array[idx + 1] = -15;
        array[idx] = (Math.random() - 0.5) * 30;
      }

      // Add mouse cursor gravity sway
      array[idx] += (targetX - array[idx]) * 0.001;
      array[idx + 2] += (targetY - array[idx + 2]) * 0.001;
    }
    
    positionsAttr.needsUpdate = true;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#06b6d4"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// Centerpiece Distorted Energy Sphere
function CenterpieceSphere() {
  const meshRef = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Rotate sphere core
    meshRef.current.rotation.x = time * 0.12;
    meshRef.current.rotation.y = time * 0.08;
    
    // Tiny bobbing
    meshRef.current.position.y = Math.sin(time * 0.5) * 0.15;
  });

  return (
    <mesh ref={meshRef} scale={1.65}>
      <sphereGeometry args={[1, 64, 64]} />
      <MeshDistortMaterial
        color="#a855f7"
        speed={0.4}
        distort={0.15}
        roughness={0.15}
        metalness={0.85}
      />
    </mesh>
  );
}

export default function FloatingCanvas() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Lights */}
        <ambientLight intensity={0.4} />
        
        {/* Colorized spotlights to create high contrast neon glows */}
        <pointLight position={[-10, 5, 5]} color="#06b6d4" intensity={2.0} />
        <pointLight position={[10, -5, 5]} color="#a855f7" intensity={2.0} />
        <directionalLight position={[0, 10, 0]} color="#ffffff" intensity={0.5} />
        
        {/* 3D Elements */}
        <CenterpieceSphere />
        
        {/* Drifting particle field */}
        <ParticleField count={100} />
      </Canvas>
    </div>
  );
}
