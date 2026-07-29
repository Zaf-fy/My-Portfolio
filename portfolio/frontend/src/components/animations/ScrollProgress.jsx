import React, { useEffect, useState } from 'react';
import { useAnimation } from '../../context/AnimationContext';

export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const { experienceSettings, isReducedMotion } = useAnimation();

  useEffect(() => {
    if (isReducedMotion || !experienceSettings.enableScrollProgress) return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isReducedMotion, experienceSettings.enableScrollProgress]);

  if (isReducedMotion || !experienceSettings.enableScrollProgress || progress === 0) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-accent-primary via-accent-cyan to-indigo-400 origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
};
