import React from 'react';
import { githubProfileConfig } from '../config/githubProfileConfig';
import { formatDate } from '../utils/githubFormatters';
import {
  HiUser,
  HiBriefcase,
  HiLocationMarker,
  HiAcademicCap,
  HiCode,
  HiDatabase,
  HiCloud,
  HiSparkles,
  HiCheckCircle,
  HiMail,
  HiChartBar,
  HiExternalLink
} from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

export const GitHubDetailsMatrix = ({ profile }) => {
  const {
    name = githubProfileConfig.username,
    login = githubProfileConfig.username,
    location = githubProfileConfig.location,
    company,
    blog,
    created_at
  } = profile || {};

  const rows = [
    { label: 'NAME', value: name, icon: HiUser },
    { label: 'ROLE', value: githubProfileConfig.role, icon: HiBriefcase },
    { label: 'GITHUB_USER', value: `@${login}`, icon: FaGithub },
    { label: 'LOCATION', value: location || githubProfileConfig.location, icon: HiLocationMarker },
    { label: 'STATUS', value: githubProfileConfig.status, icon: HiCheckCircle },
    { label: 'EDUCATION', value: githubProfileConfig.education, icon: HiAcademicCap },
    { label: 'FRONTEND', value: githubProfileConfig.frontend, icon: HiCode },
    { label: 'BACKEND', value: githubProfileConfig.backend, icon: HiSparkles },
    { label: 'DATABASE', value: githubProfileConfig.database, icon: HiDatabase },
    { label: 'DEPLOYMENT', value: githubProfileConfig.deployment, icon: HiCloud },
    { label: 'MEMBER_SINCE', value: formatDate(created_at), icon: HiChartBar }
  ].filter((r) => r.value);

  return (
    <div className="space-y-0.5 font-mono text-[10px] h-full flex flex-col justify-between py-0.5">
      <div className="text-[9px] text-slate-500 uppercase tracking-widest pb-1 border-b border-slate-800/80 mb-1 flex items-center justify-between shrink-0">
        <span>portfolio/github-profile.json</span>
        <span className="text-emerald-400 font-bold text-[9px]">STATUS: ONLINE</span>
      </div>

      <div className="space-y-0.5 flex-1 flex flex-col justify-between">
        {rows.map((r, idx) => {
          const Icon = r.icon;
          return (
            <div
              key={r.label}
              className="grid grid-cols-[14px_minmax(68px,auto)_minmax(16px,1fr)_minmax(100px,auto)] items-center gap-1.5 py-[3px] font-mono text-[10px] text-slate-200 group leading-tight"
            >
              <div className="flex items-center justify-center">
                <Icon className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              </div>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider whitespace-nowrap">
                {r.label}
              </span>
              <div className="border-b border-dotted border-slate-700/60 opacity-60 w-full self-center" />
              <div className="flex items-center justify-end gap-1 text-right min-w-0">
                <span className="text-white font-medium text-[10px] break-words text-right">{r.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-1 mt-1 border-t border-slate-800/80 flex items-center justify-between text-[9px] text-slate-500 shrink-0">
        <span>$ cat /sys/github_identity.log</span>
        <span className="text-cyan-400 font-mono font-bold">GITHUB_SYNC_ACTIVE</span>
      </div>
    </div>
  );
};
