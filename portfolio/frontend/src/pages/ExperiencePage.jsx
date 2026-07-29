import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchExperiences, fetchEducation } from '../services/api';
import { formatDate, formatDuration } from '../utils/formatters';
import { HiBriefcase, HiAcademicCap, HiCalendar, HiLocationMarker, HiCheckCircle } from 'react-icons/hi';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';

export const ExperiencePage = () => {
  const { data: experiences, loading: eLoading, error: eError, refetch: eRefetch } = useFetch(fetchExperiences);
  const { data: educationList, loading: eduLoading, error: eduError } = useFetch(fetchEducation);

  if (eLoading || eduLoading) return <PageLoader />;
  if (eError || eduError) return <ErrorState message={eError || eduError} onRetry={eRefetch} />;

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
          Career Timeline
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text">
          Experience & Education
        </h1>
        <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
          A chronological history of my software development roles, engineering achievements, and computer science degrees.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-accent-primary/10 text-accent-primary">
            <HiBriefcase className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-3xl text-light-text dark:text-dark-text">
            Professional Experience
          </h2>
        </div>

        <div className="relative border-l-2 border-accent-primary/20 ml-4 md:ml-6 space-y-12 pl-6 md:pl-10">
          {experiences?.map((exp) => (
            <div key={exp._id || exp.position} className="relative group">
              {/* Marker Dot */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full border-4 border-light-bg dark:border-dark-bg bg-accent-primary group-hover:scale-125 transition-transform" />

              <div className="p-6 md:p-8 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-light-border/60 dark:border-dark-border/60 pb-4">
                  <div>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-light-text dark:text-dark-text">
                      {exp.position}
                    </h3>
                    <p className="text-base font-semibold text-accent-primary mt-0.5">
                      {exp.organisation} • <span className="text-light-muted dark:text-dark-muted font-normal text-xs">{exp.employmentType}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-light-muted dark:text-dark-muted">
                    <HiCalendar className="w-4 h-4 text-accent-primary" />
                    <span>
                      {formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border">
                      {formatDuration(exp.startDate, exp.endDate, exp.currentlyWorking)}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                {exp.responsibilities?.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-light-text dark:text-dark-text">
                      Key Responsibilities:
                    </h4>
                    <ul className="space-y-1.5 pl-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-light-muted dark:text-dark-muted leading-relaxed">
                          <HiCheckCircle className="w-4 h-4 text-accent-primary flex-shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Achievements */}
                {exp.achievements?.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-accent-primary">
                      Achievements:
                    </h4>
                    <ul className="space-y-1.5 pl-2">
                      {exp.achievements.map((ach, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs font-medium text-light-text dark:text-dark-text leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-1.5 flex-shrink-0" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack */}
                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-light-border/60 dark:border-dark-border/60">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-light-border dark:border-dark-border"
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

      {/* Education Timeline */}
      <div className="space-y-8 pt-8">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-accent-primary/10 text-accent-primary">
            <HiAcademicCap className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-3xl text-light-text dark:text-dark-text">
            Education & Academic Degrees
          </h2>
        </div>

        <div className="relative border-l-2 border-accent-primary/20 ml-4 md:ml-6 space-y-12 pl-6 md:pl-10">
          {educationList?.map((edu) => (
            <div key={edu._id || edu.degree} className="relative group">
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full border-4 border-light-bg dark:border-dark-bg bg-accent-primary group-hover:scale-125 transition-transform" />

              <div className="p-6 md:p-8 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-light-border/60 dark:border-dark-border/60 pb-3">
                  <div>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-light-text dark:text-dark-text">
                      {edu.degree}
                    </h3>
                    <p className="text-base font-semibold text-accent-primary mt-0.5">
                      {edu.institution} • {edu.fieldOfStudy}
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-accent-primary px-3 py-1 rounded-full bg-accent-primary/10 border border-accent-primary/20">
                    {edu.grade}
                  </div>
                </div>

                <p className="text-xs text-light-muted dark:text-dark-muted">
                  Period: {formatDate(edu.startDate)} - {formatDate(edu.endDate)} • Mode: {edu.studyMode}
                </p>

                <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
