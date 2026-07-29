import React from 'react';
import { formatDate, getPrimaryLanguageColor } from '../utils/githubFormatters';
import { HiExternalLink } from 'react-icons/hi';
import { HiStar, HiCodeBracket, HiGlobeAlt } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa';

export const GitHubRepositoryCard = ({ repo }) => {
  if (!repo) return null;

  const {
    name,
    description,
    language,
    stargazers_count = 0,
    forks_count = 0,
    html_url,
    homepage
  } = repo;

  const langColor = getPrimaryLanguageColor(language);

  return (
    <div className="terminal-window-border rounded-2xl p-5 bg-slate-900/80 backdrop-blur-xl flex flex-col justify-between h-full hover:border-cyan-400/50 transition-all duration-300 group hover:shadow-lg hover:shadow-cyan-500/10">
      <div className="space-y-3">
        {/* Card Header: Name & Public Badge */}
        <div className="flex items-center justify-between gap-2">
          <a
            href={html_url}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-base text-white hover:text-cyan-400 font-mono tracking-tight transition-colors truncate flex items-center gap-1.5"
          >
            <FaGithub className="w-4 h-4 text-purple-400 shrink-0" />
            <span className="truncate">{name}</span>
          </a>
          <span className="px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-[9px] font-mono text-cyan-400 font-bold shrink-0">
            PUBLIC
          </span>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 font-mono min-h-[36px]">
          {description || 'Custom full-stack repository build.'}
        </p>
      </div>

      {/* Footer Metrics & Actions */}
      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2 text-[11px] font-mono mt-4">
        {/* Language & Stars */}
        <div className="flex items-center gap-3 text-slate-300">
          {language && (
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: langColor }} />
              <span>{language}</span>
            </span>
          )}

          <span className="flex items-center gap-1 text-slate-400">
            <HiStar className="w-3.5 h-3.5 text-amber-400" />
            <span>{stargazers_count}</span>
          </span>

          <span className="flex items-center gap-1 text-slate-400">
            <HiCodeBracket className="w-3.5 h-3.5 text-purple-400" />
            <span>{forks_count}</span>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {homepage && (
            <a
              href={homepage.startsWith('http') ? homepage : `https://${homepage}`}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg bg-slate-950 text-cyan-400 hover:bg-slate-800 transition-colors border border-slate-800"
              title="Live Demo"
            >
              <HiGlobeAlt className="w-4 h-4" />
            </a>
          )}
          <a
            href={html_url}
            target="_blank"
            rel="noreferrer"
            className="p-1.5 rounded-lg bg-slate-950 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border border-slate-800"
            title="Open Repository"
          >
            <HiExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
