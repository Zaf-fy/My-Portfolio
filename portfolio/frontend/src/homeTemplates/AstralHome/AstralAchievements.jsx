import React from 'react';
import { AstralSectionBackground } from './AstralSectionBackground';
import { AstralRegionTitle } from './AstralRegionTitle';
import { GiTrophyCup, GiMedal, GiLaurelCrown } from 'react-icons/gi';
import { HiExternalLink, HiCheckCircle } from 'react-icons/hi';

export const AstralAchievements = ({ certificates = [], backgroundConfig, arrivalState = 'settled' }) => {
  const displayCerts = certificates.length > 0 ? certificates : getFallbackCertificates();

  return (
    <AstralSectionBackground section="achievements" config={backgroundConfig}>
      <div id="achievements" className={`py-24 relative overflow-hidden astral-achievements-scene astral-region astral-region--${arrivalState}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Reusable Region Title Component */}
          <AstralRegionTitle
            badgeIcon={GiTrophyCup}
            badgeText="Unlocked Accomplishments"
            titlePrefix="Achievements &"
            titleHighlight="Certificates"
            arrivalState={arrivalState}
          />

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayCerts.map((cert, idx) => {
              const Icon = idx % 2 === 0 ? GiMedal : GiLaurelCrown;
              return (
                <div
                  key={cert._id || idx}
                  className="astral-glass-card p-6 rounded-3xl border-2 border-amber-500/30 hover:border-amber-400 flex flex-col justify-between space-y-5 text-center group relative overflow-hidden shadow-xl"
                  data-astral-arrival="card"
                  data-astral-order={idx + 1}
                >
                  {/* Gold Highlight Flash */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-amber-400/25 to-transparent rounded-bl-full pointer-events-none" />

                  <div className="space-y-3">
                    {/* Achievement Emblem */}
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-400 via-purple-600 to-indigo-500 p-0.5 shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                      <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center text-amber-400">
                        <Icon className="w-8 h-8" />
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-base text-slate-100 group-hover:text-amber-300 transition-colors leading-snug">
                      {cert.title || cert.name}
                    </h3>

                    <p className="text-xs text-purple-300 font-semibold">
                      {cert.issuer || cert.organization || 'Certification Provider'}
                    </p>

                    {(cert.issueDate || cert.date) && (
                      <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-950 text-slate-300 border border-slate-800">
                        {cert.issueDate || cert.date}
                      </span>
                    )}
                  </div>

                  {/* Link Action */}
                  <div className="pt-3 border-t border-slate-800/80">
                    {cert.credentialUrl || cert.url ? (
                      <a
                        href={cert.credentialUrl || cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-900 border border-slate-700 text-amber-400 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-slate-800 hover:border-amber-400 transition-colors shadow-md cursor-pointer"
                      >
                        <HiCheckCircle className="w-4 h-4 text-amber-400" />
                        <span>View Credential</span>
                        <HiExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-emerald-400 font-mono flex items-center justify-center gap-1.5 font-bold">
                        <HiCheckCircle className="w-4 h-4" />
                        <span>Verified Achievement</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AstralSectionBackground>
  );
};

function getFallbackCertificates() {
  return [
    {
      title: 'Full Stack Web Development',
      issuer: 'Meta / Coursera',
      issueDate: 'Jan 2023',
      credentialUrl: 'https://coursera.org'
    },
    {
      title: 'JavaScript Algorithms & Data Structures',
      issuer: 'freeCodeCamp',
      issueDate: 'Mar 2023',
      credentialUrl: 'https://freecodecamp.org'
    },
    {
      title: 'Node.js Application Developer',
      issuer: 'HackerRank',
      issueDate: 'May 2023',
      credentialUrl: 'https://hackerrank.com'
    },
    {
      title: 'MongoDB Basics Certification',
      issuer: 'MongoDB University',
      issueDate: 'Aug 2023',
      credentialUrl: 'https://university.mongodb.com'
    }
  ];
}
