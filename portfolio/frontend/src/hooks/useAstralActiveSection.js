import { useState, useEffect, useRef, useCallback } from 'react';

export const ASTRAL_SECTION_NAV_MAP = {
  home: 'home',
  about: 'about',
  abilities: 'abilities',
  projects: 'quests',
  quests: 'quests',
  journey: 'journey',
  services: 'quests',
  achievements: 'achievements',
  constellation: 'achievements',
  contact: 'contact'
};

export const ASTRAL_SECTION_IDS = [
  'home',
  'about',
  'abilities',
  'quests',
  'projects',
  'journey',
  'services',
  'achievements',
  'constellation',
  'contact'
];

/**
 * Centralized hook for detecting the active section in the Astral Realm portfolio.
 * Calculates viewport center activation zone, maps section IDs to nav keys,
 * handles Admin Preview scroll containers, and prevents false fallbacks to Home.
 */
export const useAstralActiveSection = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollDirection, setScrollDirection] = useState('down');

  const activeSectionRef = useRef('home');
  const navigationTargetRef = useRef('');
  const lastScrollYRef = useRef(0);
  const isUnmountedRef = useRef(false);

  const activeNavKey = ASTRAL_SECTION_NAV_MAP[activeSection] || 'home';

  // Helper to find scroll root (window vs Admin Preview scroll container)
  const getScrollRoot = useCallback(() => {
    const heroEl = document.getElementById('home') || document.querySelector('.astral-realm-container');
    if (!heroEl) return null;

    let parent = heroEl.parentElement;
    while (parent && parent !== document.body && parent !== document.documentElement) {
      const overflowY = window.getComputedStyle(parent).overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && parent.scrollHeight > parent.clientHeight) {
        return parent;
      }
      parent = parent.parentElement;
    }
    return null;
  }, []);

  const calculateActiveSection = useCallback(() => {
    if (isUnmountedRef.current) return;

    // If navigation click is in progress, preserve target
    if (navigationTargetRef.current) {
      const targetEl = document.getElementById(navigationTargetRef.current);
      if (targetEl) {
        const root = getScrollRoot();
        const rootRect = root
          ? root.getBoundingClientRect()
          : { top: 0, height: window.innerHeight };
        const headerHeight = 72;
        const activationY = rootRect.top + headerHeight + (rootRect.height - headerHeight) * 0.35;
        const rect = targetEl.getBoundingClientRect();

        if (rect.top <= activationY + 80 && rect.bottom >= activationY - 80) {
          // Reached destination section
          navigationTargetRef.current = '';
        } else {
          return;
        }
      }
    }

    const root = getScrollRoot();
    const rootRect = root
      ? root.getBoundingClientRect()
      : { top: 0, height: window.innerHeight };

    const headerHeight = 72;
    const activationY = rootRect.top + headerHeight + (rootRect.height - headerHeight) * 0.42;

    const sections = ASTRAL_SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    let bestSection = null;
    let bestDistance = Infinity;

    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      const containsActivation = rect.top <= activationY && rect.bottom >= activationY;
      const secCenter = rect.top + rect.height / 2;
      const distance = Math.abs(secCenter - activationY);

      if (containsActivation && distance < bestDistance) {
        bestSection = sec.id;
        bestDistance = distance;
      }
    });

    // Secondary fallback: section closest to activation line if none directly contains it
    if (!bestSection) {
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.bottom > rootRect.top + headerHeight && rect.top < rootRect.top + rootRect.height) {
          const secCenter = rect.top + rect.height / 2;
          const distance = Math.abs(secCenter - activationY);
          if (distance < bestDistance) {
            bestSection = sec.id;
            bestDistance = distance;
          }
        }
      });
    }

    // Never fall back to 'home' during temporary gaps; keep current confirmed section
    const resolvedSection = bestSection || activeSectionRef.current || 'home';

    if (resolvedSection !== activeSectionRef.current) {
      activeSectionRef.current = resolvedSection;
      setActiveSection(resolvedSection);
    }
  }, [getScrollRoot]);

  const navigateToSection = useCallback((targetId) => {
    navigationTargetRef.current = targetId;
    activeSectionRef.current = targetId;
    setActiveSection(targetId);

    const el = document.getElementById(targetId);
    if (el) {
      const root = getScrollRoot();
      if (root) {
        const headerHeight = 72;
        const rootTop = root.getBoundingClientRect().top;
        const elTop = el.getBoundingClientRect().top;
        const scrollOffset = elTop - rootTop - headerHeight + root.scrollTop;
        root.scrollTo({ top: Math.max(0, scrollOffset), behavior: 'smooth' });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [getScrollRoot]);

  useEffect(() => {
    isUnmountedRef.current = false;
    const root = getScrollRoot();
    const scrollTarget = root || window;

    const handleScroll = () => {
      if (isUnmountedRef.current) return;
      const currentY = root ? root.scrollTop : window.scrollY;
      const diff = currentY - lastScrollYRef.current;
      if (Math.abs(diff) >= 18) {
        setScrollDirection(diff > 0 ? 'down' : 'up');
        lastScrollYRef.current = currentY;
      }
      calculateActiveSection();
    };

    scrollTarget.addEventListener('scroll', handleScroll, { passive: true });

    // Handle URL hash on initial load (#about, #abilities, #quests, etc.)
    const hash = window.location.hash.replace('#', '');
    if (hash && ASTRAL_SECTION_IDS.includes(hash)) {
      activeSectionRef.current = hash;
      setActiveSection(hash);
    } else {
      calculateActiveSection();
    }

    // Recalculate after layout & image settle
    const rafId = requestAnimationFrame(calculateActiveSection);
    const settleTimer = setTimeout(calculateActiveSection, 150);

    const resizeObserver = new ResizeObserver(() => {
      calculateActiveSection();
    });
    if (root) {
      resizeObserver.observe(root);
    } else if (document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      isUnmountedRef.current = true;
      scrollTarget.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
      resizeObserver.disconnect();
    };
  }, [getScrollRoot, calculateActiveSection]);

  return {
    activeSection,
    activeNavKey,
    scrollDirection,
    navigateToSection
  };
};

export default useAstralActiveSection;
