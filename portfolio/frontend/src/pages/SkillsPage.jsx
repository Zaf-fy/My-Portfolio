import React, { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchSkills } from '../services/api';
import { DynamicIcon } from '../utils/formatters';
import { TiltCard } from '../components/animations/TiltCard';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';

export const SkillsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { data: skills, loading, error, refetch } = useFetch(fetchSkills);

  const categories = [
    'All',
    'Frontend',
    'Backend',
    'Database',
    'Programming Language',
    'Tools',
    'Deployment'
  ];

  if (loading) return <PageLoader />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const filteredSkills = skills?.filter((skill) => {
    if (selectedCategory === 'All') return true;
    return skill.category === selectedCategory;
  }) || [];

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
          Skills & Technologies
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text">
          Technical Stack & Tooling
        </h1>
        <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
          A comprehensive breakdown of frameworks, databases, languages, and developer tools used to build full-stack web applications.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? 'bg-accent-primary text-white shadow-md shadow-accent-primary/20'
                : 'border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text hover:border-accent-primary/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      {filteredSkills.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSkills.map((skill) => (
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

                  <p className="text-xs text-light-muted dark:text-dark-muted line-clamp-3 mb-4">
                    {skill.description || 'Core technology used in software development projects.'}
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
      ) : (
        <EmptyState title="No skills found" description={`There are no skills listed under ${selectedCategory}.`} />
      )}

    </div>
  );
};
