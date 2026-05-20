import {Canvas, useFrame} from '@react-three/fiber';
import {useRef, useMemo, useState, useEffect} from 'react';
import * as THREE from 'three';
import EnhancedHero from './EnhancedHero';
import {PerspectiveCamera, OrbitControls} from '@react-three/drei';
import {isWebGLAvailable} from '../lib/webgl';

export default function HeroScene() {
  const [webglSupported, setWebglSupported] = useState(() => isWebGLAvailable());

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      {webglSupported ? (
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
          
          <EnhancedHero />
          
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      ) : (
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.1)_0%,transparent_70%)]" />
      )}
    </div>
  );
}
