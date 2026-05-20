import {useRef, useMemo} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {MeshDistortMaterial, Sphere, Float} from '@react-three/drei';

export default function SystemCore() {
  const meshRef = useRef<THREE.Group>(null!);
  const ringsRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
        meshRef.current.rotation.y = t * 0.1;
        meshRef.current.rotation.z = Math.sin(t * 0.5) * 0.1;
    }
    if (ringsRef.current) {
        ringsRef.current.children.forEach((child, i) => {
            child.rotation.x = t * (0.2 + i * 0.1);
            child.rotation.y = t * (0.15 + i * 0.05);
        });
    }
  });

  return (
    <group ref={meshRef}>
      {/* Central Core */}
      <Float speed={5} rotationIntensity={2} floatIntensity={2}>
        <Sphere args={[1, 64, 64]}>
          <MeshDistortMaterial
            color="var(--accent-color)"
            distort={0.4}
            speed={4}
            roughness={0}
            metalness={1}
            emissive="var(--accent-color)"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </Float>

      {/* Orbital Rings */}
      <group ref={ringsRef}>
        {[1.6, 2.2, 2.8].map((radius, i) => (
          <mesh key={i}>
            <torusGeometry args={[radius, 0.02, 16, 100]} />
            <meshStandardMaterial 
                color="white" 
                transparent 
                opacity={0.1 + (i * 0.05)} 
                emissive="white"
                emissiveIntensity={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Connection Nodes */}
      {Array.from({length: 12}).map((_, i) => (
        <Node key={i} index={i} />
      ))}
    </group>
  );
}

function Node({index}: {index: number}) {
    const meshRef = useRef<THREE.Mesh>(null!);
    const angle = (index / 12) * Math.PI * 2;
    const radius = 3;
    
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const offset = Math.sin(t * 2 + index) * 0.2;
        meshRef.current.position.set(
            (radius + offset) * Math.cos(angle + t * 0.1),
            (radius + offset) * Math.sin(angle + t * 0.1),
            Math.cos(t + index) * 0.5
        );
    });

    return (
        <mesh ref={meshRef}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="var(--accent-color)" emissive="var(--accent-color)" emissiveIntensity={1} />
        </mesh>
    );
}
