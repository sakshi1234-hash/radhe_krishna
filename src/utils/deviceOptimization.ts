type DPR = number | [number, number];

interface ParticleCountConfig {
  ascension: number;
  flight: number;
  ascendance: number;
}

export interface DeviceConfig {
  particleCount: ParticleCountConfig;
  dpr: DPR;
  textureSize: number;
  enablePostProcessing: boolean;
  animationDuration: number;
}

export const getDeviceConfig = (): DeviceConfig => {
  const width = window.innerWidth;

  if (width < 768) {
    // Mobile — minimal rendering load
    return {
      particleCount: { ascension: 30, flight: 150, ascendance: 100 },
      dpr: 1,
      textureSize: 1024,
      enablePostProcessing: false,
      animationDuration: 14,
    };
  } else if (width < 1024) {
    // Tablet — balanced
    return {
      particleCount: { ascension: 50, flight: 300, ascendance: 150 },
      dpr: [1, 1.5],
      textureSize: 2048,
      enablePostProcessing: true,
      animationDuration: 12,
    };
  } else {
    // Desktop — full fidelity
    return {
      particleCount: { ascension: 50, flight: 500, ascendance: 200 },
      dpr: [1, 2],
      textureSize: 4096,
      enablePostProcessing: true,
      animationDuration: 10,
    };
  }
};
