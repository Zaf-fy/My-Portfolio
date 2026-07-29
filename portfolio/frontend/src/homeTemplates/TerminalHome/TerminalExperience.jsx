import React from 'react';
import { HiBriefcase } from 'react-icons/hi';

export const TerminalExperience = ({ experiences = [] }) => {
  const activeExps = Array.isArray(experiences) ? experiences.filter((e) => e.isActive !== false) : [];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      <div className="flex items-center gap-3 mb-6">
        <HiBriefcase className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg font-bold text-white tracking-wider uppercase">
          LOG_TIMELINE :: <span className="text-cyan-400">EXPERIENCE_HISTORY</span>
        </h3>
      </div>

      <div className="space-y-4">
        {activeExps.map((exp, idx) => (
          <div key={exp._id || idx} className="terminal-window-border rounded-2xl p-5 bg-slate-900/60 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <h4 className="font-bold text-sm text-white">{exp.role}</h4>
                <span className="text-xs text-cyan-400">@ {exp.company}</span>
              </div>
              <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">{exp.description}</p>
            </div>

            <div className="text-xs text-slate-400 shrink-0 font-mono bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              {exp.period || `${exp.startDate || ''} - ${exp.endDate || 'Present'}`}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
