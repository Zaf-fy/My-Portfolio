import React, { useState, useEffect } from 'react';
import { AstralCharacter } from './AstralCharacter';
import { HiSparkles, HiDownload, HiChevronDoubleDown, HiCode, HiAcademicCap, HiClock, HiBriefcase } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

export const AstralHero = ({ profile, projectsCount = 18, skillsCount = 15, certsCount = 6 }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const name = profile?.name || 'Mushraf Mohamed';
  const role = profile?.professionalTitles?.[0] || profile?.headline || 'Full-Stack Web Developer';
  const bio = profile?.shortBio || profile?.bio || 'I craft exceptional digital experiences with modern web technologies. Passionate about building scalable web applications and beautiful user interfaces.';

  const stats = [
    { label: 'Projects', value: `${projectsCount}+`, icon: HiBriefcase },
    { label: 'Years', value: `${profile?.statistics?.yearsExperience || 3}+`, icon: HiClock },
    { label: 'Skills', value: `${skillsCount}+`, icon: HiCode },
    { label: 'Certs', value: `${certsCount}+`, icon: HiAcademicCap }
  ];

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Celestial Islands Atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-purple-950/40 to-slate-950 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Biography */}
          <div className={`lg:col-span-7 space-y-6 text-center lg:text-left transition-all duration-1000 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase shadow-lg shadow-purple-950/50">
              <HiSparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
              <span>Hello, I’m</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-slate-100 tracking-tight leading-none">
              <span className="block">{name}</span>
            </h1>

            <div className="inline-flex items-center gap-2 text-amber-400 text-lg sm:text-2xl font-bold font-serif italic tracking-wide">
              <span>✦</span>
              <span className="astral-heading-gradient">{role}</span>
              <span>✦</span>
            </div>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              {bio}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => handleScrollTo('quests')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-purple-900/40 hover:scale-105 hover:shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-2 border border-amber-400/30"
              >
                <span>Explore My Quests</span>
                <HiSparkles className="w-4 h-4" />
              </button>

              {profile?.resume?.url ? (
                <a
                  href={profile.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="px-7 py-3.5 rounded-full bg-slate-900/80 border border-slate-700 text-slate-200 font-bold text-sm hover:border-amber-400/60 hover:text-white hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg"
                >
                  <span>Download CV</span>
                  <HiDownload className="w-4 h-4 text-amber-400" />
                </a>
              ) : (
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="px-7 py-3.5 rounded-full bg-slate-900/80 border border-slate-700 text-slate-200 font-bold text-sm hover:border-amber-400/60 hover:text-white hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg"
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
                  className="p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40 transition-all hover:scale-110 shadow-md"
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
                  className="p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40 transition-all hover:scale-110 shadow-md"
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
                  className="p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40 transition-all hover:scale-110 shadow-md"
                  title="Twitter / X"
                >
                  <FaTwitter className="w-5 h-5" />
                </a>
              )}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40 transition-all hover:scale-110 shadow-md"
                  title="Email"
                >
                  <FaEnvelope className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Celestial Portal Character & Stats Panel */}
          <div className={`lg:col-span-5 flex flex-col items-center justify-center space-y-6 transition-all duration-1000 delay-300 transform ${loaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <AstralCharacter profile={profile} size="hero" />

            {/* Adventurer Profile Loaded Statistics Box */}
            <div className="w-full max-w-md astral-glass-panel p-4 rounded-2xl text-center space-y-3">
              <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-widest text-emerald-400 uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Adventurer Profile Loaded</span>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1 border-t border-slate-800/80">
                {stats.map((st, i) => {
                  const Icon = st.icon;
                  return (
                    <div key={i} className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60 flex flex-col items-center">
                      <Icon className="w-4 h-4 text-amber-400 mb-1" />
                      <span className="font-bold text-sm text-slate-100">{st.value}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">{st.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-slate-400 hover:text-amber-400 cursor-pointer transition-colors" onClick={() => handleScrollTo('about')}>
          <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
          <HiChevronDoubleDown className="w-5 h-5 animate-bounce text-amber-400" />
        </div>
      </div>
    </section>
  );
};
