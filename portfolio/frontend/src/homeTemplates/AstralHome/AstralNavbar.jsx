import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HiSparkles, HiX, HiPaperAirplane } from 'react-icons/hi';
import { GiCompass } from 'react-icons/gi';

export const AstralNavbar = ({ activeSection = 'home', onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    transform: 'translate3d(0px, 0, 0)',
    opacity: 0
  });

  const navTrackRef = useRef(null);
  const navItemRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'abilities', label: 'Abilities' },
    { id: 'quests', label: 'Quests' },
    { id: 'journey', label: 'Journey' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  const updateIndicator = useCallback(() => {
    const track = navTrackRef.current;
    const activeEl = navItemRefs.current[activeSection];

    if (track && activeEl) {
      const trackRect = track.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const left = activeRect.left - trackRect.left;
      const width = activeRect.width;

      setIndicatorStyle({
        width: `${width}px`,
        transform: `translate3d(${left}px, 0, 0)`,
        opacity: 1
      });
    } else {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [activeSection]);

  useEffect(() => {
    updateIndicator();
    const rafId = requestAnimationFrame(updateIndicator);
    const timer = setTimeout(updateIndicator, 100);

    const handleResize = () => updateIndicator();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeSection, updateIndicator]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`astral-public-header transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-slate-950/85 backdrop-blur-xl border-b border-amber-500/25 shadow-lg shadow-purple-950/40'
          : 'py-5 bg-gradient-to-b from-slate-950/70 via-slate-950/30 to-transparent backdrop-blur-md border-b border-amber-500/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Emblem & Brand */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 via-purple-600 to-indigo-500 p-0.5 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-amber-400">
              <HiSparkles className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <span className="font-display font-bold text-lg text-slate-100 tracking-wide flex items-center gap-1.5">
            Astral <span className="text-amber-400 font-serif italic">Realm</span>
          </span>
        </div>

        {/* Desktop Nav Track with Animated Active Indicator */}
        <nav
          ref={navTrackRef}
          className="astral-nav__track hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-purple-500/20 backdrop-blur-md relative"
        >
          {/* Shared Sliding Active Pill */}
          <span
            className="astral-nav__active-indicator"
            style={indicatorStyle}
            aria-hidden="true"
          />

          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => (navItemRefs.current[item.id] = el)}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`astral-nav__link relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1 cursor-pointer ${
                  isActive
                    ? 'astral-nav__link--active text-amber-300 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <span className="astral-nav__star text-amber-400 text-[10px]">✦</span>
                <span>{item.label}</span>
                <span className="astral-nav__underline" />
              </button>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2 rounded-full text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-purple-400 shadow-md shadow-amber-500/20 hover:brightness-110 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-amber-300/40 cursor-pointer"
          >
            <span>Let's Talk</span>
            <HiPaperAirplane className="w-3.5 h-3.5 rotate-45" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle Navigation Menu"
          className="md:hidden p-2 rounded-xl bg-slate-900/80 border border-amber-500/30 text-amber-400 hover:bg-slate-800 transition-all flex items-center justify-center shadow-lg shadow-purple-950/40"
        >
          {mobileOpen ? <HiX className="w-6 h-6" /> : <GiCompass className="w-6 h-6 animate-spin-slow" />}
        </button>
      </div>

      {/* Mobile Glass Menu Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-4 p-4 rounded-2xl bg-slate-950/95 border border-amber-500/30 backdrop-blur-xl shadow-2xl space-y-2 text-center animate-fadeIn">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-900/60 to-slate-900 text-amber-300 border border-amber-500/40 font-bold'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                {isActive && <span className="text-amber-400">✦</span>}
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-purple-400 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Let's Talk</span>
              <HiPaperAirplane className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default AstralNavbar;
