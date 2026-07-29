import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';
import { HiCode, HiHeart, HiCheckCircle } from 'react-icons/hi';

export const Footer = ({ profile, settings }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = profile?.socialLinks || settings?.socialLinks || {
    github: 'https://github.com/mushrafmohamed',
    linkedin: 'https://linkedin.com/in/mushrafmohamed',
    instagram: 'https://instagram.com/mushraf_dev',
    twitter: 'https://twitter.com/mushraf_dev'
  };

  return (
    <footer className="border-t border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-accent-primary/10 dark:bg-accent-primary/20 text-accent-primary">
                <HiCode className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-light-text dark:text-dark-text">
                Mushraf<span className="text-accent-primary">.dev</span>
              </span>
            </Link>
            <p className="text-sm text-light-muted dark:text-dark-muted max-w-md leading-relaxed">
              {profile?.shortBio ||
                'Full-Stack Web Application Developer crafting dynamic user experiences, Express APIs, and scalable MongoDB Atlas cloud databases.'}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Freelance & Full-time Roles
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-light-muted dark:text-dark-muted">
              <li><Link to="/about" className="hover:text-accent-primary transition-colors">About Me</Link></li>
              <li><Link to="/skills" className="hover:text-accent-primary transition-colors">Skills & Tech</Link></li>
              <li><Link to="/projects" className="hover:text-accent-primary transition-colors">Featured Projects</Link></li>
              <li><Link to="/experience" className="hover:text-accent-primary transition-colors">Experience & Education</Link></li>
              <li><Link to="/services" className="hover:text-accent-primary transition-colors">Services Offered</Link></li>
              <li><Link to="/certificates" className="hover:text-accent-primary transition-colors">Certifications</Link></li>
            </ul>
          </div>

          {/* Connect & Social */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-4">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              {socialLinks.github && (
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all">
                  <FaGithub className="w-5 h-5" />
                </a>
              )}
              {socialLinks.linkedin && (
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all">
                  <FaLinkedin className="w-5 h-5" />
                </a>
              )}
              {socialLinks.twitter && (
                <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="p-2.5 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all">
                  <FaTwitter className="w-5 h-5" />
                </a>
              )}
            </div>
            <p className="text-xs text-light-muted dark:text-dark-muted">
              Email: {profile?.email || 'mushrafmohamed.dev@gmail.com'}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-light-border/60 dark:border-dark-border/60 flex flex-col sm:flex-row items-center justify-between text-xs text-light-muted dark:text-dark-muted gap-4">
          <p>© {currentYear} Mushraf Mohamed. Built with React, Vite, Tailwind CSS & MongoDB Atlas.</p>
          <p className="flex items-center gap-1">
            Engineered with <HiHeart className="w-4 h-4 text-red-500" /> for excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};
