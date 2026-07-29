import React from 'react';
import { GitHubRepositoryCard } from './GitHubRepositoryCard';
import { HiFolder } from 'react-icons/hi';

export const GitHubRepositoryGrid = ({ repos = [], loading = false }) => {
  if (loading) {
    return (
      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto font-mono">
        <div className="terminal-window-border rounded-3xl p-6 bg-slate-900/80 backdrop-blur-xl">
          <div className="animate-pulse space-y-4">
            <div className="h-6 w-48 bg-slate-800 rounded-md" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-44 bg-slate-800/60 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!repos || repos.length === 0) return null;

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto font-mono">
      <div className="terminal-window-border rounded-3xl p-6 bg-slate-900/80 backdrop-blur-xl space-y-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <HiFolder className="w-6 h-6 text-cyan-400" />
            <div>
              <h3 className="text-base font-bold text-white tracking-wider uppercase">
                TOP_REPOSITORIES :: <span className="text-cyan-400">DYNAMIC_INDEX</span>
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Automated algorithmic ranking by stars, forks, and live updates</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-bold text-[10px]">
              {repos.length} REPOSITORIES LOADED
            </span>
          </div>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.map((repo) => (
            <GitHubRepositoryCard key={repo.id || repo.name} repo={repo} />
          ))}
        </div>
      </div>
    </section>
  );
};
