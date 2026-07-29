import React, { useState, useEffect } from 'react';

const isTinyPixel = (url) => {
  if (!url) return true;
  if (typeof url === 'string' && (url.includes('iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB') || url.trim() === '')) {
    return true;
  }
  return false;
};

export const ImageFallback = ({ src, alt, className, fallbackSrc = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80', ...props }) => {
  const initialSrc = isTinyPixel(src) ? fallbackSrc : src;
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [error, setError] = useState(false);

  useEffect(() => {
    const validSrc = isTinyPixel(src) ? fallbackSrc : src;
    setImgSrc(validSrc);
    setError(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!error) {
      setError(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt || 'Portfolio Asset'}
      className={className}
      onError={handleError}
      loading="lazy"
      {...props}
    />
  );
};
