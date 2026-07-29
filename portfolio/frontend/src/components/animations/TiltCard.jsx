import React, { useRef, useState } from 'react';
import { useAnimation } from '../../context/AnimationContext';

export const TiltCard = ({ children, className = '', maxTilt = 6 }) => {
  const ref = useRef(null);
  const [style, setStyle] = useState({});
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const { shouldEnableTilt } = useAnimation();

  const handleMouseMove = (e) => {
    if (!shouldEnableTilt || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const rotateX = (-(y - height / 2) / (height / 2)) * maxTilt;
    const rotateY = ((x - width / 2) / (width / 2)) * maxTilt;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out'
    });

    setSpotlight({
      x: ((x / width) * 100).toFixed(1),
      y: ((y / height) * 100).toFixed(1),
      opacity: 0.15
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-out'
    });
    setSpotlight({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Pointer Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(99, 102, 241, 0.4), transparent 40%)`
        }}
      />
      {children}
    </div>
  );
};
