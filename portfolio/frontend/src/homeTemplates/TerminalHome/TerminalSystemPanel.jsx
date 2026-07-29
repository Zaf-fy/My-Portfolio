import React from 'react';
import { HiChip, HiDatabase, HiCloud, HiAcademicCap, HiCube, HiTerminal, HiCheckCircle } from 'react-icons/hi';

export const TerminalSystemPanel = ({ profile }) => {
  // SVG Circular Gauge calculation
  const healthPercentage = 98.4;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (healthPercentage / 100) * circumference;

  return (
    <div className="terminal-window-border rounded-3xl p-6 space-y-5 flex flex-col justify-between h-full bg-slate-900/80 backdrop-blur-xl font-mono text-xs relative overflow-hidden">
      {/* Top Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold">
            <HiChip className="w-4 h-4 text-purple-400" />
            <span>SYSTEM_SPECIFICATION</span>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>

        {/* Circular System Health Gauge */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 block uppercase">SYSTEM_HEALTH</span>
            <span className="text-sm font-bold text-emerald-400 block">{healthPercentage}%</span>
            <span className="text-[9px] text-slate-400 block">OPTIMAL_PERFORMANCE</span>
          </div>

          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="32"
                cy="32"
                r={radius}
                className="stroke-emerald-400 transition-all duration-1000"
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <HiCheckCircle className="absolute w-5 h-5 text-emerald-400" />
          </div>
        </div>

        {/* System Specs List */}
        <div className="space-y-3 pt-1">
          <div className="flex items-start gap-2.5 text-slate-300 p-2 rounded-xl bg-slate-950/40 border border-slate-800/40">
            <HiCube className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-500 text-[9px] block uppercase">PRIMARY_ROLE</span>
              <span className="font-semibold text-white text-[11px]">{profile?.title || 'Full-Stack Developer'}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-slate-300 p-2 rounded-xl bg-slate-950/40 border border-slate-800/40">
            <HiDatabase className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-500 text-[9px] block uppercase">DATABASE_CLUSTER</span>
              <span className="text-slate-200 text-[11px]">MongoDB Atlas (portfolio_db)</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-slate-300 p-2 rounded-xl bg-slate-950/40 border border-slate-800/40">
            <HiCloud className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-500 text-[9px] block uppercase">CLOUD_MEDIA_CDN</span>
              <span className="text-slate-200 text-[11px]">Cloudinary Production</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-slate-300 p-2 rounded-xl bg-slate-950/40 border border-slate-800/40">
            <HiAcademicCap className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-500 text-[9px] block uppercase">DEPLOYMENT_STATUS</span>
              <span className="text-emerald-400 font-semibold text-[11px]">PRODUCTION_ACTIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Runtime Environment Info */}
      <div className="p-3 rounded-2xl bg-slate-950/90 border border-slate-800 text-left space-y-1">
        <span className="text-[9px] text-slate-500 block uppercase tracking-wider">RUNTIME_ENVIRONMENT</span>
        <span className="text-[11px] text-purple-300 font-semibold block">React 18 + Express API</span>
        <span className="text-[9px] text-cyan-400/80 block">Three.js Particle Engine v9.114</span>
      </div>
    </div>
  );
};
