import React, { useState } from 'react';
import { AstralBackgroundPreview } from './AstralBackgroundPreview';
import { HiCloudUpload, HiPhotograph, HiTrash, HiRefresh, HiSave, HiSparkles } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AstralBackgroundCard = ({
  sectionKey,
  sectionName,
  sectionDescription,
  config = {},
  onChange,
  onSaveSection,
  onResetSection,
  onOpenLibrary
}) => {
  const [activeTab, setActiveTab] = useState('position'); // 'position' | 'effects' | 'animation'

  const {
    enabled = true,
    desktopImageUrl = '',
    mobileImageUrl = '',
    focalX = 50,
    focalY = 50,
    scale = 1,
    overlayOpacity = 0.3,
    overlayColour = '#050816',
    brightness = 0.8,
    saturation = 1,
    blur = 0,
    parallaxStrength = 4,
    animationType = 'slow-drift',
    animationSpeed = 'slow',
    imageFit = 'cover'
  } = config;

  const handleControlChange = (field, val) => {
    onChange(sectionKey, {
      ...config,
      [field]: val
    });
  };

  const handleFileUpload = (e, fieldUrl, fieldPublicId) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error(`Selected image size ${(file.size / (1024 * 1024)).toFixed(1)} MB exceeds 10 MB limit.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result;
      onChange(sectionKey, {
        ...config,
        [fieldUrl]: url,
        [fieldPublicId]: `local_${Date.now()}`
      });
      toast.success(`${fieldUrl.includes('mobile') ? 'Mobile' : 'Desktop'} preview updated.`);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    onChange(sectionKey, {
      ...config,
      desktopImageUrl: '',
      desktopImagePublicId: '',
      mobileImageUrl: '',
      mobileImagePublicId: ''
    });
    toast.success(`Removed image from ${sectionName}. Gradient fallback will be used.`);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl hover:border-slate-700 transition-colors flex flex-col justify-between">
      {/* Header & Toggle */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-mono text-xs uppercase font-bold tracking-widest">{sectionKey}</span>
              <h3 className="text-lg font-bold text-slate-100">{sectionName}</h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">{sectionDescription}</p>
          </div>

          {/* Enable / Disable Switch */}
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => handleControlChange('enabled', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
          </label>
        </div>

        {/* Live Section Preview */}
        <AstralBackgroundPreview
          sectionKey={sectionKey}
          sectionName={sectionName}
          config={config}
        />

        {/* Upload & Library Action Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <label className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 border border-slate-700">
            <HiCloudUpload className="w-4 h-4 text-amber-400" />
            <span>Upload Desktop</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e, 'desktopImageUrl', 'desktopImagePublicId')}
            />
          </label>

          <label className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 border border-slate-700">
            <HiCloudUpload className="w-4 h-4 text-cyan-400" />
            <span>Upload Mobile</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e, 'mobileImageUrl', 'mobileImagePublicId')}
            />
          </label>

          <button
            type="button"
            onClick={() => onOpenLibrary(sectionKey)}
            className="py-2 px-3 rounded-xl bg-purple-900/60 hover:bg-purple-900/90 text-amber-300 text-xs font-semibold transition-colors flex items-center gap-1.5 border border-purple-700/60"
          >
            <HiPhotograph className="w-4 h-4 text-amber-400" />
            <span>Choose from Library</span>
          </button>

          {desktopImageUrl && (
            <button
              type="button"
              onClick={handleRemoveImage}
              className="py-2 px-3 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-red-300 text-xs font-semibold transition-colors flex items-center gap-1 border border-red-800/60 ml-auto"
            >
              <HiTrash className="w-4 h-4" />
              <span>Remove</span>
            </button>
          )}
        </div>

        {/* Tab Controls Bar */}
        <div className="flex border-b border-slate-800 text-xs font-semibold text-slate-400">
          <button
            type="button"
            onClick={() => setActiveTab('position')}
            className={`py-2 px-4 border-b-2 transition-colors ${activeTab === 'position' ? 'border-amber-400 text-amber-400 font-bold' : 'border-transparent hover:text-slate-200'}`}
          >
            Position & Scale
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('effects')}
            className={`py-2 px-4 border-b-2 transition-colors ${activeTab === 'effects' ? 'border-amber-400 text-amber-400 font-bold' : 'border-transparent hover:text-slate-200'}`}
          >
            Overlay & Effects
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('animation')}
            className={`py-2 px-4 border-b-2 transition-colors ${activeTab === 'animation' ? 'border-amber-400 text-amber-400 font-bold' : 'border-transparent hover:text-slate-200'}`}
          >
            Animation & Parallax
          </button>
        </div>

        {/* Tab 1: Position & Scale */}
        {activeTab === 'position' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Focal Position X</span>
                <span className="font-mono text-amber-400">{focalX}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={focalX}
                onChange={(e) => handleControlChange('focalX', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Focal Position Y</span>
                <span className="font-mono text-amber-400">{focalY}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={focalY}
                onChange={(e) => handleControlChange('focalY', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Scale Zoom</span>
                <span className="font-mono text-amber-400">{scale}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="1.5"
                step="0.05"
                value={scale}
                onChange={(e) => handleControlChange('scale', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-medium block">Image Fit Mode</label>
              <select
                value={imageFit}
                onChange={(e) => handleControlChange('imageFit', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-200 focus:border-amber-500"
              >
                <option value="cover">Cover (Fills container)</option>
                <option value="contain">Contain (Preserves complete image)</option>
              </select>
            </div>
          </div>
        )}

        {/* Tab 2: Overlay & Effects */}
        {activeTab === 'effects' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Overlay Opacity</span>
                <span className="font-mono text-amber-400">{(overlayOpacity * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.85"
                step="0.02"
                value={overlayOpacity}
                onChange={(e) => handleControlChange('overlayOpacity', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-medium block">Overlay Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={overlayColour}
                  onChange={(e) => handleControlChange('overlayColour', e.target.value)}
                  className="w-8 h-8 rounded-lg bg-transparent cursor-pointer border border-slate-700"
                />
                <input
                  type="text"
                  value={overlayColour}
                  onChange={(e) => handleControlChange('overlayColour', e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-1.5 font-mono text-slate-200 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Brightness</span>
                <span className="font-mono text-amber-400">{brightness}</span>
              </div>
              <input
                type="range"
                min="0.4"
                max="1.2"
                step="0.05"
                value={brightness}
                onChange={(e) => handleControlChange('brightness', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Saturation</span>
                <span className="font-mono text-amber-400">{saturation}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.4"
                step="0.05"
                value={saturation}
                onChange={(e) => handleControlChange('saturation', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1 col-span-full">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Blur</span>
                <span className="font-mono text-amber-400">{blur}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                step="0.5"
                value={blur}
                onChange={(e) => handleControlChange('blur', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>
        )}

        {/* Tab 3: Animation & Parallax */}
        {activeTab === 'animation' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="text-slate-300 font-medium block">Animation Type</label>
              <select
                value={animationType}
                onChange={(e) => handleControlChange('animationType', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-200 focus:border-amber-500"
              >
                <option value="none">None (Static image)</option>
                <option value="slow-drift">Slow Atmospheric Drift</option>
                <option value="slow-zoom">Slow Zoom Effect</option>
                <option value="portal-pulse">Portal Energy Pulse</option>
                <option value="star-twinkle">Star & Light Twinkle</option>
                <option value="light-sweep">Light Sweep & Movement</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-medium block">Animation Speed</label>
              <select
                value={animationSpeed}
                onChange={(e) => handleControlChange('animationSpeed', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-200 focus:border-amber-500"
              >
                <option value="slow">Slow (Subtle & ambient)</option>
                <option value="normal">Normal</option>
                <option value="cinematic">Cinematic Flow</option>
              </select>
            </div>

            <div className="space-y-1 col-span-full">
              <div className="flex justify-between text-slate-300 font-medium">
                <span>Parallax Strength</span>
                <span className="font-mono text-amber-400">{parallaxStrength}</span>
              </div>
              <input
                type="range"
                min="0"
                max="12"
                step="1"
                value={parallaxStrength}
                onChange={(e) => handleControlChange('parallaxStrength', Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-4 mt-4">
        <button
          type="button"
          onClick={() => onResetSection(sectionKey)}
          className="py-1.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors flex items-center gap-1"
        >
          <HiRefresh className="w-3.5 h-3.5" />
          <span>Reset Section</span>
        </button>

        <button
          type="button"
          onClick={() => onSaveSection(sectionKey)}
          className="py-1.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-amber-500/20"
        >
          <HiSave className="w-4 h-4" />
          <span>Save Section</span>
        </button>
      </div>
    </div>
  );
};
