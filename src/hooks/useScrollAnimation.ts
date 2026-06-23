import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(
  targetRef: React.RefObject<HTMLDivElement | null>,
  productRef: React.RefObject<THREE.Mesh | null>
) {
  useEffect(() => {
    if (!productRef.current) return;

    const product = productRef.current;

    // PHASE 1: ASCENSION (0-40%)
    const phase1 = gsap.timeline({
      scrollTrigger: {
        trigger: targetRef.current,
        start: 'top 50%',
        end: '40% 50%',
        scrub: 1,
        markers: false, // Set to true for debugging
      },
    });

    phase1.to(product.position, {
      y: 2,
      duration: 1,
      ease: 'power1.inOut',
    });

    phase1.to(
      product.rotation,
      {
        z: Math.PI * 0.5,
        duration: 1,
        ease: 'power2.inOut',
      },
      0
    );

    // PHASE 2: FLIGHT (40-75%)
    const phase2 = gsap.timeline({
      scrollTrigger: {
        trigger: targetRef.current,
        start: '40% 50%',
        end: '75% 50%',
        scrub: 1.5,
      },
    });

    phase2.to(product.position, {
      y: 5,
      duration: 1,
      ease: 'power2.out',
    });

    phase2.to(
      product.rotation,
      {
        x: Math.PI * 2,
        y: Math.PI * 2.5,
        z: Math.PI * 1.5,
        duration: 1,
        ease: 'none',
      },
      0
    );

    // PHASE 3: ASCENDANCE (75-100%)
    const phase3 = gsap.timeline({
      scrollTrigger: {
        trigger: targetRef.current,
        start: '75% 50%',
        end: 'bottom 50%',
        scrub: 1.2,
      },
    });

    phase3.to(product.position, {
      y: 5.5,
      x: 0,
      z: 0,
      duration: 1,
      ease: 'power3.inOut',
    });

    return () => {
      // Kill ScrollTrigger instances first, then the timelines
      phase1.scrollTrigger?.kill();
      phase2.scrollTrigger?.kill();
      phase3.scrollTrigger?.kill();
      phase1.kill();
      phase2.kill();
      phase3.kill();
    };
  }, [targetRef, productRef]);
}
