import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiExclamation, HiX } from 'react-icons/hi';

export const ConfirmDialog = ({
  isOpen,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmText = 'Confirm Delete',
  cancelText = 'Cancel',
  isDanger = true,
  loading = false,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative max-w-md w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4"
        >
          <button
            onClick={onCancel}
            aria-label="Close dialog"
            className="absolute top-4 right-4 p-2 rounded-full text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text"
          >
            <HiX className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl ${isDanger ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>
              <HiExclamation className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {title}
            </h3>
          </div>

          <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
            {message}
          </p>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-light-border/60 dark:border-dark-border/60">
            <button
              onClick={onCancel}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border text-light-text dark:text-dark-text text-sm font-semibold hover:bg-light-bg dark:hover:bg-dark-bg transition-colors"
            >
              {cancelText}
            </button>

            <button
              onClick={onConfirm}
              disabled={loading}
              className={`px-5 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md active:scale-95 transition-all ${
                isDanger ? 'bg-red-600 hover:bg-red-700' : 'bg-accent-primary hover:bg-accent-primary/90'
              }`}
            >
              {loading ? 'Processing...' : confirmText}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
