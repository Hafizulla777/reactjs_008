// src/components/Hero3D.jsx
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

// Pure mathematical generator isolated cleanly from render cycles
const generateParticles = (count) => {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    pos[i] = (Math.random() - 0.5) * 4;
  }
  return pos;
};

function ParticleField() {
  const ref = useRef();
  const count = 2000;
  
  const positions = useMemo(() => generateParticles(count), [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.05;
      ref.current.rotation.y -= delta * 0.03;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#475569" // Premium Slate-600 Core
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

function CoreObject() {
  const meshRef = useRef();

  // Subtle pulsing distortion scale math combined with clean rotations
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      meshRef.current.rotation.x = time * 0.15;
      meshRef.current.rotation.y = time * 0.2;
      
      // Dynamic structural pulse substitution for distortion material
      const pulse = 1 + Math.sin(time * 1.5) * 0.05;
      meshRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[0.5, 0.15, 120, 16]} />
      {/* 
        Using high-fidelity native meshPhysicalMaterial to create a gorgeous 
        translucent glass/steel centerpiece—100% immune to export version errors!
      */}
      <meshPhysicalMaterial
        color="#334155" // Slate-700
        roughness={0.15}
        metalness={0.9}
        transmission={0.6} // High end physical transparency raytracing
        thickness={0.5}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 2.2] }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[-5, 5, 2]} intensity={2.0} color="#64748b" />
        <CoreObject />
        <ParticleField />
      </Canvas>
    </div>
  );
}