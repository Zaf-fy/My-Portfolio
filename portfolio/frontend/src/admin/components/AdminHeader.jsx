import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  HiMenuAlt1,
  HiExternalLink,
  HiSun,
  HiMoon,
  HiDesktopComputer,
  HiLogout,
  HiUser,
  HiChevronDown
} from 'react-icons/hi';

export const AdminHeader = ({ isCollapsed, setIsCollapsed, setIsMobileOpen }) => {
  const { admin, logout } = useAdminAuth();
  const { theme, toggleTheme } = useTheme();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <header className="h-16 border-b border-light-border dark:border-dark-border bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6">
      
      {/* Left side: Toggles & Breadcrumbs */}
      <div className="flex items-center gap-3">
        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 rounded-xl border border-light-border dark:border-dark-border text-light-text dark:text-dark-text"
          aria-label="Open sidebar"
        >
          <HiMenuAlt1 className="w-5 h-5" />
        </button>

        {/* Desktop Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex p-2 rounded-xl border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:border-accent-primary/50 transition-colors"
          aria-label="Collapse sidebar"
        >
          <HiMenuAlt1 className="w-5 h-5" />
        </button>

        <span className="text-xs font-semibold uppercase tracking-wider text-accent-primary hidden sm:inline-block">
          Portfolio CMS Admin
        </span>
      </div>

      {/* Right side: Live Preview, Theme, User Menu */}
      <div className="flex items-center gap-3">
        
        {/* Live Public Site Preview Button */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent-primary/10 text-accent-primary font-semibold text-xs hover:bg-accent-primary hover:text-white transition-all active:scale-95"
        >
          <HiExternalLink className="w-4 h-4" />
          <span className="hidden sm:inline">Preview Portfolio</span>
        </a>

        {/* Theme Switcher Button */}
        <button
          onClick={toggleTheme}
          aria-label={`Current theme ${theme}. Click to switch.`}
          className="p-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text hover:border-accent-primary/50 transition-colors"
        >
          {theme === 'light' && <HiSun className="w-4 h-4 text-amber-500" />}
          {theme === 'dark' && <HiMoon className="w-4 h-4 text-indigo-400" />}
          {theme === 'system' && <HiDesktopComputer className="w-4 h-4 text-accent-cyan" />}
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-accent-primary/50 transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-accent-primary text-white font-bold flex items-center justify-center text-xs">
              {admin?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <span className="text-xs font-bold text-light-text dark:text-dark-text hidden sm:inline">
              {admin?.name}
            </span>
            <HiChevronDown className="w-4 h-4 text-light-muted dark:text-dark-muted" />
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl py-2 z-50">
              <div className="px-4 py-2 border-b border-light-border/60 dark:border-dark-border/60">
                <p className="text-xs font-bold text-light-text dark:text-dark-text truncate">{admin?.name}</p>
                <p className="text-[10px] text-light-muted dark:text-dark-muted truncate">{admin?.email}</p>
              </div>

              <Link
                to="/admin/my-account"
                onClick={() => setProfileDropdownOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-light-text dark:text-dark-text hover:bg-light-bg dark:hover:bg-dark-bg transition-colors"
              >
                <HiUser className="w-4 h-4 text-accent-primary" />
                Account Settings
              </Link>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-red-500 hover:bg-red-500/10 transition-colors"
              >
                <HiLogout className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>

      </div>

    </header>
  );
};
