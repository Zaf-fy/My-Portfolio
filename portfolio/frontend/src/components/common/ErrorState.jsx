import React from 'react';
import { HiExclamationCircle, HiRefresh } from 'react-icons/hi';

export const RetryButton = ({ onRetry, text = 'Retry Connection' }) => (
  <button
    onClick={onRetry}
    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-medium text-sm hover:bg-accent-primary/90 transition-all shadow-md active:scale-95"
  >
    <HiRefresh className="w-4 h-4 animate-spin-hover" />
    {text}
  </button>
);

export const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 my-8 text-center rounded-2xl border border-red-500/20 bg-red-500/5 dark:bg-red-950/20">
      <div className="p-3 mb-3 rounded-full bg-red-500/10 text-red-500">
        <HiExclamationCircle className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-1">
        Unable to load data
      </h3>
      <p className="text-sm text-light-muted dark:text-dark-muted max-w-md mb-4">
        {message || 'Failed to connect to the portfolio server or cloud database.'}
      </p>
      {onRetry && <RetryButton onRetry={onRetry} />}
    </div>
  );
};
