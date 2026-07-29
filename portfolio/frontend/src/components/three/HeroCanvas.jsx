import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useAnimation } from '../../context/AnimationContext';
import { ThreeErrorBoundary } from './ThreeErrorBoundary';
import { StaticHeroFallback } from './StaticHeroFallback';
import { DeveloperScene } from './DeveloperScene';

export const HeroCanvas = () => {
  const { shouldEnableThree, experienceSettings, deviceTier } = useAnimation();

  if (!shouldEnableThree) {
    return <StaticHeroFallback />;
  }

  const dpr = deviceTier === 'high' ? [1, 2] : deviceTier === 'medium' ? [1, 1.5] : [1, 1];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <ThreeErrorBoundary>
        <Suspense fallback={<StaticHeroFallback />}>
          <Canvas
            dpr={dpr}
            camera={{ position: [0, 0, 5], fov: 60 }}
            gl={{ powerPreference: 'high-performance', antialias: deviceTier === 'high' }}
            className="w-full h-full"
          >
            <DeveloperScene
              heroStyle={experienceSettings.threeHeroStyle}
              particleDensity={experienceSettings.particleDensity}
            />
          </Canvas>
        </Suspense>
      </ThreeErrorBoundary>
    </div>
  );
};
