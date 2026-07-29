import React, { useState, useEffect } from 'react';
import { HiSparkles, HiMenuAlt3, HiX, HiPaperAirplane } from 'react-icons/hi';
import { GiCompass } from 'react-icons/gi';

export const AstralNavbar = ({ activeSection = 'home', onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-slate-950/85 backdrop-blur-xl border-b border-amber-500/20 shadow-lg shadow-purple-950/30'
          : 'py-5 bg-transparent'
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

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-purple-500/20 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1 ${
                  isActive
                    ? 'text-amber-300 font-bold bg-purple-900/40 shadow-inner shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {isActive && <span className="text-amber-400 text-[10px]">✦</span>}
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-amber-400 via-purple-400 to-amber-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2 rounded-full text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-purple-400 shadow-md shadow-amber-500/20 hover:brightness-110 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-amber-300/40"
          >
            <span>Let's Talk</span>
            <HiPaperAirplane className="w-3.5 h-3.5 rotate-45" />
          </button>
        </div>

        {/* Mobile Menu Toggle (Compass Style) */}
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
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-purple-900/60 to-slate-900 text-amber-300 border border-amber-500/40 font-bold'
                  : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              {activeSection === item.id && <span className="text-amber-400">✦</span>}
              <span>{item.label}</span>
            </button>
          ))}
          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-purple-400 shadow-md flex items-center justify-center gap-2"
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
