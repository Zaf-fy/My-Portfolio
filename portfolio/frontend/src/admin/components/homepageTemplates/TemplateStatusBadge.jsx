import React from 'react';
import { HiCheckCircle, HiClock, HiSparkles } from 'react-icons/hi';

export const TemplateStatusBadge = ({ status }) => {
  if (status === 'active') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
        <HiCheckCircle className="w-3.5 h-3.5" />
        <span>ACTIVE (PUBLISHED)</span>
      </span>
    );
  }

  if (status === 'draft') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">
        <HiClock className="w-3.5 h-3.5" />
        <span>SAVED AS DRAFT</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
      <HiSparkles className="w-3.5 h-3.5" />
      <span>AVAILABLE</span>
    </span>
  );
};
