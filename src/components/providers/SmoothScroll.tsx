'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { usePerfLite } from '@/lib/usePerfLite';

export default function SmoothScroll() {
  const lite = usePerfLite();
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The cinematic pages use the shared ticker with native scroll and CSS
    // sticky stages. They do not need Lenis or ScrollTrigger to start.
    if (prefersReducedMotion || lite || document.getElementById('marketing-service')) return;

    let stopped = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([import('lenis'), import('gsap/ScrollTrigger')]).then(([{ default: Lenis }, { ScrollTrigger }]) => {
      if (stopped) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
        infinite: false,
      });

      lenis.on('scroll', ScrollTrigger.update);
      const updateTicker = (time: number) => lenis.raf(time * 1000);
      // The shared scroll callbacks read the position after Lenis updates it.
      gsap.ticker.add(updateTicker, false, true);
      gsap.ticker.lagSmoothing(500, 33);

      cleanup = () => {
        gsap.ticker.remove(updateTicker);
        lenis.destroy();
      };
    });

    return () => {
      stopped = true;
      cleanup?.();
    };
  }, [lite, pathname]);

  return null;
}
