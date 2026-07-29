import React from 'react';
import { formatNumber } from '../utils/githubFormatters';
import {
  HiFolder,
  HiUsers,
  HiUserAdd,
  HiFire,
  HiCode,
  HiChartBar
} from 'react-icons/hi';

export const GitHubStatsCards = ({ profile, repos = [], topLanguage = 'JavaScript' }) => {
  const {
    public_repos = 0,
    followers = 0,
    following = 0
  } = profile || {};

  // Calculate total stars across public repos
  const totalStars = Array.isArray(repos)
    ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
    : 0;

  const stats = [
    {
      label: 'PUBLIC_REPOSITORIES',
      value: public_repos,
      ratio: `${public_repos} REPOS`,
      icon: HiFolder,
      color: 'text-cyan-400'
    },
    {
      label: 'FOLLOWERS',
      value: followers,
      ratio: `${formatNumber(followers)} FOLLOWERS`,
      icon: HiUsers,
      color: 'text-purple-400'
    },
    {
      label: 'TOTAL_STARS',
      value: totalStars,
      ratio: `${totalStars} STARS`,
      icon: HiFire,
      color: 'text-pink-400'
    },
    {
      label: 'TOP_LANGUAGE',
      value: topLanguage,
      ratio: 'MOST FREQUENT',
      icon: HiCode,
      color: 'text-emerald-400'
    }
  ];

  return (
    <section className="py-5 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st, idx) => {
          const Icon = st.icon;
          return (
            <div
              key={idx}
              className="terminal-window-border rounded-2xl p-4 bg-slate-900/80 backdrop-blur-md flex items-center justify-between gap-3 hover:border-purple-500/50 transition-colors"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block">{st.label}</span>
                <span className="text-2xl font-bold text-white block truncate max-w-[150px]">{st.value}</span>
                <span className="text-[9px] text-cyan-400 block font-mono">{st.ratio}</span>
              </div>

              <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 shadow-inner">
                <Icon className={`w-6 h-6 ${st.color}`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
