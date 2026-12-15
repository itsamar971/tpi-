import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';

type Win = Window & { __lenis?: Lenis };

/** Lenis smooth scroll on GSAP's ticker, synced to ScrollTrigger. Off under reduced motion. */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as Win).__lenis = lenis;
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as Win).__lenis;
    };
  }, []);
}

export const getLenis = () => (window as Win).__lenis;

export function scrollToTop(immediate = true) {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { immediate });
  window.scrollTo(0, 0);
}
