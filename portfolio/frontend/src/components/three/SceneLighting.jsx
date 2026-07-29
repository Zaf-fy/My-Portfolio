import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const SceneLighting = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <>
      <ambientLight intensity={isDark ? 0.6 : 0.9} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={isDark ? 1.2 : 1.5}
        color={isDark ? '#6366f1' : '#38bdf8'}
      />
      <pointLight
        position={[-10, -10, -5]}
        intensity={0.8}
        color={isDark ? '#a855f7' : '#818cf8'}
      />
    </>
  );
};
