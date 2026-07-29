import React from 'react';

export const ParticleBackground = () => {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  return (
    <div className="particles-container absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl animate-pulse-slow"></div>
    </div>
  );
};
