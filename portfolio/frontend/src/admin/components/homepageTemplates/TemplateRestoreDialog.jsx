import React from 'react';
import { HiX, HiRefresh } from 'react-icons/hi';

export const TemplateRestoreDialog = ({ isOpen, onClose, onConfirm, previousTemplateName, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl text-slate-100 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-display font-bold text-lg text-white">Restore Previous Template?</h3>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-white">
            <HiX className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Are you sure you want to restore the <span className="font-bold text-purple-400">{previousTemplateName}</span> as your active public homepage?
        </p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-purple-600/20 hover:bg-purple-500 transition-all disabled:opacity-50"
          >
            <HiRefresh className="w-4 h-4" />
            <span>{loading ? 'Restoring...' : 'Restore Template'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
