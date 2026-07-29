import React from 'react';
import { HiMail, HiArrowRight, HiPaperAirplane } from 'react-icons/hi';
import { Link } from 'react-router-dom';

export const TerminalContact = () => {
  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      <div className="terminal-window-border rounded-3xl p-8 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-cyan-500/30 text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 text-[10px] text-cyan-400/40 uppercase tracking-widest">
          TERMINAL_CLI :: READY
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block">
            $ EXECUTE_COMMUNICATION_PROTOCOL
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Have a High-Performance System to Build?
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Let's collaborate to build robust React interfaces, Node.js microservices, and high-concurrency database systems.
          </p>
        </div>

        <div className="pt-2 flex justify-center">
          <Link
            to="/contact"
            className="px-8 py-3.5 rounded-2xl bg-cyan-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-cyan-500/25 hover:bg-cyan-400 hover:scale-105 transition-all"
          >
            <HiPaperAirplane className="w-4 h-4" />
            <span>Launch Contact Terminal</span>
            <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
