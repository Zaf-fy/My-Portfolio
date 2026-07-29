import React from 'react';
import { GiTrophyCup, GiMedal, GiLaurelCrown } from 'react-icons/gi';
import { HiExternalLink, HiCheckCircle } from 'react-icons/hi';

export const AstralAchievements = ({ certificates = [] }) => {
  const displayCerts = certificates.length > 0 ? certificates : getFallbackCertificates();

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <GiTrophyCup className="w-4 h-4 text-amber-400" />
            <span>Unlocked Accomplishments</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight">
            Achievements & <span className="astral-heading-gradient">Certificates</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayCerts.map((cert, idx) => {
            const Icon = idx % 2 === 0 ? GiMedal : GiLaurelCrown;
            return (
              <div
                key={cert._id || idx}
                className="astral-glass-card p-6 rounded-3xl border border-amber-500/30 hover:border-amber-400 flex flex-col justify-between space-y-4 text-center group relative overflow-hidden"
              >
                {/* Gold Highlight Flash */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-amber-400/20 to-transparent rounded-bl-full pointer-events-none" />

                <div className="space-y-3">
                  {/* Achievement Emblem */}
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-amber-400 via-purple-600 to-indigo-500 p-0.5 shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                    <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center text-amber-400">
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-base text-slate-100 group-hover:text-amber-300 transition-colors">
                    {cert.title || cert.name}
                  </h3>

                  <p className="text-xs text-purple-300 font-medium">
                    {cert.issuer || cert.organization || 'Certification Provider'}
                  </p>

                  {(cert.issueDate || cert.date) && (
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
                      {cert.issueDate || cert.date}
                    </span>
                  )}
                </div>

                {/* Link */}
                <div className="pt-3 border-t border-slate-800/80">
                  {cert.credentialUrl || cert.url ? (
                    <a
                      href={cert.credentialUrl || cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors"
                    >
                      <HiCheckCircle className="w-4 h-4" />
                      <span>View Credential</span>
                      <HiExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center justify-center gap-1">
                      <HiCheckCircle className="w-3.5 h-3.5" />
                      <span>Verified Achievement</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function getFallbackCertificates() {
  return [
    {
      title: 'Full Stack Web Development',
      issuer: 'Meta / Coursera',
      issueDate: 'Jan 2023',
      credentialUrl: '#'
    },
    {
      title: 'JavaScript Algorithms',
      issuer: 'freeCodeCamp',
      issueDate: 'Mar 2023',
      credentialUrl: '#'
    },
    {
      title: 'Node.js Developer Certification',
      issuer: 'HackerRank',
      issueDate: 'Jul 2023',
      credentialUrl: '#'
    },
    {
      title: 'MongoDB Basics & Aggregation',
      issuer: 'MongoDB University',
      issueDate: 'Nov 2023',
      credentialUrl: '#'
    }
  ];
}
