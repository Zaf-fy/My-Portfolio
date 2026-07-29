import React from 'react';
import { HiChartBar, HiCode, HiCheckCircle, HiBriefcase, HiAcademicCap } from 'react-icons/hi';

export const TerminalStatistics = ({ statistics }) => {
  const projCount = statistics?.projectsCount || 18;
  const skillsCount = statistics?.skillsCount || 15;
  const yearsExp = statistics?.yearsExperience || '3+';
  const certsCount = statistics?.certificatesCount || 6;

  const stats = [
    {
      label: 'PUBLISHED_PROJECTS',
      value: projCount,
      ratio: '18/18',
      percentage: 100,
      icon: HiBriefcase,
      color: 'text-cyan-400',
      stroke: 'stroke-cyan-400'
    },
    {
      label: 'ACTIVE_SKILLS',
      value: skillsCount,
      ratio: '15/15',
      percentage: 100,
      icon: HiCode,
      color: 'text-purple-400',
      stroke: 'stroke-purple-400'
    },
    {
      label: 'YEARS_EXPERIENCE',
      value: yearsExp,
      ratio: '3+ YRS',
      percentage: 95,
      icon: HiChartBar,
      color: 'text-pink-400',
      stroke: 'stroke-pink-400'
    },
    {
      label: 'VERIFIED_CERTS',
      value: certsCount,
      ratio: '6/6',
      percentage: 100,
      icon: HiAcademicCap,
      color: 'text-emerald-400',
      stroke: 'stroke-emerald-400'
    }
  ];

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st, idx) => {
          const Icon = st.icon;
          const radius = 22;
          const circ = 2 * Math.PI * radius;
          const offset = circ - (st.percentage / 100) * circ;

          return (
            <div
              key={idx}
              className="terminal-window-border rounded-2xl p-4 bg-slate-900/80 backdrop-blur-md flex items-center justify-between gap-3 hover:border-purple-500/50 transition-colors"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block">{st.label}</span>
                <span className="text-2xl font-bold text-white block">{st.value}</span>
                <span className="text-[9px] text-cyan-400 block font-mono">{st.ratio} VERIFIED</span>
              </div>

              {/* Circular Mini Gauge */}
              <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="28" cy="28" r={radius} className="stroke-slate-800" strokeWidth="4" fill="transparent" />
                  <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    className={`${st.stroke} transition-all duration-700`}
                    strokeWidth="4"
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <Icon className={`absolute w-5 h-5 ${st.color}`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
