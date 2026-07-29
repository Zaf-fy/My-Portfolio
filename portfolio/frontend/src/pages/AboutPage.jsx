import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchProfile, fetchExperiences, fetchEducation } from '../services/api';
import { ImageFallback } from '../components/common/ImageFallback';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import { formatDate, formatDuration } from '../utils/formatters';
import { HiDownload, HiAcademicCap, HiBriefcase, HiSparkles } from 'react-icons/hi';
import { logResumeDownload } from '../utils/analytics';

export const AboutPage = () => {
  const { data: profile, loading: pLoading, error: pError, refetch: pRefetch } = useFetch(fetchProfile);
  const { data: experiences } = useFetch(fetchExperiences);
  const { data: educationList } = useFetch(fetchEducation);

  if (pLoading) return <PageLoader />;
  if (pError) return <ErrorState message={pError} onRetry={pRefetch} />;

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
          Background & Expertise
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text">
          About {profile?.name || 'Mushraf Mohamed'}
        </h1>
        <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
          {profile?.headline || 'Full-Stack Developer passionate about engineering robust web applications & cloud APIs.'}
        </p>
      </div>

      {/* Main Bio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-light-border dark:border-dark-border shadow-2xl">
            <ImageFallback
              src={profile?.profileImage?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
              alt={profile?.name || 'Profile Avatar'}
              className="w-full h-[450px] object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-light-text dark:text-dark-text">
            Software Developer & System Architect
          </h2>
          <p className="text-base text-light-muted dark:text-dark-muted leading-relaxed">
            {profile?.fullBio ||
              'I am a Full-Stack Web Developer with hands-on experience in building modern web platforms. My core technical strengths include React, Vite, Node.js, Express, and MongoDB Atlas database schema optimization. I take pride in clean code, robust API middleware validation, and pixel-perfect responsive layouts.'}
          </p>

          {/* Development Focus Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card space-y-1">
              <div className="flex items-center gap-2 text-accent-primary font-bold text-sm">
                <HiSparkles className="w-4 h-4" />
                Frontend Excellence
              </div>
              <p className="text-xs text-light-muted dark:text-dark-muted">
                Interactive React components, Tailwind CSS styling, Framer Motion, and GSAP smooth animations.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card space-y-1">
              <div className="flex items-center gap-2 text-accent-primary font-bold text-sm">
                <HiSparkles className="w-4 h-4" />
                Backend Security & Cloud DB
              </div>
              <p className="text-xs text-light-muted dark:text-dark-muted">
                Express REST APIs, JWT authentication, rate limiting, and MongoDB Atlas cloud collections.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={profile?.resume?.url || '/resume.pdf'}
              download={profile?.resume?.fileName || 'resume.pdf'}
              onClick={logResumeDownload}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent-primary text-white font-semibold text-sm hover:bg-accent-primary/90 transition-all shadow-md active:scale-95"
            >
              <HiDownload className="w-5 h-5" />
              Download Official Résumé
            </a>
          </div>
        </div>
      </div>

      {/* Experience & Education Timelines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
        
        {/* Experience Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent-primary/10 text-accent-primary">
              <HiBriefcase className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
              Work Experience
            </h3>
          </div>

          <div className="space-y-6 border-l-2 border-accent-primary/20 pl-6 ml-3">
            {experiences?.map((exp) => (
              <div key={exp._id || exp.position} className="relative space-y-2">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-light-bg dark:border-dark-bg bg-accent-primary" />
                <h4 className="font-bold text-lg text-light-text dark:text-dark-text">{exp.position}</h4>
                <p className="text-sm font-semibold text-accent-primary">{exp.organisation} • {exp.location}</p>
                <p className="text-xs text-light-muted dark:text-dark-muted">
                  {formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                </p>
                <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent-primary/10 text-accent-primary">
              <HiAcademicCap className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
              Education & Degrees
            </h3>
          </div>

          <div className="space-y-6 border-l-2 border-accent-primary/20 pl-6 ml-3">
            {educationList?.map((edu) => (
              <div key={edu._id || edu.degree} className="relative space-y-2">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-light-bg dark:border-dark-bg bg-accent-primary" />
                <h4 className="font-bold text-lg text-light-text dark:text-dark-text">{edu.degree}</h4>
                <p className="text-sm font-semibold text-accent-primary">{edu.institution}</p>
                <p className="text-xs text-light-muted dark:text-dark-muted">
                  {formatDate(edu.startDate)} - {formatDate(edu.endDate)} • {edu.grade}
                </p>
                <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
