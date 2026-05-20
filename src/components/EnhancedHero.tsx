import {useRef, useMemo} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {Float, Sphere, MeshDistortMaterial, Points, PointMaterial} from '@react-three/drei';

export default function EnhancedHero() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Central Brain */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Sphere args={[1.5, 100, 100]}>
          <MeshDistortMaterial
            color="#f97316"
            distort={0.4}
            speed={2}
            roughness={0}
            metalness={0.8}
            emissive="#f97316"
            emissiveIntensity={0.2}
          />
        </Sphere>
      </Float>

      {/* Wireframe Hull */}
      <Sphere args={[2, 40, 40]}>
        <meshStandardMaterial 
            color="#f97316" 
            wireframe 
            transparent 
            opacity={0.05} 
        />
      </Sphere>

      {/* Floating Geometric Shards */}
      {Array.from({length: 20}).map((_, i) => (
        <Shard key={i} />
      ))}

      {/* Particle Cloud */}
      <Particles count={3000} />
    </group>
  );
}

function Shard() {
    const meshRef = useRef<THREE.Mesh>(null!);
    const pos = useMemo(() => [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
    ] as [number, number, number], []);
    
    const rot = useMemo(() => [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
    ] as [number, number, number], []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.x += 0.01;
        meshRef.current.rotation.y += 0.012;
        meshRef.current.position.y += Math.sin(t + pos[0]) * 0.005;
    });

    return (
        <mesh ref={meshRef} position={pos} rotation={rot}>
            <octahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#3b82f6" transparent opacity={0.3} wireframe />
        </mesh>
    );
}

function Particles({count}: {count: number}) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 15;
      p[i * 3 + 1] = (Math.random() - 0.5) * 15;
      p[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return p;
  }, [count]);

  return (
    <Points positions={points}>
      <PointMaterial
        transparent
        color="#f97316"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.4}
      />
    </Points>
  );
}
