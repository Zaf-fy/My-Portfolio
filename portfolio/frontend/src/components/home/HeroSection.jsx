import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiDownload, HiArrowRight, HiMail, HiCheckCircle } from 'react-icons/hi';
import { SiReact, SiNodedotjs, SiMongodb, SiTailwindcss, SiExpress, SiJavascript } from 'react-icons/si';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { ImageFallback } from '../common/ImageFallback';
import { logResumeDownload } from '../../utils/analytics';
import { HeroCanvas } from '../three/HeroCanvas';
import { MagneticButton } from '../animations/MagneticButton';

export const HeroSection = ({ profile }) => {
  const titles = profile?.professionalTitles?.length > 0
    ? profile.professionalTitles
    : [
        'Full-Stack Developer',
        'React Developer',
        'Node.js Developer',
        'MongoDB Developer',
        'Business Application Developer'
      ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <HeroCanvas />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Availability status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-primary/20 bg-accent-primary/10 text-accent-primary text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-primary"></span>
              </span>
              <span>Available for Hire & Contract Projects</span>
            </div>

            {/* Name */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-light-text dark:text-dark-text">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-cyan bg-clip-text text-transparent">
                {profile?.name || 'Mushraf Mohamed'}
              </span>
            </h1>

            {/* Animated Titles */}
            <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
              <span className="text-xl sm:text-2xl font-semibold text-light-muted dark:text-dark-muted mr-2">
                I build as a
              </span>
              <div className="relative overflow-hidden inline-block h-full min-w-[240px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentTitleIndex}
                    initial={{ y: 25, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -25, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute font-display font-bold text-xl sm:text-2xl text-accent-primary underline decoration-accent-cyan decoration-2 underline-offset-4"
                  >
                    {titles[currentTitleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Short Bio */}
            <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {profile?.shortBio ||
                'Passionate Full-Stack Developer creating responsive web applications, high-throughput Express REST APIs, and scalable MongoDB Atlas cloud databases.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <MagneticButton>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent-primary text-white font-semibold text-base shadow-glow-blue hover:bg-accent-primary/90 transition-all active:scale-95"
                >
                  View Projects
                  <HiArrowRight className="w-5 h-5" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={profile?.resume?.url || '/resume.pdf'}
                  download={profile?.resume?.fileName || 'resume.pdf'}
                  onClick={logResumeDownload}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text font-semibold text-base hover:border-accent-primary/50 transition-all active:scale-95 shadow-sm"
                >
                  <HiDownload className="w-5 h-5 text-accent-primary" />
                  Download Résumé
                </a>
              </MagneticButton>

              <MagneticButton>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-transparent text-light-muted dark:text-dark-muted hover:text-accent-primary font-semibold text-base transition-all"
                >
                  <HiMail className="w-5 h-5" />
                  Contact Me
                </Link>
              </MagneticButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 text-light-muted dark:text-dark-muted text-sm">
              <span>Follow me:</span>
              <a href={profile?.socialLinks?.github || 'https://github.com'} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:text-accent-primary hover:bg-accent-primary/10 transition-all">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href={profile?.socialLinks?.linkedin || 'https://linkedin.com'} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:text-accent-primary hover:bg-accent-primary/10 transition-all">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Profile Image & Animated Floating Tech Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-accent-primary via-accent-secondary to-accent-cyan opacity-20 blur-xl animate-pulse-slow"></div>

              {/* Profile Image Wrapper */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface shadow-2xl">
                <ImageFallback
                  src={profile?.profileImage?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                  alt={profile?.name || 'Profile Avatar'}
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Tech Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-6 p-3 rounded-2xl glass-panel shadow-lg flex items-center gap-2 border border-light-border dark:border-dark-border"
              >
                <SiReact className="w-6 h-6 text-cyan-400" />
                <span className="text-xs font-bold text-light-text dark:text-dark-text">React & Vite</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/2 -right-8 p-3 rounded-2xl glass-panel shadow-lg flex items-center gap-2 border border-light-border dark:border-dark-border"
              >
                <SiMongodb className="w-6 h-6 text-emerald-500" />
                <span className="text-xs font-bold text-light-text dark:text-dark-text">MongoDB Atlas</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute -bottom-4 left-8 p-3 rounded-2xl glass-panel shadow-lg flex items-center gap-2 border border-light-border dark:border-dark-border"
              >
                <SiNodedotjs className="w-6 h-6 text-green-500" />
                <span className="text-xs font-bold text-light-text dark:text-dark-text">Node.js Express</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
