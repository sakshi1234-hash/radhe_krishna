import { useEffect, useState } from 'react';
import ScrollTrigger from 'gsap/ScrollTrigger';
import gsap from 'gsap';

gsap.registerPlugin(ScrollTrigger);

type Phase = 'ascension' | 'flight' | 'ascendance';

export function usePhaseTracker(containerRef: React.RefObject<HTMLDivElement | null>) {
  const [phase, setPhase] = useState<Phase>('ascension');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const progress = self.progress;
        setScrollProgress(progress);

        if (progress < 0.4) {
          setPhase('ascension');
        } else if (progress < 0.75) {
          setPhase('flight');
        } else {
          setPhase('ascendance');
        }
      },
    });

    // Development-only visual markers for scroll range
    if (import.meta.env.DEV) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: '0% center',
        end: '100% center',
        markers: true,
      });
    }

    return () => {
      // Clean up main trigger and any dev markers
      trigger.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [containerRef]);

  return { phase, scrollProgress };
}
