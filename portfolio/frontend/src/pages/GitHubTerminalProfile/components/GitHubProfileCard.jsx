import React from 'react';
import { ImageFallback } from '../../../components/common/ImageFallback';
import { githubProfileConfig } from '../config/githubProfileConfig';
import { formatNumber } from '../utils/githubFormatters';
import { HiExternalLink, HiUsers, HiFolder, HiLocationMarker } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

export const GitHubProfileCard = ({ profile }) => {
  const {
    avatar_url = githubProfileConfig.fallbackAvatarUrl,
    name = githubProfileConfig.username,
    login = githubProfileConfig.username,
    bio = githubProfileConfig.role,
    location = githubProfileConfig.location,
    public_repos = 0,
    followers = 0,
    following = 0,
    html_url = `https://github.com/${githubProfileConfig.username}`
  } = profile || {};

  return (
    <div className="terminal-identity-card w-full max-w-[340px] h-[480px] min-h-0 p-5 flex flex-col justify-between rounded-3xl border border-cyan-500/30 bg-[#050A18] backdrop-blur-xl relative overflow-hidden shadow-2xl mx-auto">
      {/* Top Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-b-full shadow-lg shadow-purple-500/50" />

      {/* Main Avatar & Profile Text */}
      <div className="space-y-3.5 text-center">
        {/* GitHub Avatar (144px) */}
        <div className="relative mx-auto w-36 h-36 mt-1 shrink-0">
          <div className="w-full h-full rounded-full overflow-hidden border-3 border-purple-500/80 neon-ring-purple shadow-xl shadow-purple-500/20">
            <ImageFallback
              src={avatar_url || githubProfileConfig.fallbackAvatarUrl}
              alt={name}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="font-bold text-lg text-white tracking-tight text-center leading-tight">
            {name}
          </h2>
          <p className="text-[11px] font-mono text-cyan-400 font-semibold text-center">
            @{login}
          </p>
          <p className="text-xs font-mono text-purple-300 font-bold text-center pt-0.5">
            {githubProfileConfig.role}
          </p>
          <p className="text-[11px] text-slate-400 leading-snug text-center line-clamp-3 pt-1 px-1">
            {bio || githubProfileConfig.role}
          </p>
        </div>

        {/* GitHub Follower & Repo Badges */}
        <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
          <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center gap-1.5 text-slate-300">
            <HiUsers className="w-3.5 h-3.5 text-cyan-400" />
            <span>{formatNumber(followers)} Followers</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center gap-1.5 text-slate-300">
            <HiFolder className="w-3.5 h-3.5 text-purple-400" />
            <span>{formatNumber(public_repos)} Repos</span>
          </div>
        </div>

        {/* Action CTA Button */}
        <div className="pt-1">
          <a
            href={html_url}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/25 hover:bg-cyan-400 hover:scale-[1.02] transition-all font-mono uppercase tracking-wider"
          >
            <FaGithub className="w-4 h-4" />
            <span>VIEW GITHUB PROFILE</span>
            <HiExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Footer Details */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-[10px] font-mono text-slate-400 shrink-0">
        <span className="flex items-center gap-1">
          <HiLocationMarker className="w-3.5 h-3.5 text-cyan-400" />
          {location || githubProfileConfig.location}
        </span>
        <span className="text-emerald-400 font-bold">GITHUB_VERIFIED</span>
      </div>
    </div>
  );
};
