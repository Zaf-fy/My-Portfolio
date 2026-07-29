import React, { useState } from 'react';
import { TerminalParticleArea } from './components/TerminalParticleArea';
import { HiTerminal, HiSparkles, HiChip } from 'react-icons/hi';

export const TerminalWindow = ({ profile }) => {
  const [activeTab, setActiveTab] = useState('visual');
  const [currentShape, setCurrentShape] = useState('PORTRAIT');

  return (
    <div className="terminal-window-border rounded-3xl overflow-hidden flex flex-col h-full max-w-[520px] mx-auto bg-slate-950/95 shadow-2xl shadow-purple-500/10 relative">
      {/* Terminal Title Bar */}
      <div className="px-4 py-2.5 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="terminal-header-dots">
            <span className="terminal-dot-red" />
            <span className="terminal-dot-yellow" />
            <span className="terminal-dot-green" />
          </div>
          <span className="text-[11px] font-mono text-cyan-400 font-bold">portfolio/visual-map.tsx</span>
        </div>

        {/* Dynamic Morph Target Indicator */}
        <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-[9px] font-mono text-purple-300">
          <HiChip className="w-3 h-3 text-pink-400 animate-pulse" />
          <span>TARGET: <strong className="text-white">{currentShape}</strong></span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-0.5 rounded-lg text-xs font-mono">
          <button
            onClick={() => setActiveTab('visual')}
            className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 text-[11px] ${
              activeTab === 'visual'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <HiSparkles className="w-3 h-3" />
            <span>VISUAL</span>
          </button>

          <button
            onClick={() => setActiveTab('cli')}
            className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 text-[11px] ${
              activeTab === 'cli'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <HiTerminal className="w-3 h-3" />
            <span>CLI</span>
          </button>
        </div>
      </div>

      {/* Terminal Viewport */}
      <div className="p-2 flex-1 flex flex-col justify-center font-mono text-xs overflow-hidden">
        {activeTab === 'visual' ? (
          <TerminalParticleArea
            profileImage={profile?.avatar?.url}
            name={profile?.name}
            onShapeChange={(shape) => setCurrentShape(shape)}
          />
        ) : (
          <div className="p-4 space-y-3 text-left overflow-y-auto max-h-[410px]">
            <div className="text-cyan-400">
              <span className="text-emerald-400">dev@mushraf:~$</span> cat profile.json
            </div>
            <div className="text-slate-300 leading-relaxed border-l-2 border-purple-500/40 pl-3 py-1 bg-slate-900/60 rounded-r-lg text-[11px]">
              {profile?.bio || 'Full-Stack Developer crafting dynamic React user interfaces, Express APIs, and scalable MongoDB cloud databases.'}
            </div>

            <div className="text-cyan-400 pt-1">
              <span className="text-emerald-400">dev@mushraf:~$</span> ./show_stack.sh
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300 text-[10px] pt-1">
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-purple-400 block font-bold">FRONTEND</span> React, Vite, Tailwind
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-purple-400 block font-bold">BACKEND</span> Node.js, Express API
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-purple-400 block font-bold">DATABASE</span> MongoDB Atlas
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-purple-400 block font-bold">GRAPHICS</span> Three.js Particle Engine
              </div>
            </div>

            <div className="text-slate-500 pt-2 text-[9px]">
              System Status: <span className="text-emerald-400 font-bold">100% HEALTHY</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
