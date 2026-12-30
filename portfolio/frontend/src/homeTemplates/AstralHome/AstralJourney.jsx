import React from 'react';
import { AstralSectionBackground } from './AstralSectionBackground';
import { AstralRegionTitle } from './AstralRegionTitle';
import { GiCompass } from 'react-icons/gi';
import { HiBriefcase, HiCalendar } from 'react-icons/hi';

export const AstralJourney = ({ experiences = [], backgroundConfig, arrivalState = 'settled' }) => {
  const displayExperiences = experiences.length > 0 ? experiences : getFallbackExperiences();
  const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

  return (
    <AstralSectionBackground section="journey" config={backgroundConfig}>
      <div id="journey" className={`py-24 relative overflow-hidden astral-journey-scene astral-region astral-region--${arrivalState}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Reusable Region Title Component */}
          <AstralRegionTitle
            badgeIcon={GiCompass}
            badgeText="My Developer Path"
            titlePrefix="Adventure"
            titleHighlight="Journey"
            arrivalState={arrivalState}
          />

          {/* Vertical Timeline Container */}
          <div className="relative pt-6">
            {/* Central Glowing Line */}
            <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-1.5 bg-gradient-to-b from-amber-400 via-purple-600 to-indigo-600 rounded-full shadow-lg shadow-purple-950/80" />

            <div className="space-y-12">
              {displayExperiences.map((exp, idx) => {
                const isEven = idx % 2 === 0;
                const chapterTitle = `CHAPTER ${romanNumerals[idx] || idx + 1}`;

                return (
                  <div
                    key={exp._id || idx}
                    className="relative flex flex-col sm:flex-row items-center"
                    data-astral-arrival="card"
                    data-astral-order={idx + 1}
                  >
                    
                    {/* Glowing Chapter Node Marker */}
                    <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-slate-950 border-2 border-amber-400 flex items-center justify-center text-amber-300 font-serif font-bold text-sm shadow-xl shadow-amber-500/50 ring-4 ring-purple-950/60">
                      <span>{romanNumerals[idx] || idx + 1}</span>
                    </div>

                    {/* Content Card */}
                    <div className={`w-full sm:w-1/2 pl-14 sm:pl-0 ${isEven ? 'sm:pr-14 sm:text-right' : 'sm:pl-14 sm:ml-auto'}`}>
                      <div className="astral-glass-card p-6 sm:p-7 rounded-3xl border-2 border-amber-500/30 space-y-3 relative group hover:border-amber-400 transition-all shadow-xl">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase bg-purple-950/70 border border-amber-500/40 px-3.5 py-1 rounded-full inline-block">
                          {chapterTitle}
                        </span>

                        <h3 className="font-display font-bold text-xl text-slate-100 group-hover:text-amber-300 transition-colors">
                          {exp.role || exp.title || 'Full-Stack Developer'}
                        </h3>

                        <div className={`flex flex-wrap items-center gap-3 text-xs text-purple-300 font-semibold ${isEven ? 'sm:justify-end' : 'sm:justify-start'}`}>
                          <span className="flex items-center gap-1.5">
                            <HiBriefcase className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>{exp.company || 'Tech Company'}</span>
                          </span>
                          {(exp.startDate || exp.period) && (
                            <span className="flex items-center gap-1.5 text-slate-400">
                              <HiCalendar className="w-4 h-4 shrink-0" />
                              <span>{exp.period || `${exp.startDate} - ${exp.endDate || 'Present'}`}</span>
                            </span>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1 font-light">
                          {exp.description || 'Developed scalable web applications, REST APIs, and responsive user interfaces using modern full-stack workflows.'}
                        </p>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AstralSectionBackground>
  );
};

function getFallbackExperiences() {
  return [
    {
      _id: 'j1',
      role: 'Junior Web Developer',
      company: 'Tech Solutions Ltd',
      period: '2021 - 2022',
      description: 'Started my professional journey building web applications and learning core frontend & backend frameworks.'
    },
    {
      _id: 'j2',
      role: 'Frontend Engineer',
      company: 'Digital Studio Inc',
      period: '2022 - 2023',
      description: 'Focused on creating responsive UIs and improving user experiences with modern React ecosystem.'
    },
    {
      _id: 'j3',
      role: 'Full-Stack Software Engineer',
      company: 'Global Product Hub',
      period: '2023 - Present',
      description: 'Architecting end-to-end full-stack applications with React, Express, and MongoDB Atlas.'
    }
  ];
}
