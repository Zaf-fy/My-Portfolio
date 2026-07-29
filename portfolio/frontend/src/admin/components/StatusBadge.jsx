import React from 'react';

export const StatusBadge = ({ status }) => {
  if (!status) return null;

  const statusMap = {
    published: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    draft: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    archived: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30',
    new: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
    read: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
    replied: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    spam: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30',
    completed: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    in_progress: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    super_admin: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
    admin: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
    editor: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30'
  };

  const style = statusMap[status] || 'bg-slate-500/10 text-slate-500 border-slate-500/20';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase tracking-wider ${style}`}>
      {status.replace('_', ' ')}
    </span>
  );
};
