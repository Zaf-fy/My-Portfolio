import React, { useState, useEffect } from 'react';
import { getGitHubContributionData } from '../services/githubService';
import { githubProfileConfig } from '../config/githubProfileConfig';
import { HiChartSquareBar, HiFire, HiSparkles, HiCalendar } from 'react-icons/hi';

export const GitHubContributionPanel = () => {
  const [contribData, setContribData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const loadContributions = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await getGitHubContributionData(githubProfileConfig.username, controller.signal);
        if (isMounted) {
          setContribData(data);
        }
      } catch (err) {
        if (isMounted && err.name !== 'AbortError') {
          setError(err.message || 'Failed to load GitHub contribution data');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadContributions();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const totalContributions = contribData?.totalContributions || 0;
  const activeDays = contribData?.activeDays || 0;
  const longestStreak = contribData?.longestStreak || 0;
  const days = contribData?.days || [];

  const getLevelStyle = (count) => {
    if (count >= 10) return 'bg-cyan-400 border border-white shadow-sm shadow-cyan-400/50';
    if (count >= 6) return 'bg-pink-500 border border-pink-400/50';
    if (count >= 3) return 'bg-purple-600/80 border border-purple-500/40';
    if (count >= 1) return 'bg-cyan-950/80 border border-cyan-800/40';
    return 'bg-slate-950/80 border border-slate-900';
  };

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto font-mono">
      <div className="terminal-window-border rounded-3xl p-6 bg-slate-900/80 backdrop-blur-xl space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <HiChartSquareBar className="w-6 h-6 text-purple-400" />
            <div>
              <h3 className="text-base font-bold text-white tracking-wider uppercase">
                DEVELOPMENT_ACTIVITY :: <span className="text-cyan-400">CONTRIBUTION_MATRIX</span>
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Real 52-week GitHub activity heatmap for @{githubProfileConfig.username}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800">
              <HiFire className="w-4 h-4 text-pink-400" />
              <span className="text-slate-400 text-[10px]">TOTAL:</span>
              <span className="font-bold text-white">{totalContributions}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800">
              <HiSparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-slate-400 text-[10px]">ACTIVE_DAYS:</span>
              <span className="font-bold text-white">{activeDays}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800">
              <HiCalendar className="w-4 h-4 text-purple-400" />
              <span className="text-slate-400 text-[10px]">STREAK:</span>
              <span className="font-bold text-white">{longestStreak}d</span>
            </div>
          </div>
        </div>

        {/* Loading / Error / Content */}
        {loading ? (
          <div className="h-32 flex items-center justify-center text-xs font-mono text-purple-400 animate-pulse">
            SYNCING_REAL_GITHUB_CONTRIBUTIONS...
          </div>
        ) : error ? (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-400 text-center">
            <span className="text-amber-400 font-bold">CONTRIBUTION_STREAM_OFFLINE:</span> {error}
          </div>
        ) : (
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[760px] grid grid-flow-col grid-rows-7 gap-1.5">
              {days.map((day, idx) => (
                <div
                  key={day.date || idx}
                  title={`${day.date}: ${day.count} contributions`}
                  className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 ${getLevelStyle(day.count)}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Legend Footer */}
        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800/80">
          <span>LAST_365_DAYS_LIVE_STREAM</span>
          <div className="flex items-center gap-2">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-slate-950 border border-slate-900" />
              <div className="w-3 h-3 rounded-sm bg-cyan-950/80 border border-cyan-800/40" />
              <div className="w-3 h-3 rounded-sm bg-purple-600/80 border border-purple-500/40" />
              <div className="w-3 h-3 rounded-sm bg-pink-500 border border-pink-400/50" />
              <div className="w-3 h-3 rounded-sm bg-cyan-400 border border-white" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
};
