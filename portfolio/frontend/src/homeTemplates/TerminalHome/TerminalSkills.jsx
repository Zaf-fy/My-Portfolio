import React from 'react';
import { HiCode } from 'react-icons/hi';

export const TerminalSkills = ({ skills = [] }) => {
  const activeSkills = Array.isArray(skills) ? skills.filter((s) => s.isActive !== false) : [];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      <div className="flex items-center gap-3 mb-6">
        <HiCode className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg font-bold text-white tracking-wider uppercase">
          SKILLS_MATRIX :: <span className="text-cyan-400">ACTIVE_TECH_STACK</span>
        </h3>
      </div>

      <div className="terminal-window-border rounded-2xl p-6 bg-slate-900/60 backdrop-blur-md">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {activeSkills.map((sk, idx) => (
            <div key={sk._id || idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/50 transition-colors flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">{sk.name}</span>
              <span className="text-[10px] text-cyan-400 font-mono">{sk.proficiency ? `${sk.proficiency}%` : 'EXP'}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
