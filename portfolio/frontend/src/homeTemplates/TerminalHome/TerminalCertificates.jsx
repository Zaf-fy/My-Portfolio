import React from 'react';
import { HiAcademicCap, HiExternalLink } from 'react-icons/hi';

export const TerminalCertificates = ({ certificates = [] }) => {
  const activeCerts = Array.isArray(certificates) ? certificates.filter((c) => c.isActive !== false) : [];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      <div className="flex items-center gap-3 mb-6">
        <HiAcademicCap className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg font-bold text-white tracking-wider uppercase">
          VERIFIED_CREDENTIALS :: <span className="text-cyan-400">CERTIFICATES</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeCerts.map((crt, idx) => (
          <div key={crt._id || idx} className="terminal-window-border rounded-2xl p-4 bg-slate-900/60 backdrop-blur-md flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-white">{crt.name}</h4>
              <span className="text-xs text-slate-400 block">{crt.issuingOrganization}</span>
            </div>

            {crt.credentialUrl && (
              <a href={crt.credentialUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 transition-colors shrink-0">
                <HiExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
