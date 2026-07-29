import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useGitHubProfile } from './hooks/useGitHubProfile';
import { useGitHubRepositories } from './hooks/useGitHubRepositories';
import { githubProfileConfig } from './config/githubProfileConfig';

import { GitHubProfileCard } from './components/GitHubProfileCard';
import { GitHubDotMatrix } from './components/GitHubDotMatrix';
import { GitHubDetailsMatrix } from './components/GitHubDetailsMatrix';
import { GitHubStatsCards } from './components/GitHubStatsCards';
import { GitHubRepositoryGrid } from './components/GitHubRepositoryGrid';
import { GitHubContributionPanel } from './components/GitHubContributionPanel';

import '../../homeTemplates/TerminalHome/terminalHome.css';
import { HiRefresh, HiExclamationCircle } from 'react-icons/hi';

export default function GitHubTerminalProfile() {
  const { profile, loading: profileLoading, error: profileError, isRateLimited, refetch: refetchProfile } = useGitHubProfile();
  const { repos, topRepos, topLanguage, loading: reposLoading, refetch: refetchRepos } = useGitHubRepositories();

  const handleRefresh = () => {
    refetchProfile();
    refetchRepos();
  };

  const activeAvatarUrl = profile?.avatar_url || githubProfileConfig.fallbackAvatarUrl;

  return (
    <div className="terminal-home-container terminal-grid-pattern w-full min-h-screen relative overflow-x-hidden pt-24 lg:pt-28 pb-16">
      <Helmet>
        <title>GitHub Terminal Profile - @{githubProfileConfig.username}</title>
        <meta name="description" content={`Custom GitHub Terminal Profile for @${githubProfileConfig.username}`} />
      </Helmet>

      {/* Background Ambient Radial Glows */}
      <div className="absolute top-[200px] left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[850px] right-1/4 w-[650px] h-[380px] bg-purple-600/15 blur-[150px] rounded-full pointer-events-none" />

      {/* Main Container */}
      <main className="terminal-public-main w-full">
        {/* Top Cyber System Metadata Header & Refresh Button */}
        <div className="hidden lg:flex justify-between items-center max-w-[1200px] mx-auto px-4 mb-3 cyber-bg-text">
          <div className="flex items-center gap-4">
            <span>GITHUB_NODE :: ZAF_FY</span>
            <span>API_STATUS: {isRateLimited ? 'RATE_LIMITED' : 'ONLINE'}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleRefresh}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-cyan-400 hover:bg-slate-800 transition-colors pointer-events-auto cursor-pointer"
              title="Refresh GitHub Data"
            >
              <HiRefresh className="w-3.5 h-3.5" />
              <span>SYNC_DATA</span>
            </button>
            <span>LIVE_GITHUB_STREAM</span>
          </div>
        </div>

        {/* Rate Limit Alert Banner if applicable */}
        {isRateLimited && (
          <div className="max-w-[1200px] mx-auto px-4 mb-4">
            <div className="p-3 rounded-2xl bg-amber-950/80 border border-amber-500/40 text-amber-300 font-mono text-xs flex items-center justify-between">
              <span className="flex items-center gap-2">
                <HiExclamationCircle className="w-5 h-5 text-amber-400" />
                GitHub REST API rate limit reached. Displaying cached profile snapshot.
              </span>
              <button onClick={handleRefresh} className="underline text-amber-200 hover:text-white">
                Retry Sync
              </button>
            </div>
          </div>
        )}

        {/* 1. Hero Section: Left GitHub Card + Right Terminal Personal Details Window */}
        <section className="relative w-full py-2 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(310px,340px)_minmax(0,1fr)] gap-5 items-stretch h-auto lg:h-[480px]">
            {/* Left Identity Card */}
            <div className="w-full flex h-full">
              <GitHubProfileCard profile={profile} />
            </div>

            {/* Right Details Card with Dot Matrix Animation */}
            <div className="w-full flex h-full">
              <div className="terminal-details-card w-full h-[480px] min-h-0 flex flex-col justify-start rounded-3xl overflow-hidden bg-slate-950/95 border border-cyan-500/30 shadow-2xl shadow-purple-500/10">
                {/* Header */}
                <div className="px-4 py-2.5 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between shrink-0 font-mono">
                  <div className="flex items-center gap-2.5">
                    <div className="terminal-header-dots">
                      <span className="terminal-dot-red" />
                      <span className="terminal-dot-yellow" />
                      <span className="terminal-dot-green" />
                    </div>
                    <span className="text-[11px] text-cyan-400 font-bold">portfolio/github-profile.json</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-emerald-400 font-bold text-[10px]">STATUS: ONLINE</span>
                  </div>
                </div>

                {/* Content Grid: Left Dot Matrix Canvas + Right Details Matrix */}
                <div className="p-4 flex-1 grid grid-cols-1 md:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] gap-6 items-center overflow-hidden">
                  <div className="w-full shrink-0 flex items-center justify-center">
                    <GitHubDotMatrix avatarUrl={activeAvatarUrl} />
                  </div>

                  <div className="w-full min-w-0 h-full overflow-hidden flex flex-col justify-between pl-1">
                    <GitHubDetailsMatrix profile={profile} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Dynamic GitHub Statistics Cards */}
        <GitHubStatsCards profile={profile} repos={repos} topLanguage={topLanguage} />

        {/* Section Connector Line */}
        <div className="max-w-[1200px] mx-auto py-2 px-4">
          <div className="cyber-connector-line relative">
            <div className="absolute left-1/4 -top-1 w-2 h-2 rounded-full bg-purple-400/50" />
            <div className="absolute right-1/4 -top-1 w-2 h-2 rounded-full bg-cyan-400/50" />
          </div>
        </div>

        {/* 3. Top Public Repositories Grid */}
        <GitHubRepositoryGrid repos={topRepos} loading={reposLoading} />

        {/* 4. Contribution Activity Heatmap */}
        <GitHubContributionPanel repos={repos} />
      </main>
    </div>
  );
}
