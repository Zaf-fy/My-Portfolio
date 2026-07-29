import React from 'react';
import { ImageFallback } from '../../components/common/ImageFallback';
import { getActiveProfileImageUrl } from '../../utils/getActiveProfileImageUrl';
import { HiFolder, HiPencilAlt } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export const TerminalIdentityCard = ({ profile, canEdit = false, onEditProfile }) => {
  const activeImageUrl = getActiveProfileImageUrl(profile);

  const {
    name = 'Mushraf Mohamed',
    title = 'Full-Stack Web Developer',
    username = 'mushraf_dev',
    bio = 'Full-Stack Developer crafting dynamic user experiences, Express APIs, and scalable MongoDB cloud databases.',
    socialLinks = {}
  } = profile || {};

  return (
    <div className="terminal-identity-card w-full max-w-[340px] h-[480px] min-h-0 p-5 flex flex-col justify-between rounded-3xl border border-cyan-500/30 bg-[#050A18] backdrop-blur-xl relative overflow-hidden shadow-2xl mx-auto">
      {/* Top Decoration Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-b-full shadow-lg shadow-purple-500/50" />

      {/* Main Content Wrapper */}
      <div className="space-y-3.5 text-center">
        {/* Avatar Profile Image (135px) */}
        <div className="relative mx-auto w-36 h-36 mt-1 shrink-0">
          <div className="w-full h-full rounded-full overflow-hidden border-3 border-purple-500/80 neon-ring-purple shadow-xl shadow-purple-500/20">
            <ImageFallback
              src={activeImageUrl}
              alt={name}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Name, Handle, Title & Bio */}
        <div className="space-y-1">
          <h2 className="font-bold text-lg text-white tracking-tight text-center leading-tight">
            {name}
          </h2>
          <p className="text-[11px] font-mono text-cyan-400 font-semibold text-center">
            @{username}
          </p>
          <p className="text-xs font-mono text-purple-300 font-bold text-center pt-0.5">
            {title}
          </p>
          <p className="text-[11px] text-slate-400 leading-snug text-center line-clamp-3 pt-1 px-1">
            {bio}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-1">
          {canEdit ? (
            <button
              onClick={onEditProfile}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-lg shadow-purple-600/30 hover:bg-purple-500 transition-all font-mono"
            >
              <HiPencilAlt className="w-4 h-4" />
              <span>EDIT PROFILE</span>
            </button>
          ) : (
            <a
              href="#projects"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/25 hover:bg-cyan-400 hover:scale-[1.02] transition-all font-mono uppercase tracking-wider"
            >
              <HiFolder className="w-4 h-4" />
              <span>VIEW PROJECTS</span>
            </a>
          )}
        </div>
      </div>

      {/* Social Links Footer */}
      <div className="flex items-center justify-center gap-3 pt-2 border-t border-slate-800/60 mt-auto shrink-0">
        {socialLinks?.github && (
          <a href={socialLinks.github} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-colors border border-slate-800" title="GitHub">
            <FaGithub className="w-4 h-4" />
          </a>
        )}
        {socialLinks?.linkedin && (
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-colors border border-slate-800" title="LinkedIn">
            <FaLinkedin className="w-4 h-4" />
          </a>
        )}
        {socialLinks?.twitter && (
          <a href={socialLinks.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-colors border border-slate-800" title="Twitter">
            <FaTwitter className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  );
};
