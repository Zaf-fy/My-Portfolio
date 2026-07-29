import React from 'react';
import { AnimatedCounter } from '../animations/AnimatedCounter';

export const StatsSection = ({ statistics }) => {
  const stats = [
    {
      label: 'Completed Projects',
      value: statistics?.completedProjects || 18,
      suffix: '+',
      description: 'Delivered web platforms & REST backend systems'
    },
    {
      label: 'Technologies & Tools',
      value: statistics?.technologiesUsed || 15,
      suffix: '+',
      description: 'Languages, frameworks & databases'
    },
    {
      label: 'Years Experience',
      value: statistics?.yearsExperience || 3,
      suffix: '+ yrs',
      description: 'Full-stack software engineering'
    }
  ];

  return (
    <section className="py-12 bg-light-surface/60 dark:bg-dark-surface/60 border-y border-light-border/60 dark:border-dark-border/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-light-border/80 dark:border-dark-border/80 bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/40 transition-all"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-accent-primary mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <h3 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
                {stat.label}
              </h3>
              <p className="text-xs sm:text-sm text-light-muted dark:text-dark-muted mt-1">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
