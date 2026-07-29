import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { ProjectCard } from '../projects/ProjectCard';

export const FeaturedProjects = ({ projects }) => {
  const displayProjects = projects?.slice(0, 3) || [];

  return (
    <section className="py-20 bg-light-bg dark:bg-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
              Portfolio Work
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-light-text dark:text-dark-text mt-1">
              Featured Case Studies
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary hover:underline"
          >
            Explore All Projects
            <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {displayProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProjects.map((project) => (
              <ProjectCard key={project._id || project.slug} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-light-muted dark:text-dark-muted text-center py-8">
            No featured projects currently highlighted.
          </p>
        )}

      </div>
    </section>
  );
};
