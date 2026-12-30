import { useState, useEffect, useRef } from 'react';

const ASTRAL_SECTION_ORDER = [
  'home',
  'about',
  'abilities',
  'projects',
  'journey',
  'achievements',
  'constellation',
  'contact'
];

const CLOUD_TRANSITION_CONFIG = {
  downwardDuration: 760,
  upwardDuration: 520,
  cooldown: 1600,
  stabilityDelay: 180,
  fastScrollSettleDelay: 220,
  scrollDirectionThreshold: 18,
  mobileDuration: 580,
  mobileSettleDelay: 260
};

const CLOUD_PHASES = {
  IDLE: 'idle',
  ENTERING: 'entering',
  COVERED: 'covered',
  EXITING: 'exiting'
};

/**
 * Modernized custom hook for detecting scroll section transitions in the Astral Realm.
 * Employs initialization guards, viewport central zone detection, stability debouncing,
 * and direction awareness for Celestial Cloud Veil and Reverse Celestial Mist.
 */
export const useAstralSectionTransition = (enabled = true) => {
  const [transitionState, setTransitionState] = useState({
    active: false,
    direction: 'down',
    fromSection: '',
    toSection: ''
  });

  const activeSectionRef = useRef('');
  const previousSectionRef = useRef('');
  const hasInitialSectionRef = useRef(false);
  const transitionRunningRef = useRef(false);
  const phaseRef = useRef(CLOUD_PHASES.IDLE);
  const lastTransitionTimeRef = useRef(0);
  const lastTransitionPairRef = useRef('');
  const pendingSectionRef = useRef('');
  const lastScrollYRef = useRef(0);
  const directionRef = useRef('down');
  const navigationTargetRef = useRef('');

  // Timers
  const stableSectionTimerRef = useRef(null);
  const fastScrollTimerRef = useRef(null);
  const finishTimerRef = useRef(null);

  const clearTransitionTimers = () => {
    if (stableSectionTimerRef.current) {
      clearTimeout(stableSectionTimerRef.current);
      stableSectionTimerRef.current = null;
    }
    if (fastScrollTimerRef.current) {
      clearTimeout(fastScrollTimerRef.current);
      fastScrollTimerRef.current = null;
    }
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
  };

  useEffect(() => {
    // Reduced motion check
    const isReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!enabled || isReducedMotion) {
      clearTransitionTimers();
      setTransitionState({ active: false, direction: 'down', fromSection: '', toSection: '' });
      transitionRunningRef.current = false;
      phaseRef.current = CLOUD_PHASES.IDLE;
      return undefined;
    }

    const isMobile = window.innerWidth <= 768;
    const stabilityDelay = isMobile
      ? CLOUD_TRANSITION_CONFIG.mobileSettleDelay
      : CLOUD_TRANSITION_CONFIG.stabilityDelay;

    // Scroll listener for movement threshold and direction tracking
    const handleScroll = () => {
      if (document.hidden) return;
      const currentY = window.scrollY;
      const diff = currentY - lastScrollYRef.current;
      if (Math.abs(diff) >= CLOUD_TRANSITION_CONFIG.scrollDirectionThreshold) {
        directionRef.current = diff > 0 ? 'down' : 'up';
        lastScrollYRef.current = currentY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Handle tab visibility changes
    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearTransitionTimers();
        setTransitionState((prev) => ({ ...prev, active: false }));
        transitionRunningRef.current = false;
        phaseRef.current = CLOUD_PHASES.IDLE;
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const sectionElements = ASTRAL_SECTION_ORDER
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sectionElements.length === 0) {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      return undefined;
    }

    const executeTransition = (fromSec, toSec) => {
      const transitionPair = `${fromSec}->${toSec}`;
      const now = Date.now();
      const timeSinceLast = now - lastTransitionTimeRef.current;

      // Guards: running, cooldown, duplicate transition pair
      if (
        transitionRunningRef.current ||
        phaseRef.current !== CLOUD_PHASES.IDLE ||
        timeSinceLast < CLOUD_TRANSITION_CONFIG.cooldown ||
        lastTransitionPairRef.current === transitionPair
      ) {
        return;
      }

      // Determine direction from canonical section order if both valid
      const fromIdx = ASTRAL_SECTION_ORDER.indexOf(fromSec);
      const toIdx = ASTRAL_SECTION_ORDER.indexOf(toSec);
      let transitionDirection = directionRef.current;
      if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
        transitionDirection = toIdx > fromIdx ? 'down' : 'up';
      }

      transitionRunningRef.current = true;
      phaseRef.current = CLOUD_PHASES.ENTERING;
      lastTransitionTimeRef.current = now;
      lastTransitionPairRef.current = transitionPair;
      previousSectionRef.current = fromSec;
      activeSectionRef.current = toSec;

      const duration = isMobile
        ? CLOUD_TRANSITION_CONFIG.mobileDuration
        : transitionDirection === 'up'
        ? CLOUD_TRANSITION_CONFIG.upwardDuration
        : CLOUD_TRANSITION_CONFIG.downwardDuration;

      setTransitionState({
        active: true,
        direction: transitionDirection,
        fromSection: fromSec,
        toSection: toSec
      });

      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
      finishTimerRef.current = setTimeout(() => {
        setTransitionState((prev) => ({ ...prev, active: false }));
        transitionRunningRef.current = false;
        phaseRef.current = CLOUD_PHASES.IDLE;
      }, duration);
    };

    const handleIntersection = (entries) => {
      if (document.hidden) return;

      // Select candidate section with max intersection ratio
      let bestCandidate = null;
      let highestRatio = 0;

      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio > highestRatio) {
          highestRatio = entry.intersectionRatio;
          bestCandidate = entry.target.id;
        }
      });

      if (!bestCandidate) return;

      const candidateSectionId = bestCandidate;

      // 1. INITIALIZATION GUARD: Run silently on page load
      if (!hasInitialSectionRef.current) {
        hasInitialSectionRef.current = true;
        activeSectionRef.current = candidateSectionId;
        previousSectionRef.current = candidateSectionId;
        return;
      }

      // Ignore unchanged section
      if (candidateSectionId === activeSectionRef.current) {
        pendingSectionRef.current = '';
        return;
      }

      // If navbar click was registered, skip intermediate sections until destination reached
      if (navigationTargetRef.current && candidateSectionId !== navigationTargetRef.current) {
        return;
      }

      // Debounce section stability
      pendingSectionRef.current = candidateSectionId;
      if (stableSectionTimerRef.current) clearTimeout(stableSectionTimerRef.current);

      stableSectionTimerRef.current = setTimeout(() => {
        const destSection = pendingSectionRef.current;
        const currentActive = activeSectionRef.current;

        if (destSection && destSection !== currentActive) {
          executeTransition(currentActive, destSection);
          if (navigationTargetRef.current === destSection) {
            navigationTargetRef.current = '';
          }
        }
      }, stabilityDelay);
    };

    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: '-38% 0px -38% 0px',
      threshold: [0, 0.1, 0.25]
    });

    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.disconnect();
      clearTransitionTimers();
      transitionRunningRef.current = false;
      phaseRef.current = CLOUD_PHASES.IDLE;
    };
  }, [enabled]);

  return transitionState;
};

export default useAstralSectionTransition;
