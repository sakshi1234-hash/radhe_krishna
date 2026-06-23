import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { BloomEffect } from 'postprocessing';

type Phase = 'ascension' | 'flight' | 'ascendance';

interface BloomEffectLayerProps {
  phase: Phase;
}

export function BloomEffectLayer({ phase }: BloomEffectLayerProps) {
  const bloomRef = useRef<BloomEffect>(null);

  useFrame(() => {
    if (!bloomRef.current) return;

    // Smoothly increase bloom during flight, ease back otherwise
    if (phase === 'flight') {
      bloomRef.current.intensity = Math.min(bloomRef.current.intensity + 0.05, 2);
    } else {
      bloomRef.current.intensity = Math.max(bloomRef.current.intensity - 0.05, 0.5);
    }
  });

  return (
    <EffectComposer>
      <Bloom
        ref={bloomRef}
        intensity={0.5}
        luminanceThreshold={0.8}
        luminanceSmoothing={0.9}
      />
    </EffectComposer>
  );
}
