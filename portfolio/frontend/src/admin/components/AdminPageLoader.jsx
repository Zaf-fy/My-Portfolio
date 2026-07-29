import React from 'react';

export const AdminPageLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center p-16 space-y-4">
      <div className="w-12 h-12 border-4 border-accent-primary/20 border-t-accent-primary rounded-full animate-spin" />
      <p className="text-xs font-semibold uppercase tracking-wider text-light-muted dark:text-dark-muted">
        Loading CMS Module...
      </p>
    </div>
  );
};
