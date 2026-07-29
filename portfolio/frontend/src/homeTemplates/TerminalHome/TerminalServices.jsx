import React from 'react';
import { HiCog } from 'react-icons/hi';

export const TerminalServices = ({ services = [] }) => {
  const activeServices = Array.isArray(services) ? services.filter((s) => s.isActive !== false) : [];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      <div className="flex items-center gap-3 mb-6">
        <HiCog className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg font-bold text-white tracking-wider uppercase">
          SYSTEM_MODULES :: <span className="text-cyan-400">SERVICES_PROVIDED</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeServices.map((srv, idx) => (
          <div key={srv._id || idx} className="terminal-window-border rounded-2xl p-5 bg-slate-900/60 backdrop-blur-md space-y-3">
            <span className="text-xs text-purple-400 font-bold block">SERVICE_0{idx + 1}</span>
            <h4 className="font-bold text-base text-white">{srv.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{srv.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
