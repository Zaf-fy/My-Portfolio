import React from 'react';
import { Link } from 'react-router-dom';
import { HiBriefcase, HiCalendar, HiLocationMarker, HiArrowRight } from 'react-icons/hi';
import { formatDate, formatDuration } from '../../utils/formatters';

export const ExperiencePreview = ({ experiences }) => {
  const displayExperiences = experiences?.slice(0, 3) || [];

  return (
    <section className="py-20 bg-light-surface/40 dark:bg-dark-surface/40 border-t border-light-border/60 dark:border-dark-border/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
              Career Journey
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-light-text dark:text-dark-text mt-1">
              Professional Experience
            </h2>
          </div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary hover:underline"
          >
            Full Experience & Education
            <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative border-l-2 border-accent-primary/20 ml-4 md:ml-6 space-y-10 pl-6 md:pl-10">
          {displayExperiences.map((exp) => (
            <div key={exp._id || exp.position} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full border-4 border-light-bg dark:border-dark-bg bg-accent-primary group-hover:scale-125 transition-transform" />

              <div className="p-6 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
                      {exp.position}
                    </h3>
                    <p className="text-sm font-semibold text-accent-primary">{exp.organisation}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-light-muted dark:text-dark-muted">
                    <HiCalendar className="w-4 h-4 text-accent-primary" />
                    <span>
                      {formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border font-medium">
                      {formatDuration(exp.startDate, exp.endDate, exp.currentlyWorking)}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                  {exp.description}
                </p>

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-light-border dark:border-dark-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
