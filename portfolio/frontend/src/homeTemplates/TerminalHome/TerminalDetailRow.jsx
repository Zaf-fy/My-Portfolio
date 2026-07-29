import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiClipboard, HiCheck, HiExternalLink } from 'react-icons/hi';

export const TerminalDetailRow = ({ label, value, icon: Icon, index = 0, copyable = false, href }) => {
  const [copied, setCopied] = useState(false);

  if (!value) return null;

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(String(value));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.25,
        delay: index * 0.04,
        ease: 'easeOut'
      }
    }
  };

  return (
    <motion.div
      variants={rowVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-[14px_minmax(68px,auto)_minmax(16px,1fr)_minmax(100px,auto)] items-center gap-1.5 py-[3px] font-mono text-[10px] text-slate-200 group leading-tight"
    >
      {/* 1. Small Icon */}
      <div className="flex items-center justify-center">
        {Icon ? <Icon className="w-3.5 h-3.5 text-purple-400 shrink-0" /> : <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
      </div>

      {/* 2. Uppercase Field Label */}
      <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider whitespace-nowrap">
        {label}
      </span>

      {/* 3. Flexible Dotted Leader Line */}
      <div className="border-b border-dotted border-slate-700/60 opacity-60 w-full self-center" />

      {/* 4. Right-Aligned Value */}
      <div className="flex items-center justify-end gap-1 text-right min-w-0">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-cyan-300 underline underline-offset-2 flex items-center gap-1 font-medium transition-colors truncate"
          >
            <span className="truncate">{value}</span>
            <HiExternalLink className="w-3 h-3 text-cyan-400 shrink-0" />
          </a>
        ) : (
          <span className="text-white font-medium text-[10px] break-words text-right">{value}</span>
        )}

        {copyable && (
          <button
            onClick={handleCopy}
            className="p-0.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors opacity-0 group-hover:opacity-100 shrink-0"
            title="Copy value"
          >
            {copied ? <HiCheck className="w-3 h-3 text-emerald-400" /> : <HiClipboard className="w-3 h-3" />}
          </button>
        )}
      </div>
    </motion.div>
  );
};
