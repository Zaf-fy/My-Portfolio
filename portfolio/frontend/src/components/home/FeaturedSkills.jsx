import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { DynamicIcon } from '../../utils/formatters';
import { TiltCard } from '../animations/TiltCard';

export const FeaturedSkills = ({ skills }) => {
  const displaySkills = skills?.slice(0, 8) || [];

  return (
    <section className="py-20 bg-light-surface/40 dark:bg-dark-surface/40 border-t border-light-border/60 dark:border-dark-border/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
              Technical Expertise
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-light-text dark:text-dark-text mt-1">
              Featured Technologies & Skills
            </h2>
          </div>
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary hover:underline"
          >
            View All Skills
            <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displaySkills.map((skill) => (
            <TiltCard key={skill._id || skill.slug}>
              <div className="h-full p-6 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-accent-primary/10 dark:bg-accent-primary/20 text-accent-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <DynamicIcon iconName={skill.icon} className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
                      {skill.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-light-bg dark:bg-dark-bg text-accent-primary border border-accent-primary/20">
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-xs text-light-muted dark:text-dark-muted line-clamp-2 mb-4">
                    {skill.description || 'Core technology stack used in production web applications.'}
                  </p>
                </div>
                <div className="pt-3 border-t border-light-border/60 dark:border-dark-border/60 flex items-center justify-between text-xs text-light-muted dark:text-dark-muted">
                  <span>Category: {skill.category}</span>
                  {skill.relatedProjectCount > 0 && (
                    <span className="font-semibold text-accent-primary">
                      {skill.relatedProjectCount} Projects
                    </span>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

      </div>
    </section>
  );
};
