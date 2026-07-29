import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProjectBySlug } from '../services/api';
import { ImageFallback } from '../components/common/ImageFallback';
import { ScreenshotLightbox } from '../components/projects/ScreenshotLightbox';
import { ProjectCard } from '../components/projects/ProjectCard';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import { formatDate } from '../utils/formatters';
import {
  HiArrowLeft,
  HiExternalLink,
  HiCode,
  HiCheckCircle,
  HiExclamationCircle,
  HiShare,
  HiDatabase,
  HiEye
} from 'react-icons/hi';
import { logExternalClick } from '../utils/analytics';

export const ProjectDetailsPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [projectData, setProjectData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const loadProject = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetchProjectBySlug(slug);
        if (response && response.success) {
          setProjectData(response.data);
        } else {
          setError('Project not found');
        }
      } catch (err) {
        setError(err.message || 'Failed to load project case study');
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (loading) return <PageLoader />;
  if (error || !projectData?.project) return <ErrorState message={error || 'Project case study not found.'} onRetry={() => navigate('/projects')} />;

  const { project, relatedProjects } = projectData;

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Back Button */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-light-muted dark:text-dark-muted hover:text-accent-primary transition-colors"
        >
          <HiArrowLeft className="w-4 h-4" />
          Back to Projects Gallery
        </Link>
      </div>

      {/* Header Info Banner */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-accent-primary text-white">
            {project.category}
          </span>
          <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-text dark:text-dark-text capitalize">
            Status: {project.developmentStatus?.replace('_', ' ')}
          </span>
          <span className="text-xs text-light-muted dark:text-dark-muted flex items-center gap-1">
            <HiEye className="w-4 h-4 text-accent-primary" /> {project.viewCount || 1} Views
          </span>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-light-text dark:text-dark-text leading-tight">
          {project.title}
        </h1>

        <p className="text-lg text-light-muted dark:text-dark-muted max-w-4xl leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logExternalClick(project.liveUrl)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-primary text-white font-semibold text-sm hover:bg-accent-primary/90 transition-all shadow-md active:scale-95"
            >
              Live Demo Preview
              <HiExternalLink className="w-4 h-4" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logExternalClick(project.githubUrl)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text font-semibold text-sm hover:border-accent-primary/50 transition-all active:scale-95"
            >
              <HiCode className="w-4 h-4 text-accent-primary" />
              GitHub Repository
            </a>
          )}

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary text-xs font-semibold transition-all"
          >
            <HiShare className="w-4 h-4" />
            {copied ? 'Link Copied to Clipboard!' : 'Share Case Study'}
          </button>
        </div>
      </div>

      {/* Main Cover Image */}
      <div className="relative rounded-3xl overflow-hidden border border-light-border dark:border-dark-border shadow-2xl bg-slate-900 h-[400px] sm:h-[500px]">
        <ImageFallback
          src={project.coverImage?.url}
          alt={project.coverImage?.altText || project.title}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Case Study Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
        
        {/* Left Column: Problem, Solution, Features */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Overview & Description */}
          {project.fullDescription && (
            <div className="space-y-3">
              <h2 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
                Project Overview
              </h2>
              <p className="text-base text-light-muted dark:text-dark-muted leading-relaxed whitespace-pre-line">
                {project.fullDescription}
              </p>
            </div>
          )}

          {/* Business Problem & Solution */}
          {project.businessProblem && (
            <div className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-2">
              <h3 className="font-display font-bold text-lg text-amber-600 dark:text-amber-400 flex items-center gap-2">
                <HiExclamationCircle className="w-5 h-5" />
                The Business Problem
              </h3>
              <p className="text-sm text-light-text dark:text-dark-text leading-relaxed">
                {project.businessProblem}
              </p>
            </div>
          )}

          {project.solution && (
            <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-2">
              <h3 className="font-display font-bold text-lg text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                <HiCheckCircle className="w-5 h-5" />
                Engineering Solution
              </h3>
              <p className="text-sm text-light-text dark:text-dark-text leading-relaxed">
                {project.solution}
              </p>
            </div>
          )}

          {/* Features */}
          {project.features?.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
                Key System Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card space-y-1">
                    <h3 className="font-bold text-base text-light-text dark:text-dark-text flex items-center gap-2">
                      <HiCheckCircle className="w-5 h-5 text-accent-primary flex-shrink-0" />
                      {feat.title}
                    </h3>
                    {feat.description && (
                      <p className="text-xs text-light-muted dark:text-dark-muted pl-7">
                        {feat.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges */}
          {project.challenges?.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
                Engineering Challenges & Resolution
              </h2>
              <div className="space-y-4">
                {project.challenges.map((chal, idx) => (
                  <div key={idx} className="p-6 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card space-y-2">
                    <h3 className="font-bold text-base text-light-text dark:text-dark-text">
                      Challenge: {chal.title}
                    </h3>
                    <p className="text-xs text-light-muted dark:text-dark-muted">{chal.description}</p>
                    {chal.solution && (
                      <div className="mt-2 pt-2 border-t border-light-border/60 dark:border-dark-border/60 text-xs text-accent-primary font-medium">
                        <strong>Resolution:</strong> {chal.solution}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Screenshots Gallery */}
          {project.screenshots?.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
                System Screenshots & Workflows
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.screenshots.map((sc, idx) => (
                  <div
                    key={idx}
                    onClick={() => setLightboxIndex(idx)}
                    className="relative h-48 rounded-xl overflow-hidden border border-light-border dark:border-dark-border cursor-pointer group bg-slate-900"
                  >
                    <ImageFallback src={sc.url} alt={sc.altText} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                      Click to Expand
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Sidebar: Tech Stack & Specs */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card space-y-6">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text border-b border-light-border/60 dark:border-dark-border/60 pb-3">
              Technologies Used
            </h3>

            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-primary/10 text-accent-primary border border-accent-primary/20"
                >
                  {tech.name}
                </span>
              ))}
            </div>

            {project.databaseUsed && (
              <div className="pt-4 border-t border-light-border/60 dark:border-dark-border/60 space-y-1">
                <span className="text-xs uppercase font-semibold text-light-muted dark:text-dark-muted flex items-center gap-1.5">
                  <HiDatabase className="w-4 h-4 text-accent-primary" /> Database Architecture
                </span>
                <p className="text-sm font-semibold text-light-text dark:text-dark-text">
                  {project.databaseUsed}
                </p>
              </div>
            )}

            {project.projectDate && (
              <div className="pt-4 border-t border-light-border/60 dark:border-dark-border/60 space-y-1">
                <span className="text-xs uppercase font-semibold text-light-muted dark:text-dark-muted">
                  Project Date
                </span>
                <p className="text-sm font-semibold text-light-text dark:text-dark-text">
                  {formatDate(project.projectDate)}
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Related Projects */}
      {relatedProjects?.length > 0 && (
        <div className="pt-16 border-t border-light-border/60 dark:border-dark-border/60 space-y-8">
          <h2 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
            Related Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProjects.map((relProj) => (
              <ProjectCard key={relProj._id || relProj.slug} project={relProj} />
            ))}
          </div>
        </div>
      )}

      {/* Screenshot Lightbox Modal */}
      {lightboxIndex !== null && (
        <ScreenshotLightbox
          screenshots={project.screenshots}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}

    </div>
  );
};
