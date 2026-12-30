import React, { useState } from 'react';
import { DEFAULT_ASTRAL_BACKGROUNDS } from '../../constants/astralBackgroundDefaults';

/**
 * Reusable dynamic background renderer for Astral Realm sections.
 * Renders fantasy background image, readability overlay, filters, animations, and fallbacks.
 */
export const AstralSectionBackground = ({
  section = 'hero',
  config = {},
  priority = false,
  children
}) => {
  const [hasImageError, setHasImageError] = useState(false);

  const defaultConfig = DEFAULT_ASTRAL_BACKGROUNDS[section] || {};
  const activeConfig = {
    ...defaultConfig,
    ...config
  };

  const {
    enabled = true,
    desktopImageUrl = '',
    mobileImageUrl = '',
    focalX = 50,
    focalY = 50,
    scale = 1,
    overlayOpacity = 0.28,
    overlayColour = '#050816',
    brightness = 0.88,
    saturation = 1,
    blur = 0,
    animationType = 'slow-drift',
    imageFit = 'cover'
  } = activeConfig;

  const handleImageError = (e) => {
    console.warn(`[AstralSectionBackground] Failed to load image for section '${section}':`, desktopImageUrl, e);
    setHasImageError(true);
  };

  const getAnimationClass = (type) => {
    switch (type) {
      case 'slow-drift':
        return 'astral-bg--slow-drift';
      case 'slow-zoom':
        return 'astral-bg--slow-zoom';
      case 'portal-pulse':
        return 'astral-bg--portal-pulse';
      case 'star-twinkle':
        return 'astral-bg--star-twinkle';
      case 'light-sweep':
        return 'astral-bg--light-sweep';
      default:
        return '';
    }
  };

  const animationClass = getAnimationClass(animationType);
  const showImage = enabled && desktopImageUrl && !hasImageError;

  return (
    <section className={`astral-scene astral-scene--${section} relative overflow-hidden w-full min-h-fit`}>
      {/* Layer 1: Dynamic Image */}
      {showImage && (
        <picture className="astral-scene__picture absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          {mobileImageUrl && (
            <source media="(max-width: 767px)" srcSet={mobileImageUrl} />
          )}
          <img
            src={desktopImageUrl}
            alt=""
            aria-hidden="true"
            loading={priority ? 'eager' : 'lazy'}
            fetchpriority={priority ? 'high' : 'auto'}
            decoding="async"
            className={`astral-scene__image w-full h-full transition-transform duration-700 ease-out ${animationClass}`}
            style={{
              objectFit: imageFit,
              objectPosition: `${focalX}% ${focalY}%`,
              transform: `scale(${scale})`,
              filter: `brightness(${brightness}) saturate(${saturation}) blur(${blur}px)`
            }}
            onError={handleImageError}
          />
        </picture>
      )}

      {/* Layer 2: Readability Overlay */}
      <div
        className="astral-scene__overlay absolute inset-0 z-10 pointer-events-none transition-opacity duration-300"
        style={{
          backgroundColor: overlayColour,
          opacity: overlayOpacity
        }}
        aria-hidden="true"
      />

      {/* Layer 3: Section Content */}
      <div className="astral-scene__content relative z-20 w-full h-full">
        {children}
      </div>
    </section>
  );
};
