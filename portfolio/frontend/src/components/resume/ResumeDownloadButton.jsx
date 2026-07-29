import React, { useState } from 'react';
import { HiDownload, HiCheckCircle } from 'react-icons/hi';
import { MagneticButton } from '../animations/MagneticButton';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const ResumeDownloadButton = ({ className = '', buttonText = 'Download Résumé' }) => {
  const [downloading, setDownloading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    // Call secure backend tracking download endpoint
    window.location.href = `${API_BASE_URL}/resume/download?path=${encodeURIComponent(window.location.pathname)}`;
    
    setTimeout(() => {
      setDownloading(false);
      setCompleted(true);
      setTimeout(() => setCompleted(false), 3000);
    }, 1200);
  };

  return (
    <MagneticButton>
      <button
        onClick={handleDownload}
        disabled={downloading}
        className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text font-semibold text-base hover:border-accent-primary/50 transition-all active:scale-95 shadow-sm disabled:opacity-50 ${className}`}
      >
        {completed ? (
          <>
            <HiCheckCircle className="w-5 h-5 text-emerald-500" />
            <span>Downloading...</span>
          </>
        ) : (
          <>
            <HiDownload className="w-5 h-5 text-accent-primary" />
            <span>{downloading ? 'Preparing...' : buttonText}</span>
          </>
        )}
      </button>
    </MagneticButton>
  );
};
