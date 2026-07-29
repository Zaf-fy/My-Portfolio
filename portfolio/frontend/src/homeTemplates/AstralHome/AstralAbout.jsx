import React from 'react';
import { AstralCharacter } from './AstralCharacter';
import { HiCode, HiLightningBolt, HiAcademicCap, HiUserGroup, HiLocationMarker, HiMail, HiPhone, HiSparkles } from 'react-icons/hi';
import { GiCrystalCluster, GiSpellBook } from 'react-icons/gi';

export const AstralAbout = ({ profile }) => {
  const bio = profile?.fullBio || profile?.shortBio || profile?.bio || 'I am a passionate Full-Stack Developer who loves crafting beautiful, functional, and scalable web applications. My journey in tech started with curiosity and transformed into a lifelong adventure of learning and building.';

  const qualities = [
    {
      title: 'Clean Code',
      description: 'Writing maintainable, elegant and scalable code bases.',
      icon: HiCode,
      color: 'from-amber-500 to-purple-600'
    },
    {
      title: 'Problem Solver',
      description: 'Turning complex real-world problems into intuitive digital solutions.',
      icon: HiLightningBolt,
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'Quick Learner',
      description: 'Constantly exploring new technology stacks and industry patterns.',
      icon: HiAcademicCap,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Team Player',
      description: 'Collaborating seamlessly with cross-functional product teams.',
      icon: HiUserGroup,
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <GiSpellBook className="w-4 h-4 text-amber-400" />
            <span>The Adventurer</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight">
            About <span className="astral-heading-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Framed Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative p-6 rounded-3xl astral-glass-panel border-amber-500/40 text-center space-y-4 max-w-sm w-full">
              <AstralCharacter profile={profile} size="compact" />
              <div className="pt-2">
                <h3 className="font-display font-bold text-xl text-slate-100">{profile?.name || 'Mushraf Mohamed'}</h3>
                <p className="text-xs text-amber-400 font-mono mt-0.5">{profile?.professionalTitles?.[0] || 'Software Engineer'}</p>
              </div>

              {/* Quick Info Items */}
              <div className="space-y-2 pt-3 border-t border-slate-800 text-xs text-slate-300 text-left">
                {profile?.location && (
                  <div className="flex items-center gap-2">
                    <HiLocationMarker className="w-4 h-4 text-amber-400" />
                    <span>{profile.location}</span>
                  </div>
                )}
                {profile?.email && (
                  <div className="flex items-center gap-2">
                    <HiMail className="w-4 h-4 text-purple-400" />
                    <span className="truncate">{profile.email}</span>
                  </div>
                )}
                {profile?.phone && (
                  <div className="flex items-center gap-2">
                    <HiPhone className="w-4 h-4 text-cyan-400" />
                    <span>{profile.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Biography & Quality Cards */}
          <div className="lg:col-span-7 space-y-8">
            <div className="astral-glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
              <h3 className="font-display font-bold text-2xl text-slate-100 flex items-center gap-2">
                <GiCrystalCluster className="w-6 h-6 text-amber-400" />
                <span>Biography</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                {bio}
              </p>
            </div>

            {/* Quality Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualities.map((q, idx) => {
                const Icon = q.icon;
                return (
                  <div key={idx} className="astral-glass-card p-5 rounded-2xl space-y-2 border border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${q.color} text-white shadow-md`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-bold text-base text-slate-100">{q.title}</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal pl-1">
                      {q.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
