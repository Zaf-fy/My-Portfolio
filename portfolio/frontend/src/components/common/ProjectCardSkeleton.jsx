import React from 'react';

export const ProjectCardSkeleton = () => {
  return (
    <div className="rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card p-4 animate-pulse space-y-4">
      <div className="h-48 w-full bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
      <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded"></div>
      <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded"></div>
      <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-800 rounded"></div>
      <div className="flex gap-2 pt-2">
        <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
        <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
      </div>
    </div>
  );
};
