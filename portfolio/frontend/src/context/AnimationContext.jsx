import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { isReducedMotionActive } from '../animations/reducedMotion';
import { getDevicePerformanceTier } from '../animations/deviceCapability';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const AnimationContext = createContext();

const defaultExperienceSettings = {
  animationIntensity: 'medium',
  enableSmoothScroll: true,
  enablePageTransitions: true,
  enableThreeHero: true,
  enableParticles: true,
  enableCustomCursor: true,
  enableCursorSpotlight: true,
  enableMagneticButtons: true,
  enableCardTilt: true,
  enableImageParallax: true,
  enableAnimatedStatistics: true,
  enableScrollProgress: true,
  threeHeroStyle: 'developer_workspace',
  particleDensity: 'medium',
  cursorStyle: 'combined'
};

export const AnimationProvider = ({ children }) => {
  const [experienceSettings, setExperienceSettings] = useState(defaultExperienceSettings);
  const [userMotionPreference, setUserMotionPreference] = useState(() => {
    return localStorage.getItem('portfolio_motion_preference') || 'system';
  });
  const [deviceTier, setDeviceTier] = useState('medium');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeSettings = async () => {
      try {
        const tier = await getDevicePerformanceTier();
        setDeviceTier(tier);

        const res = await axios.get(`${API_BASE_URL}/public/experience-settings`);
        if (res.data?.success && res.data?.data) {
          setExperienceSettings(res.data.data);
        }
      } catch (err) {
        // Fallback to default experience settings
      } finally {
        setLoading(false);
      }
    };
    initializeSettings();
  }, []);

  const isReducedMotion = isReducedMotionActive(userMotionPreference, experienceSettings.animationIntensity);

  const updateVisitorMotionPreference = (pref) => {
    setUserMotionPreference(pref);
    localStorage.setItem('portfolio_motion_preference', pref);
  };

  // Performance & Accessibility computed flags
  const shouldEnableThree =
    experienceSettings.enableThreeHero &&
    !isReducedMotion &&
    deviceTier !== 'low';

  const shouldEnableCursor =
    experienceSettings.enableCustomCursor &&
    !isReducedMotion &&
    deviceTier !== 'low';

  const shouldEnableTilt =
    experienceSettings.enableCardTilt &&
    !isReducedMotion &&
    deviceTier !== 'low';

  const shouldEnableParallax =
    experienceSettings.enableImageParallax &&
    !isReducedMotion &&
    deviceTier !== 'low';

  const shouldEnableSmoothScroll =
    experienceSettings.enableSmoothScroll &&
    !isReducedMotion &&
    deviceTier !== 'low';

  return (
    <AnimationContext.Provider
      value={{
        experienceSettings,
        setExperienceSettings,
        userMotionPreference,
        updateVisitorMotionPreference,
        deviceTier,
        isReducedMotion,
        shouldEnableThree,
        shouldEnableCursor,
        shouldEnableTilt,
        shouldEnableParallax,
        shouldEnableSmoothScroll,
        loading
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
};
