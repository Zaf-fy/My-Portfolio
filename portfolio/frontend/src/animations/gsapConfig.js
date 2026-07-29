import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export const initGsap = () => {
  if (typeof window !== 'undefined' && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
  return { gsap, ScrollTrigger };
};

export const createGsapContext = (func, scopeRef) => {
  const { gsap: g } = initGsap();
  if (scopeRef && scopeRef.current) {
    return g.context(func, scopeRef.current);
  }
  return g.context(func);
};

export default initGsap;
