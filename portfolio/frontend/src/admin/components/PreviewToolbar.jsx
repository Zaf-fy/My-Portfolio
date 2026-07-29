import React from 'react';
import { useLivePreview } from '../../context/PreviewContext';
import {
  HiDeviceMobile,
  HiDeviceTablet,
  HiDesktopComputer,
  HiSun,
  HiMoon,
  HiExternalLink,
  HiX,
  HiRefresh
} from 'react-icons/hi';

export const PreviewToolbar = ({ onRefresh, onClose, previewUrl }) => {
  const {
    previewDevice,
    setPreviewDevice,
    previewTheme,
    setPreviewTheme,
    previewMotion,
    setPreviewMotion
  } = useLivePreview();

  return (
    <div className="h-14 px-4 border-b border-light-border dark:border-dark-border bg-light-card/90 dark:bg-dark-card/90 backdrop-blur-md flex items-center justify-between gap-3 text-xs">
      
      {/* Device Selectors */}
      <div className="flex items-center gap-1 bg-light-bg dark:bg-dark-bg p-1 rounded-xl border border-light-border/60 dark:border-dark-border/60">
        <button
          onClick={() => setPreviewDevice('mobile')}
          className={`p-1.5 rounded-lg transition-colors ${previewDevice === 'mobile' ? 'bg-accent-primary text-white font-bold' : 'text-light-muted dark:text-dark-muted'}`}
          title="Mobile View (375px)"
        >
          <HiDeviceMobile className="w-4 h-4" />
        </button>
        <button
          onClick={() => setPreviewDevice('tablet')}
          className={`p-1.5 rounded-lg transition-colors ${previewDevice === 'tablet' ? 'bg-accent-primary text-white font-bold' : 'text-light-muted dark:text-dark-muted'}`}
          title="Tablet View (768px)"
        >
          <HiDeviceTablet className="w-4 h-4" />
        </button>
        <button
          onClick={() => setPreviewDevice('desktop')}
          className={`p-1.5 rounded-lg transition-colors ${previewDevice === 'desktop' ? 'bg-accent-primary text-white font-bold' : 'text-light-muted dark:text-dark-muted'}`}
          title="Desktop Full View"
        >
          <HiDesktopComputer className="w-4 h-4" />
        </button>
      </div>

      {/* Theme & Motion Override Toggles */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPreviewTheme(previewTheme === 'light' ? 'dark' : 'light')}
          className="p-2 rounded-xl border border-light-border dark:border-dark-border text-light-text dark:text-dark-text flex items-center gap-1.5 font-semibold"
        >
          {previewTheme === 'light' ? <HiSun className="w-4 h-4 text-amber-500" /> : <HiMoon className="w-4 h-4 text-indigo-400" />}
          <span className="capitalize">{previewTheme} Theme</span>
        </button>

        <button
          onClick={() => setPreviewMotion(previewMotion === 'normal' ? 'reduced' : 'normal')}
          className={`p-2 rounded-xl border font-semibold ${previewMotion === 'reduced' ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' : 'border-light-border dark:border-dark-border text-light-text dark:text-dark-text'}`}
        >
          {previewMotion === 'reduced' ? 'Reduced Motion' : 'Normal Motion'}
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {onRefresh && (
          <button onClick={onRefresh} className="p-2 rounded-xl border border-light-border dark:border-dark-border hover:border-accent-primary">
            <HiRefresh className="w-4 h-4" />
          </button>
        )}

        {previewUrl && (
          <a
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl border border-light-border dark:border-dark-border text-accent-primary font-bold hover:bg-accent-primary/10 flex items-center gap-1"
          >
            <HiExternalLink className="w-4 h-4" />
          </a>
        )}

        {onClose && (
          <button onClick={onClose} className="p-2 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10">
            <HiX className="w-4 h-4" />
          </button>
        )}
      </div>

    </div>
  );
};
