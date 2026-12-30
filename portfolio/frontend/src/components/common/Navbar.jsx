import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { HiSun, HiMoon, HiDesktopComputer, HiMenu, HiX, HiCode } from 'react-icons/hi';

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'GitHub Profile', path: '/github-terminal-profile' },
    { name: 'Experience', path: '/experience' },
    { name: 'Services', path: '/services' },
    { name: 'Certificates', path: '/certificates' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`terminal-public-header sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3.5 bg-light-surface/90 dark:bg-[#040718]/90 backdrop-blur-md shadow-md border-b border-light-border/60 dark:border-cyan-500/20'
          : 'py-4.5 bg-light-surface/75 dark:bg-[#040718]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="terminal-public-header__inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl bg-accent-primary/10 dark:bg-cyan-500/20 text-accent-primary dark:text-cyan-400 group-hover:scale-105 transition-transform">
            <HiCode className="w-6 h-6" />
          </div>
          <span className="font-display font-bold text-lg md:text-xl tracking-tight text-light-text dark:text-white">
            Mushraf<span className="text-accent-primary dark:text-cyan-400">.dev</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'text-accent-primary dark:text-cyan-400 bg-accent-primary/10 dark:bg-cyan-500/15 font-semibold'
                    : 'text-light-muted dark:text-slate-300 hover:text-light-text dark:hover:text-cyan-300 hover:bg-light-card/60 dark:hover:bg-slate-900/60'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            aria-label={`Current theme ${theme}. Click to switch.`}
            className="p-2.5 rounded-xl border border-light-border dark:border-slate-800 bg-light-card dark:bg-slate-900/80 text-light-text dark:text-slate-200 hover:border-accent-primary/50 dark:hover:border-cyan-500/50 transition-all active:scale-95 flex items-center justify-center gap-1.5"
            title={`Theme: ${theme.toUpperCase()} (Click to toggle)`}
          >
            {theme === 'light' && <HiSun className="w-5 h-5 text-amber-500" />}
            {theme === 'dark' && <HiMoon className="w-5 h-5 text-indigo-400" />}
            {theme === 'system' && <HiDesktopComputer className="w-5 h-5 text-accent-cyan" />}
          </button>

          {/* Contact CTA desktop */}
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold text-white bg-accent-primary dark:bg-cyan-500 dark:text-slate-950 hover:bg-accent-primary/90 dark:hover:bg-cyan-400 transition-all shadow-md shadow-accent-primary/20 dark:shadow-cyan-500/20 active:scale-95 font-mono"
          >
            Hire Me
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl border border-light-border dark:border-slate-800 bg-light-card dark:bg-slate-900/80 text-light-text dark:text-slate-200"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-light-border dark:border-slate-800 bg-light-surface/95 dark:bg-[#040718]/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? 'text-accent-primary dark:text-cyan-400 bg-accent-primary/10 dark:bg-cyan-500/15 font-semibold'
                        : 'text-light-muted dark:text-slate-300 hover:text-light-text dark:hover:text-cyan-300'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-3">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl text-base font-semibold text-white bg-accent-primary dark:bg-cyan-500 dark:text-slate-950 shadow-md font-mono"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
