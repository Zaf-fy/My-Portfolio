import React from 'react';
import { TerminalProfileVisual } from './TerminalProfileVisual';
import { TerminalDetailsList } from './TerminalDetailsList';

export const TerminalPersonalDetailsCard = ({ profile, skills = [], projectsCount = 0 }) => {
  return (
    <div className="terminal-details-card w-full h-[480px] min-h-0 flex flex-col justify-start rounded-3xl overflow-hidden bg-slate-950/95 border border-cyan-500/30 shadow-2xl shadow-purple-500/10">
      {/* Terminal Header */}
      <div className="px-4 py-2.5 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="terminal-header-dots">
            <span className="terminal-dot-red" />
            <span className="terminal-dot-yellow" />
            <span className="terminal-dot-green" />
          </div>
          <span className="text-[11px] font-mono text-cyan-400 font-bold">portfolio/profile.json</span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-emerald-400 font-bold text-[10px]">STATUS: ONLINE</span>
        </div>
      </div>

      {/* Internal Content Grid (Square Dot Visual Left Column + Scrollbar-Free Right Column) */}
      <div className="p-4 flex-1 grid grid-cols-1 md:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] gap-6 items-center overflow-hidden">
        {/* Left Sub-Panel: 1:1 Square Dot Image Frame */}
        <div className="w-full shrink-0 flex items-center justify-center">
          <TerminalProfileVisual profile={profile} />
        </div>

        {/* Right Sub-Panel: Scrollbar-Free Basic Information Matrix */}
        <div className="w-full min-w-0 h-full overflow-hidden flex flex-col justify-between pl-1">
          <TerminalDetailsList profile={profile} skills={skills} projectsCount={projectsCount} />
        </div>
      </div>
    </div>
  );
};
