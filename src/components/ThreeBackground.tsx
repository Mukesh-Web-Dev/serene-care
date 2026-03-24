import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const Blob = ({ position, color, speed, distort, scale = 1 }: { position: [number, number, number], color: string, speed: number, distort: number, scale?: number }) => {
  const mesh = useRef<THREE.Mesh>(null!);
  const { mouse, viewport } = useThree();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Floating movement
    mesh.current.position.y = position[1] + Math.sin(t * speed) * 0.5;
    mesh.current.position.x = position[0] + Math.cos(t * speed * 0.5) * 0.3;
    
    // Mouse interaction - subtle push away
    const targetX = (mouse.x * viewport.width) / 2;
    const targetY = (mouse.y * viewport.height) / 2;
    
    mesh.current.position.x += (targetX - mesh.current.position.x) * 0.01;
    mesh.current.position.y += (targetY - mesh.current.position.y) * 0.01;
  });

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={1.5}>
      <Sphere ref={mesh} args={[1, 64, 64]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          speed={speed}
          distort={distort}
          radius={1}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const Scene = () => {
  const group = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.z = t * 0.05;
  });

  return (
    <group ref={group}>
      <Blob position={[-5, 3, -2]} color="#3B82F6" speed={1.2} distort={0.4} scale={1.5} />
      <Blob position={[6, -3, -4]} color="#10B981" speed={1.8} distort={0.5} scale={2} />
      <Blob position={[-3, -5, -6]} color="#6366F1" speed={0.8} distort={0.3} scale={1.2} />
      <Blob position={[4, 5, -8]} color="#F59E0B" speed={1.5} distort={0.6} scale={1.8} />
      <Blob position={[0, 0, -10]} color="#EC4899" speed={1} distort={0.4} scale={2.5} />
    </group>
  );
};

const ThreeBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 opacity-20 pointer-events-none">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={50} />
        <ambientLight intensity={0.4} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#3B82F6" intensity={1} />
        <pointLight position={[10, -10, 10]} color="#10B981" intensity={0.5} />
        
        <Scene />
        
        <gridHelper 
          args={[40, 40, 0x3B82F6, 0x1E293B]} 
          rotation={[Math.PI / 2.5, 0, 0]} 
          position={[0, -5, -10]} 
          material-opacity={0.1}
          material-transparent={true}
        />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
