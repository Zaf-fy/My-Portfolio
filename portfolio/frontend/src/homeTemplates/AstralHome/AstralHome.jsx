import React, { useState, useEffect } from 'react';
import './astral.css';
import { extractImageColours } from '../../utils/extractImageColours';
import { AstralParticles } from './AstralParticles';
import { AstralNavbar } from './AstralNavbar';
import { AstralHero } from './AstralHero';
import { AstralAbout } from './AstralAbout';
import { AstralAbilities } from './AstralAbilities';
import { AstralQuests } from './AstralQuests';
import { AstralJourney } from './AstralJourney';
import { AstralServices } from './AstralServices';
import { AstralAchievements } from './AstralAchievements';
import { AstralConstellation } from './AstralConstellation';
import { AstralContact } from './AstralContact';
import { AstralFooter } from './AstralFooter';

export default function AstralHome({ data = {} }) {
  const {
    profile = {},
    projects = [],
    skills = [],
    experiences = [],
    services = [],
    certificates = []
  } = data;

  const [activeSection, setActiveSection] = useState('home');

  const imageUrl =
    profile?.astralCharacterImage?.url ||
    (typeof profile?.astralCharacterImage === 'string' ? profile.astralCharacterImage : '') ||
    profile?.profileImage?.url ||
    '/assets/astral-character.jpg';

  // Dynamic Image Palette Extraction
  useEffect(() => {
    extractImageColours(imageUrl).then((palette) => {
      if (!palette) return;
      const root = document.documentElement;
      root.style.setProperty('--astral-primary', palette.primary);
      root.style.setProperty('--astral-secondary', palette.secondary);
      root.style.setProperty('--astral-accent', palette.accent);
      root.style.setProperty('--astral-glow', palette.glow);
    });
  }, [imageUrl]);

  // Section Intersection Observer for Active Nav Item
  useEffect(() => {
    const sections = ['home', 'about', 'abilities', 'quests', 'journey', 'services', 'achievements', 'constellation', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const particleIntensity = profile?.astralParticleIntensity || 'normal';

  return (
    <div className="astral-realm-container min-h-screen text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Dynamic Star Particles */}
      <AstralParticles intensity={particleIntensity} />

      {/* Navbar */}
      <AstralNavbar activeSection={activeSection} />

      {/* Main Sections */}
      <main>
        <AstralHero
          profile={profile}
          projectsCount={projects.length || 18}
          skillsCount={skills.length || 15}
          certsCount={certificates.length || 6}
        />

        <AstralAbout profile={profile} />

        <AstralAbilities skills={skills} />

        <AstralQuests projects={projects} />

        <AstralJourney experiences={experiences} />

        <AstralServices services={services} />

        <AstralAchievements certificates={certificates} />

        <AstralConstellation profile={profile} />

        <AstralContact profile={profile} />
      </main>

      {/* Footer */}
      <AstralFooter profile={profile} />
    </div>
  );
}
