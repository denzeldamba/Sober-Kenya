import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cylinder, MeshDistortMaterial, Float } from '@react-three/drei';

const Coin = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    // Constant slow rotation
    meshRef.current.rotation.y += 0.01;
    meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime()) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Cylinder args={[1.5, 1.5, 0.2, 32]} ref={meshRef} rotation={[Math.PI / 2, 0, 0]}>
        {/* Gold Material for the token */}
        <meshStandardMaterial 
          color="#fbbf24" // Amber-400 (Gold)
          metalness={0.8}
          roughness={0.2}
          emissive="#b45309"
          emissiveIntensity={0.2}
        />
      </Cylinder>
    </Float>
  );
};

const RecoveryToken = () => {
  return (
    <div className="h-[200px] w-full flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <spotLight position={[-10, -10, -10]} angle={0.3} />
        <Coin />
      </Canvas>
    </div>
  );
};

export default RecoveryToken;