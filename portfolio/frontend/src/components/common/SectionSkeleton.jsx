import React from 'react';

export const SectionSkeleton = () => {
  return (
    <div className="w-full py-12 animate-pulse space-y-6">
      <div className="h-8 w-48 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
      <div className="h-4 w-96 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-64 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        ))}
      </div>
    </div>
  );
};
