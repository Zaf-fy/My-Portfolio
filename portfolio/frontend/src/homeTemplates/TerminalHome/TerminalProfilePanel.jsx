import React from 'react';
import { ImageFallback } from '../../components/common/ImageFallback';
import { HiDownload, HiMail, HiFolder, HiLocationMarker, HiCheckCircle, HiUser } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export const TerminalProfilePanel = ({ profile }) => {
  const {
    name = 'Mushraf Mohamed',
    title = 'Full-Stack Web Developer',
    location = 'Sri Lanka',
    isAvailable = true,
    socialLinks = {},
    resumeUrl,
    bio = 'Full-Stack Developer crafting dynamic user experiences, Express APIs, and scalable MongoDB cloud databases.'
  } = profile || {};

  return (
    <div className="terminal-window-border rounded-3xl p-6 space-y-6 flex flex-col justify-between h-full bg-slate-900/80 backdrop-blur-xl relative overflow-hidden">
      {/* Top Accent Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-b-full shadow-lg shadow-purple-500/50" />

      {/* Main Profile Identity Header */}
      <div className="space-y-5 text-center">
        {/* Large Neon Profile Portrait */}
        <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32">
          <div className="w-full h-full rounded-full overflow-hidden border-2 border-purple-400/80 neon-ring-purple transition-transform duration-500 hover:scale-105">
            <ImageFallback
              src={profile?.avatar?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
              alt={name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Online Availability Indicator Badge */}
          <div className="absolute bottom-1 right-1 p-1.5 rounded-full bg-slate-950 border border-slate-800 shadow-md">
            <span className="w-3 h-3 rounded-full bg-emerald-400 block animate-pulse" />
          </div>
        </div>

        {/* Title & Name */}
        <div className="space-y-1">
          <h2 className="font-bold text-lg text-white tracking-tight">{name}</h2>
          <p className="text-xs font-mono font-semibold text-purple-400">{title}</p>
          <p className="text-[10px] font-mono text-cyan-400/80">@mushraf_dev</p>
        </div>

        {/* Status & Location List */}
        <div className="space-y-2 text-xs font-mono border-t border-b border-slate-800/80 py-3 text-left">
          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-500 text-[10px]">STATUS:</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
              <HiCheckCircle className="w-3.5 h-3.5" />
              {isAvailable ? 'AVAILABLE_FOR_HIRE' : 'BUSY'}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-500 text-[10px]">LOCATION:</span>
            <span className="flex items-center gap-1 text-slate-200 text-[11px]">
              <HiLocationMarker className="w-3.5 h-3.5 text-cyan-400" />
              {location}
            </span>
          </div>
        </div>

        {/* Bio Description */}
        <p className="text-[11px] text-slate-400 leading-relaxed text-left line-clamp-3">
          {bio}
        </p>

        {/* Social Buttons */}
        <div className="flex items-center justify-center gap-2.5 pt-1">
          {socialLinks?.github && (
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors border border-slate-700/60" title="GitHub Profile">
              <FaGithub className="w-4 h-4" />
            </a>
          )}
          {socialLinks?.linkedin && (
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors border border-slate-700/60" title="LinkedIn Profile">
              <FaLinkedin className="w-4 h-4" />
            </a>
          )}
          {socialLinks?.twitter && (
            <a href={socialLinks.twitter} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors border border-slate-700/60" title="Twitter Profile">
              <FaTwitter className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="space-y-2.5 pt-4 font-mono text-xs">
        <a
          href="#projects"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 hover:scale-[1.02] transition-all"
        >
          <HiFolder className="w-4 h-4" />
          <span>./view_projects.sh</span>
        </a>

        {resumeUrl ? (
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-700 text-slate-200 hover:border-purple-400 hover:text-purple-300 hover:bg-purple-500/10 transition-all"
          >
            <HiDownload className="w-4 h-4" />
            <span>cat resume.pdf</span>
          </a>
        ) : (
          <a
            href="#contact"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-700 text-slate-200 hover:border-purple-400 hover:text-purple-300 hover:bg-purple-500/10 transition-all"
          >
            <HiMail className="w-4 h-4" />
            <span>./contact_me.sh</span>
          </a>
        )}
      </div>
    </div>
  );
};
