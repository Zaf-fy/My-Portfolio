import React from 'react';
import { HiInboxIn } from 'react-icons/hi';

export const EmptyState = ({ title = 'No records found', description = 'There are no items matching your criteria at this time.' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-light-border dark:border-dark-border bg-light-surface/50 dark:bg-dark-surface/50 my-6">
      <div className="p-4 mb-3 rounded-full bg-slate-100 dark:bg-slate-800 text-light-muted dark:text-dark-muted">
        <HiInboxIn className="w-8 h-8" />
      </div>
      <h3 className="text-base font-semibold text-light-text dark:text-dark-text">{title}</h3>
      <p className="text-sm text-light-muted dark:text-dark-muted max-w-sm mt-1">{description}</p>
    </div>
  );
};
