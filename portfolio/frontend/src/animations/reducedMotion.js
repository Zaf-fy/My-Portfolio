export const getSystemReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const isReducedMotionActive = (userPreference = 'system', siteIntensity = 'medium') => {
  if (siteIntensity === 'off') return true;
  if (userPreference === 'reduced') return true;
  if (userPreference === 'full') return false;
  return getSystemReducedMotion();
};
