import React from 'react';
import { Link } from 'react-router-dom';
import { HiHome, HiExclamation } from 'react-icons/hi';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 space-y-6">
      <div className="w-20 h-20 rounded-full bg-accent-primary/10 text-accent-primary flex items-center justify-center">
        <HiExclamation className="w-10 h-10" />
      </div>
      <h1 className="font-display font-extrabold text-5xl sm:text-6xl text-light-text dark:text-dark-text">
        404
      </h1>
      <h2 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
        Page Not Found
      </h2>
      <p className="text-sm text-light-muted dark:text-dark-muted max-w-md">
        The requested portfolio URL could not be located or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-primary text-white font-semibold text-sm hover:bg-accent-primary/90 transition-all shadow-md active:scale-95"
      >
        <HiHome className="w-5 h-5" />
        Return to Home Page
      </Link>
    </div>
  );
};
