import React from 'react';
import { GiCompass, GiScrollQuill } from 'react-icons/gi';
import { HiBriefcase, HiCalendar, HiLocationMarker } from 'react-icons/hi';

export const AstralJourney = ({ experiences = [] }) => {
  const displayExperiences = experiences.length > 0 ? experiences : getFallbackExperiences();

  const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <GiCompass className="w-4 h-4 text-amber-400" />
            <span>My Developer Path</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight">
            Adventure <span className="astral-heading-gradient">Journey</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative pt-4">
          {/* Central Glowing Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-amber-400 via-purple-600 to-indigo-600 rounded-full shadow-lg shadow-purple-950" />

          <div className="space-y-12">
            {displayExperiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              const chapterTitle = `CHAPTER ${romanNumerals[idx] || idx + 1}`;

              return (
                <div key={exp._id || idx} className="relative flex flex-col sm:flex-row items-center">
                  
                  {/* Glowing Chapter Node Marker */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 w-10 h-10 rounded-full bg-slate-950 border-2 border-amber-400 flex items-center justify-center text-amber-300 font-serif font-bold text-xs shadow-lg shadow-amber-500/40">
                    <span>{romanNumerals[idx] || idx + 1}</span>
                  </div>

                  {/* Content Card (Left or Right on desktop) */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:ml-auto'}`}>
                    <div className="astral-glass-card p-6 rounded-3xl border border-amber-500/30 space-y-3 relative group hover:border-amber-400 transition-all">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full inline-block">
                        {chapterTitle}
                      </span>

                      <h3 className="font-display font-bold text-xl text-slate-100 group-hover:text-amber-300 transition-colors">
                        {exp.role || exp.title || 'Full-Stack Developer'}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-purple-300 font-semibold justify-start sm:justify-start">
                        <span className="flex items-center gap-1">
                          <HiBriefcase className="w-3.5 h-3.5 text-amber-400" />
                          <span>{exp.company || 'Tech Company'}</span>
                        </span>
                        {(exp.startDate || exp.period) && (
                          <span className="flex items-center gap-1 text-slate-400">
                            <HiCalendar className="w-3.5 h-3.5" />
                            <span>{exp.period || `${exp.startDate} - ${exp.endDate || 'Present'}`}</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed pt-1">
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
    </section>
  );
};

function getFallbackExperiences() {
  return [
    {
      _id: 'j1',
      role: 'Junior Developer',
      company: 'Tech Solutions',
      period: '2021 - 2022',
      description: 'Started my professional journey building web applications and learning core frontend & backend frameworks.'
    },
    {
      _id: 'j2',
      role: 'Frontend Developer',
      company: 'Digital Studio',
      period: '2022 - 2023',
      description: 'Focused on creating responsive UIs and improving user experiences with modern React ecosystem.'
    },
    {
      _id: 'j3',
      role: 'Full-Stack Developer',
      company: 'Cloud Innovations',
      period: '2023 - Present',
      description: 'Working with complete MERN stack, designing REST APIs, MongoDB cloud databases, and scalable web apps.'
    }
  ];
}
