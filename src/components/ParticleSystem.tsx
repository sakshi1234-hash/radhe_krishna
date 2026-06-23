import { useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { DeviceConfig } from '@/utils/deviceOptimization';

type Phase = 'ascension' | 'flight' | 'ascendance';

interface ParticleSystemProps {
  phase: Phase;
  particleCount: DeviceConfig['particleCount'];
}

export default function ParticleSystem({ phase, particleCount: counts }: ParticleSystemProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const [particleCount, setParticleCount] = useState(counts.ascension);

  // Update particle count based on phase using device-appropriate values
  useEffect(() => {
    if (phase === 'flight') {
      setParticleCount(counts.flight);
    } else if (phase === 'ascendance') {
      setParticleCount(counts.ascendance);
    } else {
      setParticleCount(counts.ascension);
    }
  }, [phase, counts]);

  useFrame(() => {
    if (!pointsRef.current) return;

    // Spiral motion during flight
    if (phase === 'flight') {
      pointsRef.current.rotation.z += 0.01;
    }

    // Geometric organization during ascendance
    if (phase === 'ascendance') {
      pointsRef.current.rotation.x += 0.002;
      pointsRef.current.rotation.y += 0.002;
    }
  });

  // Regenerate geometry when particle count changes
  useEffect(() => {
    if (!pointsRef.current) return;

    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      if (phase === 'flight') {
        // Spiral formation
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 2;
        positions[i]     = Math.cos(angle) * radius;
        positions[i + 1] = Math.random() * 3;
        positions[i + 2] = Math.sin(angle) * radius;
      } else {
        // Random cloud
        positions[i]     = (Math.random() - 0.5) * 4;
        positions[i + 1] = (Math.random() - 0.5) * 4;
        positions[i + 2] = (Math.random() - 0.5) * 4;
      }
    }

    const newGeometry = new THREE.BufferGeometry();
    newGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Dispose old geometry to free GPU memory before replacing
    pointsRef.current.geometry.dispose();
    pointsRef.current.geometry = newGeometry;
  }, [particleCount, phase]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.05}
        color="#FFD700"
        transparent
        opacity={phase === 'flight' ? 0.8 : 0.3}
      />
    </points>
  );
}
