import React from 'react';
import { GiOrbital } from 'react-icons/gi';
import { HiSparkles } from 'react-icons/hi';

export const AstralConstellation = ({ profile }) => {
  const stats = [
    { label: 'Total Contributions', value: '500+' },
    { label: 'Longest Streak', value: '42 Days' },
    { label: 'This Month', value: '18 Commits' },
    { label: 'Years Active', value: '3+ Years' }
  ];

  return (
    <section id="constellation" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <GiOrbital className="w-4 h-4 text-amber-400" />
            <span>Contribution Activity</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight">
            Developer <span className="astral-heading-gradient">Constellation</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
        </div>

        {/* Constellation Star Map Display */}
        <div className="astral-glass-panel p-8 rounded-3xl border border-amber-500/40 relative overflow-hidden text-center space-y-8">
          <div className="relative h-64 sm:h-72 w-full rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-center p-4">
            {/* SVG Constellation Web */}
            <svg className="absolute inset-0 w-full h-full stroke-purple-500/30" strokeWidth="1">
              <line x1="15%" y1="30%" x2="35%" y2="60%" />
              <line x1="35%" y1="60%" x2="55%" y2="25%" />
              <line x1="55%" y1="25%" x2="75%" y2="70%" />
              <line x1="75%" y1="70%" x2="88%" y2="35%" />
              <line x1="35%" y1="60%" x2="75%" y2="70%" />
            </svg>

            {/* Glowing Star Nodes */}
            <div className="absolute top-[30%] left-[15%] w-4 h-4 rounded-full bg-amber-400 shadow-lg shadow-amber-400 animate-pulse" />
            <div className="absolute top-[60%] left-[35%] w-5 h-5 rounded-full bg-purple-400 shadow-lg shadow-purple-400 animate-pulse" />
            <div className="absolute top-[25%] left-[55%] w-4 h-4 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400 animate-pulse" />
            <div className="absolute top-[70%] left-[75%] w-6 h-6 rounded-full bg-amber-300 shadow-lg shadow-amber-300 animate-pulse" />
            <div className="absolute top-[35%] left-[88%] w-4 h-4 rounded-full bg-purple-300 shadow-lg shadow-purple-300 animate-pulse" />

            <div className="relative z-10 p-4 rounded-2xl bg-slate-900/90 border border-amber-500/30 max-w-sm">
              <HiSparkles className="w-6 h-6 text-amber-400 mx-auto mb-1 animate-spin-slow" />
              <p className="text-sm font-bold text-slate-100">Active Code Contributions</p>
              <p className="text-xs text-slate-400">Continuous commits across repositories and projects</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((st, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col items-center">
                <span className="font-display font-bold text-2xl text-amber-400">{st.value}</span>
                <span className="text-xs text-slate-400 uppercase font-mono mt-1">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
