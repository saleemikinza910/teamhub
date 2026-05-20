import {Canvas, useFrame} from '@react-three/fiber';
import {useRef} from 'react';
import * as THREE from 'three';
import {PerspectiveCamera} from '@react-three/drei';

function Box() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.5;
    meshRef.current.rotation.y = t * 0.8;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="white" wireframe />
    </mesh>
  );
}

export default function Logo3D() {
  return (
    <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-black/20 overflow-hidden">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} />
        <Box />
      </Canvas>
    </div>
  );
}
