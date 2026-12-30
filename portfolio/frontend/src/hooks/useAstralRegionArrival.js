import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ASTRAL_REGION_CONFIG,
  REGION_VISIT_TYPES,
  REGION_ARRIVAL_TIMINGS
} from '../constants/astralRegionArrivalDefaults';

/**
 * Custom hook for managing section-specific arrival states and transitions
 * in the Astral Region Arrival System.
 */
export const useAstralRegionArrival = ({
  enabled = true,
  activeSection = 'home',
  direction = 'down',
  navigationTarget = ''
}) => {
  const [regionStates, setRegionStates] = useState(() => {
    const initial = {};
    ASTRAL_REGION_CONFIG.forEach((sec) => {
      initial[sec.id] = {
        state: 'settled',
        visitType: REGION_VISIT_TYPES.INITIAL_LOAD,
        arrivalType: sec.arrivalType
      };
    });
    return initial;
  });

  const visitedSectionsRef = useRef(new Set(['home']));
  const lastActiveSectionRef = useRef('home');
  const lastAnimationTimeRef = useRef(0);
  const finishTimersRef = useRef({});
  const isInitialRenderRef = useRef(true);

  const clearTimers = useCallback(() => {
    Object.keys(finishTimersRef.current).forEach((key) => {
      if (finishTimersRef.current[key]) {
        clearTimeout(finishTimersRef.current[key]);
      }
    });
    finishTimersRef.current = {};
  }, []);

  useEffect(() => {
    const isReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!enabled || isReducedMotion) {
      clearTimers();
      setRegionStates((prev) => {
        const reset = {};
        ASTRAL_REGION_CONFIG.forEach((sec) => {
          reset[sec.id] = {
            state: 'settled',
            visitType: REGION_VISIT_TYPES.INITIAL_LOAD,
            arrivalType: sec.arrivalType
          };
        });
        return reset;
      });
      return undefined;
    }

    if (isInitialRenderRef.current) {
      isInitialRenderRef.current = false;
      visitedSectionsRef.current.add(activeSection);
      lastActiveSectionRef.current = activeSection;
      return undefined;
    }

    const currentSec = activeSection;
    const prevSec = lastActiveSectionRef.current;

    if (!currentSec || currentSec === prevSec) return undefined;

    // Cooldown check
    const now = Date.now();
    if (now - lastAnimationTimeRef.current < REGION_ARRIVAL_TIMINGS.cooldown) {
      lastActiveSectionRef.current = currentSec;
      visitedSectionsRef.current.add(currentSec);
      return undefined;
    }

    // Determine visit type
    let visitType = REGION_VISIT_TYPES.FIRST_VISIT;
    if (navigationTarget && navigationTarget === currentSec) {
      visitType = REGION_VISIT_TYPES.NAVIGATION_JUMP;
    } else if (visitedSectionsRef.current.has(currentSec)) {
      visitType = direction === 'up' ? REGION_VISIT_TYPES.UPWARD_RECALL : REGION_VISIT_TYPES.DOWNWARD_REVISIT;
    }

    visitedSectionsRef.current.add(currentSec);
    lastActiveSectionRef.current = currentSec;
    lastAnimationTimeRef.current = now;

    const currentConfig = ASTRAL_REGION_CONFIG.find((s) => s.id === currentSec);
    const arrivalType = currentConfig?.arrivalType || 'summoning';

    const arrivalState = visitType === REGION_VISIT_TYPES.UPWARD_RECALL
      ? 'recalling'
      : visitType === REGION_VISIT_TYPES.DOWNWARD_REVISIT
      ? 'refreshing'
      : 'arriving';

    const duration = visitType === REGION_VISIT_TYPES.UPWARD_RECALL
      ? REGION_ARRIVAL_TIMINGS.upwardRecallTotal
      : visitType === REGION_VISIT_TYPES.DOWNWARD_REVISIT
      ? REGION_ARRIVAL_TIMINGS.downwardRevisitTotal
      : visitType === REGION_VISIT_TYPES.NAVIGATION_JUMP
      ? REGION_ARRIVAL_TIMINGS.navigationJumpTotal
      : REGION_ARRIVAL_TIMINGS.firstVisitTotal;

    setRegionStates((prev) => ({
      ...prev,
      [currentSec]: {
        state: arrivalState,
        visitType,
        arrivalType
      }
    }));

    if (finishTimersRef.current[currentSec]) {
      clearTimeout(finishTimersRef.current[currentSec]);
    }

    finishTimersRef.current[currentSec] = setTimeout(() => {
      setRegionStates((prev) => ({
        ...prev,
        [currentSec]: {
          ...prev[currentSec],
          state: 'settled'
        }
      }));
    }, duration);

    return undefined;
  }, [enabled, activeSection, direction, navigationTarget, clearTimers]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  return regionStates;
};

export default useAstralRegionArrival;
