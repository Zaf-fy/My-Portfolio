import React from 'react';
import { motion } from 'framer-motion';

export const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-light-bg dark:bg-dark-bg text-accent-primary">
      <motion.div
        className="w-16 h-16 border-4 border-accent-primary/20 border-t-accent-primary rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-sm font-medium tracking-wider uppercase text-light-muted dark:text-dark-muted"
      >
        Loading Portfolio...
      </motion.p>
    </div>
  );
};
