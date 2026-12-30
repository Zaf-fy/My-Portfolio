import React from 'react';
import { getResolvedAstralCharacterImage } from './AstralCharacter';
import { AstralSectionBackground } from './AstralSectionBackground';
import { AstralRegionTitle } from './AstralRegionTitle';
import { HiCode, HiLightningBolt, HiAcademicCap, HiUserGroup, HiLocationMarker } from 'react-icons/hi';
import { GiCrystalCluster, GiSpellBook } from 'react-icons/gi';

/**
 * Vertical Ornamental Fantasy Portrait Frame for Astral About Section.
 * Contains the character image strictly inside the circular portal with gold/violet frame.
 */
export const AstralAboutPortrait = ({ profile }) => {
  const imageUrl = getResolvedAstralCharacterImage(profile);

  return (
    <div className="astral-about-portrait">
      {/* 1. Soft Violet Radial Background Aura */}
      <div className="astral-about-portrait__aura" aria-hidden="true" />

      {/* 2. Inner Glowing Circular Portal (Masked image inside circle) */}
      <div className="astral-about-portrait__portal">
        <img
          src={imageUrl}
          alt={profile?.name || 'Astral Portrait'}
          className="astral-about-portrait__image"
          onError={(e) => {
            e.target.src = '/assets/astral-character.jpg';
          }}
        />
        <span className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-amber-300 shadow-md shadow-amber-300 pointer-events-none z-10" />
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-purple-400 shadow-md shadow-purple-400 pointer-events-none z-10" />
      </div>

      {/* 3. Rectangular Gold Fantasy Frame with Angled Corners */}
      <div className="astral-about-portrait__frame" aria-hidden="true">
        <span className="astral-about-portrait__corner astral-about-portrait__corner--tl" />
        <span className="astral-about-portrait__corner astral-about-portrait__corner--tr" />
        <span className="astral-about-portrait__corner astral-about-portrait__corner--bl" />
        <span className="astral-about-portrait__corner astral-about-portrait__corner--br" />
      </div>

      {/* 4. Top Pointed Crest */}
      <div className="astral-about-portrait__top-crest" aria-hidden="true">
        <span className="w-3.5 h-3.5 rotate-45 bg-gradient-to-tr from-amber-400 to-purple-500 border border-amber-300 shadow-md shadow-amber-500/50 block" />
      </div>

      {/* 5. Bottom Diamond Crystal Emblem */}
      <div className="astral-about-portrait__bottom-crystal" aria-hidden="true">
        <span className="w-6 h-6 rotate-45 bg-gradient-to-tr from-amber-400 via-purple-600 to-indigo-500 border-2 border-amber-300 shadow-lg shadow-amber-500/60 block" />
      </div>

      {/* 6. Star Particles */}
      <div className="astral-about-portrait__particles" aria-hidden="true" />
    </div>
  );
};

export const AstralAbout = ({ profile, backgroundConfig, arrivalState = 'settled' }) => {
  const bio = profile?.fullBio || profile?.shortBio || profile?.bio || 'I am a passionate Full-Stack Developer who loves crafting beautiful, functional, and scalable web applications. My journey in tech started with curiosity and transformed into a lifelong adventure of learning and building.';

  const qualities = [
    {
      title: 'Clean Architecture',
      description: 'Building structured, scalable, and maintainable web solutions.',
      icon: HiCode,
      color: 'from-amber-500 to-amber-600'
    },
    {
      title: 'High Performance',
      description: 'Optimizing render speeds, bundle sizes, and response times.',
      icon: HiLightningBolt,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Continuous Mastery',
      description: 'Constantly learning new languages, tools, and methodologies.',
      icon: HiAcademicCap,
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'User-Centric Focus',
      description: 'Designing intuitive, engaging, and modern visual experiences.',
      icon: HiUserGroup,
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <AstralSectionBackground section="about" config={backgroundConfig}>
      <div id="about" className={`astral-about-section astral-region astral-region--${arrivalState} py-24 relative overflow-hidden`}>
        <div className="astral-about__inner relative z-10 space-y-12">
          
          {/* Reusable Region Title Component */}
          <AstralRegionTitle
            badgeIcon={GiSpellBook}
            badgeText="The Adventurer"
            titlePrefix="About"
            titleHighlight="Me"
            arrivalState={arrivalState}
          />

          <div className="astral-about__grid w-full">
            {/* Left Column: Framed Fantasy Portrait */}
            <div className="astral-about__portrait-column flex flex-col items-center justify-center" data-astral-arrival="primary">
              <AstralAboutPortrait profile={profile} />

              <div className="astral-about__identity text-center pt-4 space-y-1">
                <h3 className="font-display font-bold text-2xl text-slate-100">{profile?.name || 'Mushraf Mohamed'}</h3>
                <p className="text-xs text-amber-400 font-mono font-semibold">{profile?.professionalTitles?.[0] || profile?.headline || 'Full-Stack Software Engineer'}</p>
                {profile?.location && (
                  <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1 pt-0.5">
                    <HiLocationMarker className="w-3.5 h-3.5 text-amber-400" />
                    <span>{profile.location}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Biography & Quality Cards */}
            <div className="astral-about__content-column space-y-6">
              {/* Translucent Glass Biography Panel */}
              <div className="astral-about__biography p-6 sm:p-8 rounded-3xl space-y-4" data-astral-arrival="panel">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-100 flex items-center gap-2.5">
                  <GiCrystalCluster className="w-6 h-6 text-amber-400" />
                  <span>Biography</span>
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                  {bio}
                </p>
              </div>

              {/* Quality Cards Grid */}
              <div className="astral-about__qualities grid grid-cols-1 sm:grid-cols-2 gap-4">
                {qualities.map((q, idx) => {
                  const Icon = q.icon;
                  return (
                    <div
                      key={idx}
                      className="astral-about__quality-card p-5 rounded-2xl space-y-2 border border-purple-500/20 hover:border-amber-400/60 transition-all"
                      data-astral-arrival="card"
                      data-astral-order={idx + 1}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${q.color} text-white shadow-md`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="font-bold text-sm sm:text-base text-slate-100">{q.title}</h4>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed pl-1">
                        {q.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </AstralSectionBackground>
  );
};
