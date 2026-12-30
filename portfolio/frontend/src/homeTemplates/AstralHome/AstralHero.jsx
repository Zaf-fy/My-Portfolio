import React, { useState, useEffect } from 'react';
import { AstralCharacter } from './AstralCharacter';
import { DEFAULT_ASTRAL_BACKGROUNDS } from '../../constants/astralBackgroundDefaults';
import { HiSparkles, HiDownload, HiChevronDoubleDown, HiCode, HiAcademicCap, HiClock, HiBriefcase } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

export const AstralHero = ({
  profile,
  backgroundConfig = {},
  projectsCount = 18,
  skillsCount = 15,
  certsCount = 6,
  arrivalState = 'settled'
}) => {
  const [loaded, setLoaded] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const defaultConfig = DEFAULT_ASTRAL_BACKGROUNDS.hero || {};
  const activeConfig = {
    ...defaultConfig,
    ...backgroundConfig
  };

  const {
    enabled = true,
    desktopImageUrl = '',
    mobileImageUrl = '',
    focalX = 50,
    focalY = 50,
    scale = 1.02,
    overlayOpacity = 0.25,
    brightness = 0.88,
    saturation = 1.05,
    blur = 0,
    animationType = 'slow-drift',
    imageFit = 'cover'
  } = activeConfig;

  const handleImageError = () => {
    setHasImageError(true);
  };

  const getAnimationClass = (type) => {
    switch (type) {
      case 'slow-drift':
        return 'astral-bg--slow-drift';
      case 'slow-zoom':
        return 'astral-bg--slow-zoom';
      case 'portal-pulse':
        return 'astral-bg--portal-pulse';
      case 'star-twinkle':
        return 'astral-bg--star-twinkle';
      case 'light-sweep':
        return 'astral-bg--light-sweep';
      default:
        return '';
    }
  };

  const animationClass = getAnimationClass(animationType);
  const showImage = enabled && desktopImageUrl && !hasImageError;

  const name = profile?.name || 'Mushraf Mohamed';
  const role = profile?.professionalTitles?.[0] || profile?.headline || 'Full-Stack Web Developer';
  const bio = profile?.shortBio || profile?.bio || 'I craft exceptional digital experiences with modern web technologies. Passionate about building scalable web applications and beautiful user interfaces.';

  const stats = [
    { id: 1, label: 'Completed Quests', value: projectsCount, icon: HiCode },
    { id: 2, label: 'Mastered Abilities', value: skillsCount, icon: HiAcademicCap },
    { id: 3, label: 'Certificates', value: certsCount, icon: HiBriefcase },
    { id: 4, label: 'Years Experience', value: profile?.yearsOfExperience || '3+', icon: HiClock }
  ];

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className={`astral-hero astral-region astral-region--${arrivalState}`}>
      {/* 1. Full-Bleed Background Layer */}
      <div className="astral-hero__background" aria-hidden="true">
        {showImage && (
          <picture className="astral-hero__background-picture">
            {mobileImageUrl && (
              <source media="(max-width: 767px)" srcSet={mobileImageUrl} />
            )}
            <img
              src={desktopImageUrl}
              alt=""
              loading="eager"
              fetchpriority="high"
              decoding="async"
              className={`astral-hero__background-image ${animationClass}`}
              style={{
                objectFit: imageFit,
                objectPosition: `${focalX}% ${focalY}%`,
                transform: `scale(${scale})`,
                filter: `brightness(${brightness}) saturate(${saturation}) blur(${blur}px)`
              }}
              onError={handleImageError}
            />
          </picture>
        )}

        {/* Readability Directional Overlay & Atmosphere */}
        <div
          className="astral-hero__background-overlay"
          style={{ opacity: overlayOpacity }}
        />
        <div className="astral-hero__background-atmosphere" />
      </div>

      {/* 2. Centred Content Container */}
      <div className="astral-hero__content-container">
        <div className="astral-hero__grid">
          
          {/* Left Column: Text & Biography Intro */}
          <div
            className={`space-y-6 text-center lg:text-left transition-all duration-1000 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
            data-astral-arrival="primary"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/50 border border-amber-500/40 text-amber-300 text-xs font-semibold tracking-widest uppercase shadow-xl shadow-purple-950/60 backdrop-blur-md">
              <HiSparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
              <span>Hello, I’m</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-slate-100 tracking-tight leading-none drop-shadow-md">
              <span className="block">{name}</span>
            </h1>

            <div className="inline-flex items-center gap-2 text-amber-400 text-lg sm:text-2xl font-bold font-serif italic tracking-wide">
              <span className="text-amber-400">✦</span>
              <span className="astral-heading-gradient">{role}</span>
              <span className="text-amber-400">✦</span>
            </div>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              {bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => handleScrollTo('quests')}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-purple-900/50 hover:scale-105 hover:shadow-amber-500/30 active:scale-95 transition-all flex items-center gap-2 border border-amber-400/40 cursor-pointer"
              >
                <span>Explore My Quests</span>
                <HiSparkles className="w-4 h-4 text-amber-300" />
              </button>

              {profile?.resume?.url ? (
                <a
                  href={profile.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="px-8 py-3.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 font-bold text-sm hover:border-amber-400/70 hover:text-white hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg backdrop-blur-md"
                >
                  <span>Download CV</span>
                  <HiDownload className="w-4 h-4 text-amber-400" />
                </a>
              ) : (
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="px-8 py-3.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 font-bold text-sm hover:border-amber-400/70 hover:text-white hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg backdrop-blur-md cursor-pointer"
                >
                  <span>Contact Me</span>
                </button>
              )}
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
              {profile?.socialLinks?.github && (
                <a
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-all hover:scale-110 shadow-md backdrop-blur-md"
                  title="GitHub"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              )}
              {profile?.socialLinks?.linkedin && (
                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-all hover:scale-110 shadow-md backdrop-blur-md"
                  title="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
              )}
              {profile?.socialLinks?.twitter && (
                <a
                  href={profile.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-all hover:scale-110 shadow-md backdrop-blur-md"
                  title="Twitter / X"
                >
                  <FaTwitter className="w-5 h-5" />
                </a>
              )}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="p-3.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-all hover:scale-110 shadow-md backdrop-blur-md"
                  title="Email"
                >
                  <FaEnvelope className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Celestial Portal Character Showcase & Stats */}
          <div className={`astral-hero__portal-col transition-all duration-1000 delay-200 transform ${loaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`} data-astral-arrival="panel">
            <AstralCharacter profile={profile} size="hero" portalSettings={backgroundConfig} />

            {/* Adventurer Profile Loaded Statistics Box */}
            <div className="astral-hero__stats-panel astral-glass-panel p-4 sm:p-5 rounded-2xl text-center space-y-3 shadow-2xl border-amber-500/40">
              <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-widest text-emerald-400 uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-bold">Adventurer Profile Loaded</span>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-800/90">
                {stats.map((st, i) => {
                  const Icon = st.icon;
                  return (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex flex-col items-center hover:border-amber-500/40 transition-colors">
                      <Icon className="w-4 h-4 text-amber-400 mb-1" />
                      <span className="font-bold text-sm sm:text-base text-slate-100">{st.value}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">{st.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-slate-400 hover:text-amber-400 cursor-pointer transition-colors z-20"
        onClick={() => handleScrollTo('about')}
      >
        <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
        <HiChevronDoubleDown className="w-5 h-5 animate-bounce text-amber-400" />
      </div>
    </section>
  );
};
