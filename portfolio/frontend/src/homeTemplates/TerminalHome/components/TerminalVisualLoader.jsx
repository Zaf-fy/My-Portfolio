import React from 'react';
import { HiTerminal } from 'react-icons/hi';

export const TerminalVisualLoader = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-3 p-6 text-center text-cyan-400 font-mono">
      <div className="p-3 rounded-full bg-cyan-500/10 border border-cyan-500/30 animate-pulse">
        <HiTerminal className="w-8 h-8 text-cyan-400" />
      </div>
      <span className="text-xs tracking-widest uppercase">INITIALIZING_PARTICLE_CORE...</span>
    </div>
  );
};
