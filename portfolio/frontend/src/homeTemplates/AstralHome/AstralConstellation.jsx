import React from 'react';
import { AstralSectionBackground } from './AstralSectionBackground';
import { AstralRegionTitle } from './AstralRegionTitle';
import { GiOrbital } from 'react-icons/gi';
import { HiSparkles } from 'react-icons/hi';

export const AstralConstellation = ({ backgroundConfig, arrivalState = 'settled' }) => {
  const stats = [
    { label: 'Total Contributions', value: '512+' },
    { label: 'Longest Streak', value: '42 Days' },
    { label: 'This Month', value: '18 Commits' },
    { label: 'Years Active', value: '3+ Years' }
  ];

  return (
    <AstralSectionBackground section="constellation" config={backgroundConfig}>
      <div id="constellation" className={`py-24 relative overflow-hidden astral-constellation-scene astral-region astral-region--${arrivalState}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Reusable Region Title Component */}
          <AstralRegionTitle
            badgeIcon={GiOrbital}
            badgeText="Contribution Activity"
            titlePrefix="Developer"
            titleHighlight="Constellation"
            arrivalState={arrivalState}
          />

          {/* Constellation Star Map Display */}
          <div className="astral-glass-panel p-6 sm:p-8 rounded-3xl border-2 border-amber-500/40 relative overflow-hidden text-center space-y-8 shadow-2xl" data-astral-arrival="panel">
            <div className="relative h-64 sm:h-80 w-full rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-center p-4 overflow-hidden">
              {/* SVG Constellation Network Lines */}
              <svg className="absolute inset-0 w-full h-full stroke-purple-400/40" strokeWidth="1.5">
                <line x1="12%" y1="35%" x2="30%" y2="65%" />
                <line x1="30%" y1="65%" x2="52%" y2="28%" />
                <line x1="52%" y1="28%" x2="72%" y2="72%" />
                <line x1="72%" y1="72%" x2="88%" y2="38%" />
                <line x1="30%" y1="65%" x2="72%" y2="72%" />
                <line x1="12%" y1="35%" x2="52%" y2="28%" />
                <line x1="52%" y1="28%" x2="88%" y2="38%" />
              </svg>

              {/* Glowing Star Nodes */}
              <div className="absolute top-[35%] left-[12%] w-5 h-5 rounded-full bg-amber-400 shadow-xl shadow-amber-400 animate-pulse ring-2 ring-white/60" />
              <div className="absolute top-[65%] left-[30%] w-6 h-6 rounded-full bg-purple-400 shadow-xl shadow-purple-400 animate-pulse ring-2 ring-white/60" />
              <div className="absolute top-[28%] left-[52%] w-5 h-5 rounded-full bg-cyan-400 shadow-xl shadow-cyan-400 animate-pulse ring-2 ring-white/60" />
              <div className="absolute top-[72%] left-[72%] w-7 h-7 rounded-full bg-amber-300 shadow-xl shadow-amber-300 animate-pulse ring-2 ring-white/60" />
              <div className="absolute top-[38%] left-[88%] w-5 h-5 rounded-full bg-indigo-300 shadow-xl shadow-indigo-300 animate-pulse ring-2 ring-white/60" />

              {/* Active Commit Popup Tooltip */}
              <div className="relative z-10 p-5 rounded-2xl bg-slate-900/95 border-2 border-amber-500/40 max-w-sm shadow-2xl backdrop-blur-md">
                <HiSparkles className="w-6 h-6 text-amber-400 mx-auto mb-1 animate-spin-slow" />
                <p className="text-sm font-bold text-slate-100">Active Code Contributions</p>
                <p className="text-xs text-amber-300 font-mono mt-1 font-semibold">Continuous Commits across Projects</p>
                <p className="text-[11px] text-slate-400 mt-1">Updated across GitHub repositories</p>
              </div>
            </div>

            {/* Stats Bar Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((st, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col items-center hover:border-amber-500/40 transition-colors"
                  data-astral-arrival="card"
                  data-astral-order={i + 1}
                >
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-amber-400">{st.value}</span>
                  <span className="text-[10px] sm:text-xs text-slate-300 uppercase font-mono mt-1 font-semibold">{st.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AstralSectionBackground>
  );
};
