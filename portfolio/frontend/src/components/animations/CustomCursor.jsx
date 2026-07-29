import React, { useEffect, useState } from 'react';
import { useAnimation } from '../../context/AnimationContext';

export const CustomCursor = () => {
  const { shouldEnableCursor, experienceSettings } = useAnimation();
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailing, setTrailing] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!shouldEnableCursor) return;

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      setPosition({ x: e.clientX, y: e.clientY });

      // Interactive hover check
      const target = e.target;
      const isInteractive =
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA';

      setIsHovered(!!isInteractive);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [shouldEnableCursor, isVisible]);

  // Smooth ring trailing animation
  useEffect(() => {
    if (!shouldEnableCursor || !isVisible) return;
    let animationFrame;

    const loop = () => {
      setTrailing((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.2,
        y: prev.y + (position.y - prev.y) * 0.2
      }));
      animationFrame = requestAnimationFrame(loop);
    };

    loop();
    return () => cancelAnimationFrame(animationFrame);
  }, [position, shouldEnableCursor, isVisible]);

  if (!shouldEnableCursor || !isVisible) return null;

  const styleType = experienceSettings.cursorStyle || 'combined';

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Inner Dot */}
      {(styleType === 'dot' || styleType === 'combined') && (
        <div
          className={`fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-accent-primary transition-transform duration-100 ease-out ${
            isHovered ? 'scale-150 bg-accent-cyan' : ''
          }`}
          style={{
            transform: `translate3d(${position.x - 5}px, ${position.y - 5}px, 0)`
          }}
        />
      )}

      {/* Outer Ring */}
      {(styleType === 'ring' || styleType === 'combined') && (
        <div
          className={`fixed top-0 left-0 w-8 h-8 rounded-full border border-accent-primary/50 transition-transform duration-150 ease-out ${
            isHovered ? 'scale-150 border-accent-cyan bg-accent-cyan/10' : ''
          }`}
          style={{
            transform: `translate3d(${trailing.x - 16}px, ${trailing.y - 16}px, 0)`
          }}
        />
      )}
    </div>
  );
};
