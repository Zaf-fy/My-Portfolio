import React from 'react';
import { ImageFallback } from '../../../components/common/ImageFallback';
import { HiSparkles, HiCheckCircle } from 'react-icons/hi';

export const TerminalParticleFallback = ({ profileImage, name }) => {
  return (
    <div className="relative w-full h-[480px] sm:h-[540px] rounded-2xl overflow-hidden bg-slate-950/90 border border-cyan-500/30 flex flex-col items-center justify-center p-6 text-center">
      {/* Radial Neon Glow */}
      <div className="absolute w-80 h-80 rounded-full bg-purple-500/20 blur-[100px] pointer-events-none" />

      {/* Large Neon Portrait */}
      <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-2 border-purple-400/80 neon-ring-purple shadow-2xl shadow-purple-500/30 group mb-4">
        <ImageFallback
          src={profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'}
          alt={name || 'Profile'}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        {/* Purple/Cyan Particle Dot Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-purple-500/20" />
        <div className="absolute inset-0 bg-[radial-gradient(#d783ff_1.5px,transparent_1.5px)] [background-size:14px_14px] opacity-40" />
      </div>

      {/* Status Badges */}
      <div className="flex items-center gap-3 font-mono text-xs text-purple-300">
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
          <HiSparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
          <span>NEON_PORTRAIT :: ACTIVE</span>
        </span>
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          <HiCheckCircle className="w-3.5 h-3.5" />
          <span>STATIC_FALLBACK_OK</span>
        </span>
      </div>
    </div>
  );
};
