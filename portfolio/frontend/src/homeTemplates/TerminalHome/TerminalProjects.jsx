import React from 'react';
import { ImageFallback } from '../../components/common/ImageFallback';
import { HiFolder, HiExternalLink, HiCode, HiChip } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

export const TerminalProjects = ({ projects = [] }) => {
  const featured = Array.isArray(projects) ? projects.filter((p) => p.developmentStatus !== 'archived') : [];

  return (
    <section id="projects" className="py-10 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto font-mono">
      <div className="flex items-center gap-3 mb-6">
        <HiFolder className="w-6 h-6 text-purple-400" />
        <h3 className="text-lg font-bold text-white tracking-wider uppercase">
          PROJECTS_REPOSITORY :: <span className="text-cyan-400">FEATURED_BUILDS</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((proj) => (
          <div
            key={proj._id || proj.slug}
            className="terminal-window-border terminal-card-purple-glow rounded-3xl overflow-hidden bg-slate-900/80 backdrop-blur-xl flex flex-col justify-between group hover:border-cyan-400 hover:scale-[1.01] transition-all duration-300 shadow-xl"
          >
            <div>
              {/* Terminal Title Bar */}
              <div className="px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="text-[11px] text-cyan-400 font-mono ml-1">{proj.slug || 'project'}.tsx</span>
                </div>
                <span className="text-[9px] text-purple-300 font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30">
                  {proj.category || 'Full Stack'}
                </span>
              </div>

              {/* Project Image Preview */}
              <div className="relative h-44 overflow-hidden bg-slate-950">
                <ImageFallback
                  src={proj.coverImage?.url}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              </div>

              {/* Details & Description */}
              <div className="p-5 space-y-3">
                <h4 className="font-bold text-base text-white group-hover:text-cyan-400 transition-colors">
                  {proj.title}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {proj.shortDescription || proj.businessProblem}
                </p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {Array.isArray(proj.technologies) &&
                    proj.technologies.slice(0, 4).map((tech, tIdx) => {
                      const label = typeof tech === 'object' ? tech.name || tech.label : String(tech);
                      return (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md bg-slate-950 text-[10px] text-purple-300 border border-slate-800"
                        >
                          {label}
                        </span>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-5 pt-0 flex items-center gap-3">
              {proj.liveUrl && (
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20"
                >
                  <HiExternalLink className="w-4 h-4" />
                  <span>DEMO</span>
                </a>
              )}
              {proj.githubUrl && (
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-purple-400 transition-colors bg-slate-950"
                  title="View GitHub Code"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
