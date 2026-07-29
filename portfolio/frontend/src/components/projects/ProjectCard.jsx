import React from 'react';
import { Link } from 'react-router-dom';
import { HiExternalLink, HiCode, HiEye } from 'react-icons/hi';
import { ImageFallback } from '../common/ImageFallback';
import { TiltCard } from '../animations/TiltCard';
import { logProjectView, logExternalClick } from '../../utils/analytics';

export const ProjectCard = ({ project }) => {
  if (!project) return null;

  return (
    <TiltCard className="h-full">
      <div className="h-full rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:shadow-xl hover:border-accent-primary/50 transition-all flex flex-col justify-between overflow-hidden group">
        
        {/* Cover Image */}
        <div className="relative h-52 overflow-hidden bg-slate-900">
          <ImageFallback
            src={project.coverImage?.url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'}
            alt={project.coverImage?.altText || project.title}
            className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent-primary text-white shadow-md">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500 text-white shadow-md">
                Featured
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/60 backdrop-blur-md text-white border border-white/20 capitalize">
              {project.developmentStatus?.replace('_', ' ') || 'completed'}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text group-hover:text-accent-primary transition-colors mb-2">
              {project.title}
            </h3>
            <p className="text-sm text-light-muted dark:text-dark-muted line-clamp-3 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies?.slice(0, 5).map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-light-border dark:border-dark-border"
              >
                {tech.name}
              </span>
            ))}
            {project.technologies?.length > 5 && (
              <span className="px-2 py-1 rounded-md text-xs font-medium bg-light-bg dark:bg-dark-bg text-light-muted dark:text-dark-muted">
                +{project.technologies.length - 5} more
              </span>
            )}
          </div>

          {/* Footer Link Buttons */}
          <div className="pt-4 border-t border-light-border/60 dark:border-dark-border/60 flex items-center justify-between gap-2">
            <Link
              to={`/projects/${project.slug}`}
              onClick={() => logProjectView(project._id, `/projects/${project.slug}`)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent-primary/10 dark:bg-accent-primary/20 text-accent-primary font-semibold text-xs hover:bg-accent-primary hover:text-white transition-all active:scale-95"
            >
              <HiEye className="w-4 h-4" />
              Case Study
            </Link>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => logExternalClick(project.githubUrl)}
                  className="p-2 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary transition-colors"
                  aria-label="GitHub Repository"
                  title="View GitHub Code"
                >
                  <HiCode className="w-4 h-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => logExternalClick(project.liveUrl)}
                  className="p-2 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary transition-colors"
                  aria-label="Live Demo"
                  title="View Live Demo"
                >
                  <HiExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

        </div>

      </div>
    </TiltCard>
  );
};
