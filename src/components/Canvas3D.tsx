
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import ParticleSystem from './ParticleSystem';
import { BloomEffectLayer } from './BloomEffect';
import { getDeviceConfig } from '@/utils/deviceOptimization';

type Phase = 'ascension' | 'flight' | 'ascendance';

interface Canvas3DProps {
  productRef: React.RefObject<THREE.Mesh | null>;
  phase: Phase;
}

const config = getDeviceConfig();

export default function Canvas3D({ productRef, phase }: Canvas3DProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 60 }}
      dpr={config.dpr}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
      }}
    >
      <color attach="background" args={['#000000']} />

      {/* Lights */}
      <directionalLight position={[2, 3, 2]} intensity={0.8} />
      <pointLight position={[0, -1, 0]} color="#FFD700" intensity={2} />
      <ambientLight intensity={0.5} />

      {/* Product - Your 3D Model */}
      <mesh ref={productRef} name="product">
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff8800" />
      </mesh>

      {/* Particle System */}
      <ParticleSystem phase={phase} particleCount={config.particleCount} />

      {/* Post-processing bloom — skipped on mobile */}
      {config.enablePostProcessing && <BloomEffectLayer phase={phase} />}

      {/* Scene Updates */}
      <SceneUpdater />
    </Canvas>
  );
}

function SceneUpdater() {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    // Camera slight orbit
    const time = clock.getElapsedTime();
    camera.position.x = Math.sin(time * 0.1) * 0.5;
  });

  return null;
}
