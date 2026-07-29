import { useEffect } from 'react';
import Lenis from 'lenis';
import { useAnimation } from '../context/AnimationContext';

export const useLenis = () => {
  const { shouldEnableSmoothScroll } = useAnimation();

  useEffect(() => {
    if (!shouldEnableSmoothScroll) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      smoothTouch: false
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [shouldEnableSmoothScroll]);
};
