import {Canvas, useFrame} from '@react-three/fiber';
import {useRef, useState, useEffect} from 'react';
import * as THREE from 'three';
import {Float, RoundedBox, Text, useTexture} from '@react-three/drei';
import {isWebGLAvailable} from '../lib/webgl';
import {User} from 'lucide-react';

function ProfileCard3D({avatarUrl, name}: {avatarUrl: string, name: string}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const avatarTexture = useTexture(avatarUrl);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        hovered ? 0.4 : 0,
        0.1
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        hovered ? -0.2 : 0,
        0.1
      );
    }
  });

  return (
    <Float speed={3} rotationIntensity={0.8} floatIntensity={1}>
      <mesh 
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <RoundedBox args={[3, 4, 0.2]} radius={0.1}>
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.2} />
        </RoundedBox>
        
        {/* Avatar Plane */}
        <mesh position={[0, 0.5, 0.11]}>
            <planeGeometry args={[2.2, 2.2]} />
            <meshStandardMaterial map={avatarTexture} />
        </mesh>

        {/* Accent strip */}
        <mesh position={[0, 1.8, 0.11]}>
           <planeGeometry args={[3, 0.4]} />
           <meshStandardMaterial color="#f97316" />
        </mesh>

        <Text
          position={[0, -1.2, 0.11]}
          fontSize={0.25}
          color="#0f172a"
        >
          {name.toUpperCase()}
        </Text>

        <Text
          position={[0, -1.5, 0.11]}
          fontSize={0.15}
          color="#64748b"
          maxWidth={2}
          textAlign="center"
        >
          AUTHENTICATED NEXUS MEMBER
        </Text>
      </mesh>
    </Float>
  );
}

export default function ProfileScene({avatarUrl, name}: {avatarUrl: string, name: string}) {
  const [webglSupported, setWebglSupported] = useState(() => isWebGLAvailable());

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  return (
    <div className="w-full h-[400px] cursor-grab active:cursor-grabbing">
      {webglSupported ? (
        <Canvas shadows>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} castShadow />
          <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <ProfileCard3D avatarUrl={avatarUrl} name={name} />
        </Canvas>
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-slate-900 border border-white/5 rounded-[2rem] p-10">
            <div className="flex flex-col items-center gap-6">
                <div className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-orange-500 shadow-2xl">
                    <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">{name}</h3>
                    <p className="text-xs font-black text-orange-500 uppercase tracking-[0.2em] mt-1">Authenticated Member</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                    <User size={14} className="text-orange-500" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Level 7 Operative</span>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
