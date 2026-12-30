import React, { useState } from 'react';
import { HiDesktopComputer, HiDeviceTablet, HiDeviceMobile } from 'react-icons/hi';

export const AstralBackgroundPreview = ({ sectionKey, config = {}, sectionName = '' }) => {
  const [device, setDevice] = useState('desktop');

  const {
    enabled = true,
    desktopImageUrl = '',
    mobileImageUrl = '',
    focalX = 50,
    focalY = 50,
    mobileFocalX = 50,
    mobileFocalY = 50,
    scale = 1,
    mobileScale = 1,
    overlayOpacity = 0.3,
    overlayColour = '#050816',
    brightness = 0.8,
    saturation = 1,
    blur = 0,
    animationType = 'none',
    imageFit = 'cover'
  } = config;

  const currentImgUrl = (device === 'mobile' && mobileImageUrl) ? mobileImageUrl : desktopImageUrl;
  const currentFocalX = (device === 'mobile') ? mobileFocalX : focalX;
  const currentFocalY = (device === 'mobile') ? mobileFocalY : focalY;
  const currentScale = (device === 'mobile') ? mobileScale : scale;

  const getDeviceClass = () => {
    switch (device) {
      case 'mobile':
        return 'w-[260px] h-[340px]';
      case 'tablet':
        return 'w-[360px] h-[260px]';
      default:
        return 'w-full h-[240px]';
    }
  };

  return (
    <div className="space-y-3">
      {/* Device Mode Switch */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Live Preview</span>
        <div className="flex items-center bg-slate-900/90 p-1 rounded-lg border border-slate-800 gap-1">
          <button
            type="button"
            onClick={() => setDevice('desktop')}
            className={`p-1.5 rounded-md text-xs transition-colors flex items-center gap-1 ${device === 'desktop' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
            title="Desktop View"
          >
            <HiDesktopComputer className="w-4 h-4" />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setDevice('tablet')}
            className={`p-1.5 rounded-md text-xs transition-colors flex items-center gap-1 ${device === 'tablet' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
            title="Tablet View"
          >
            <HiDeviceTablet className="w-4 h-4" />
            <span className="hidden sm:inline">Tablet</span>
          </button>
          <button
            type="button"
            onClick={() => setDevice('mobile')}
            className={`p-1.5 rounded-md text-xs transition-colors flex items-center gap-1 ${device === 'mobile' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
            title="Mobile View"
          >
            <HiDeviceMobile className="w-4 h-4" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>
      </div>

      {/* Preview Box Container */}
      <div className="flex justify-center items-center bg-slate-950 p-3 rounded-2xl border border-slate-800 overflow-hidden">
        <div className={`relative overflow-hidden rounded-xl transition-all duration-300 shadow-2xl border border-slate-700/60 ${getDeviceClass()}`}>
          {enabled && currentImgUrl ? (
            <img
              src={currentImgUrl}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-300"
              style={{
                objectFit: imageFit,
                objectPosition: `${currentFocalX}% ${currentFocalY}%`,
                transform: `scale(${currentScale})`,
                filter: `brightness(${brightness}) saturate(${saturation}) blur(${blur}px)`
              }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-[#060810] via-[#0c0d1d] to-[#080b15] flex flex-col items-center justify-center p-4 text-center">
              <span className="text-xs text-amber-400/80 font-mono font-semibold">
                {enabled ? 'Gradient Fallback Background' : 'Background Disabled'}
              </span>
            </div>
          )}

          {/* Readability Overlay */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              backgroundColor: overlayColour,
              opacity: overlayOpacity
            }}
          />

          {/* Sample Card / Content Overlay to Test Contrast */}
          <div className="relative z-10 p-4 h-full flex flex-col justify-between pointer-events-none">
            <div className="inline-block self-start px-2.5 py-1 rounded-full bg-purple-900/70 border border-amber-500/40 text-[10px] text-amber-300 font-bold backdrop-blur-md">
              {sectionName || sectionKey.toUpperCase()}
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-700/70 backdrop-blur-md text-slate-100 space-y-1">
              <p className="text-xs font-bold text-amber-300">Sample Card Content</p>
              <p className="text-[10px] text-slate-300 line-clamp-2">
                Verifying background image readability, contrast, focal crop, and overlay color.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
