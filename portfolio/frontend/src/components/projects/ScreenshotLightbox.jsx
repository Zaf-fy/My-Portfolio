import React, { useEffect } from 'react';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

export const ScreenshotLightbox = ({ screenshots, currentIndex, onClose, onNavigate }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + screenshots.length) % screenshots.length);
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % screenshots.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, screenshots.length, onClose, onNavigate]);

  if (!screenshots || screenshots.length === 0 || currentIndex === null) return null;

  const currentScreenshot = screenshots[currentIndex];

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <button
        onClick={onClose}
        aria-label="Close Lightbox"
        className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <HiX className="w-6 h-6" />
      </button>

      {screenshots.length > 1 && (
        <>
          <button
            onClick={() => onNavigate((currentIndex - 1 + screenshots.length) % screenshots.length)}
            aria-label="Previous Screenshot"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <HiChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => onNavigate((currentIndex + 1) % screenshots.length)}
            aria-label="Next Screenshot"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <HiChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div className="max-w-5xl w-full flex flex-col items-center">
        <img
          src={currentScreenshot.url}
          alt={currentScreenshot.altText || 'Project Screenshot'}
          className="max-h-[80vh] w-auto object-contain rounded-xl shadow-2xl"
        />
        {currentScreenshot.altText && (
          <p className="mt-4 text-sm text-slate-300 text-center font-medium">
            {currentScreenshot.altText} ({currentIndex + 1} of {screenshots.length})
          </p>
        )}
      </div>
    </div>
  );
};
