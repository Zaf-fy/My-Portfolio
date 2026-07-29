import React from 'react';
import { HiSparkles, HiChevronUp } from 'react-icons/hi';

export const AstralFooter = ({ profile }) => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-amber-500/20 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Emblem & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-purple-600 p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-amber-400">
              <HiSparkles className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="font-display font-bold text-slate-200 text-sm">
              Astral Realm Portfolio
            </p>
            <p className="text-[11px] text-slate-400">
              © {new Date().getFullYear()} {profile?.name || 'Mushraf Mohamed'}. All rights reserved.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex items-center gap-6 font-semibold">
          <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
          <a href="#abilities" className="hover:text-amber-400 transition-colors">Abilities</a>
          <a href="#quests" className="hover:text-amber-400 transition-colors">Quests</a>
          <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={handleScrollTop}
          aria-label="Back to top"
          className="p-3 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 hover:bg-amber-400 hover:text-slate-950 transition-all shadow-lg"
        >
          <HiChevronUp className="w-5 h-5" />
        </button>
      </div>
    </footer>
  );
};
