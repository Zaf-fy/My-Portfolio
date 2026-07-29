import React from 'react';
import { HiRefresh, HiExclamationCircle } from 'react-icons/hi';

export const ErrorPage = ({ error, resetErrorBoundary }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 space-y-6">
      <div className="w-20 h-20 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
        <HiExclamationCircle className="w-10 h-10" />
      </div>
      <h1 className="font-display font-extrabold text-3xl text-light-text dark:text-dark-text">
        Something Went Wrong
      </h1>
      <p className="text-sm text-light-muted dark:text-dark-muted max-w-md">
        {error?.message || 'An unexpected application rendering error occurred.'}
      </p>
      <button
        onClick={resetErrorBoundary || (() => window.location.reload())}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-primary text-white font-semibold text-sm hover:bg-accent-primary/90 transition-all shadow-md active:scale-95"
      >
        <HiRefresh className="w-5 h-5" />
        Reload Application
      </button>
    </div>
  );
};
