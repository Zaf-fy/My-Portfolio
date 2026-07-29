/**
 * Particle Scanner Configuration Settings
 */
export const portraitScannerConfig = {
  desktopParticleCount: 6500,
  tabletParticleCount: 3500,
  mobileParticleCount: 1800,
  desktopPointSize: 1.1,
  tabletPointSize: 1.0,
  mobilePointSize: 0.9,
  targetAspect: 225 / 300,
  targetBounds: {
    minX: -1.0,
    maxX: 1.0,
    minY: -1.35,
    maxY: 1.35
  },
  holdDurations: {
    portrait: 4.0,
    symbol: 1.8
  },
  morphDuration: 1.3
};
