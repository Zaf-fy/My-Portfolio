import React, { useState, useEffect } from 'react';
import './astral.css';
import './astralCloudTransition.css';
import './astralRegionArrival.css';
import { extractImageColours } from '../../utils/extractImageColours';
import { DEFAULT_ASTRAL_BACKGROUNDS } from '../../constants/astralBackgroundDefaults';
import { astralBackgroundService } from '../../services/astralBackgroundService';
import { useAstralActiveSection } from '../../hooks/useAstralActiveSection';
import { useAstralRegionArrival } from '../../hooks/useAstralRegionArrival';
import { AstralBackgroundSystem } from './AstralBackgroundSystem';
import { AstralParticles } from './AstralParticles';
import { AstralCloudTransitionOverlay } from './AstralCloudTransitionOverlay';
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
    certificates = [],
    settings = {}
  } = data;

  const portalSettingsFromData = {
    cloudTransitionEnabled: (settings?.astralCloudTransitionEnabled ?? data?.astralCloudTransitionEnabled) !== false,
    astralCloudTransitionEnabled: (settings?.astralCloudTransitionEnabled ?? data?.astralCloudTransitionEnabled) !== false,
    regionArrivalEnabled: (settings?.astralRegionArrivalEnabled ?? data?.astralRegionArrivalEnabled) !== false,
    astralRegionArrivalEnabled: (settings?.astralRegionArrivalEnabled ?? data?.astralRegionArrivalEnabled) !== false,
    astralHeroPortalEnabled: (settings?.astralHeroPortalEnabled ?? data?.astralHeroPortalEnabled) ?? false,
    astralHeroPortalFrameUrl: (settings?.astralHeroPortalFrameUrl ?? data?.astralHeroPortalFrameUrl) || '',
    astralHeroPortalFramePublicId: (settings?.astralHeroPortalFramePublicId ?? data?.astralHeroPortalFramePublicId) || '',
    astralHeroPortalFrameName: (settings?.astralHeroPortalFrameName ?? data?.astralHeroPortalFrameName) || '',
    astralHeroPortalScale: (settings?.astralHeroPortalScale ?? data?.astralHeroPortalScale) ?? 1.04,
    astralHeroPortalX: (settings?.astralHeroPortalX ?? data?.astralHeroPortalX) ?? 50,
    astralHeroPortalY: (settings?.astralHeroPortalY ?? data?.astralHeroPortalY) ?? 47,
    astralHeroPortalOpacity: (settings?.astralHeroPortalOpacity ?? data?.astralHeroPortalOpacity) ?? 0.95,
    astralHeroPortalRotation: (settings?.astralHeroPortalRotation ?? data?.astralHeroPortalRotation) ?? 0,
    astralHeroPortalBlendMode: (settings?.astralHeroPortalBlendMode ?? data?.astralHeroPortalBlendMode) || 'normal',
    astralHeroPortalGlowEnabled: (settings?.astralHeroPortalGlowEnabled ?? data?.astralHeroPortalGlowEnabled) !== false,
    astralHeroCharacterScale: (settings?.astralHeroCharacterScale ?? data?.astralHeroCharacterScale) ?? 1.02,
    astralHeroCharacterX: (settings?.astralHeroCharacterX ?? data?.astralHeroCharacterX) ?? 50,
    astralHeroCharacterY: (settings?.astralHeroCharacterY ?? data?.astralHeroCharacterY) ?? 54,

    // Composite Portrait Settings
    astralHeroCompositeEnabled: (settings?.astralHeroCompositeEnabled ?? data?.astralHeroCompositeEnabled) === true,
    astralHeroCompositeImageUrl: (settings?.astralHeroCompositeImageUrl ?? data?.astralHeroCompositeImageUrl) || ''
  };

  const initialBackgrounds = (data?.astralBackgrounds || settings?.astralBackgrounds)
    ? {
        ...(data?.astralBackgrounds || settings?.astralBackgrounds || {}),
        ...portalSettingsFromData
      }
    : null;

  const [backgrounds, setBackgrounds] = useState(() => ({
    ...DEFAULT_ASTRAL_BACKGROUNDS,
    ...(initialBackgrounds || {})
  }));

  // Shared active section & navigation hook
  const { activeSection, activeNavKey, scrollDirection, navigateToSection } = useAstralActiveSection();

  // Fetch published background configurations
  useEffect(() => {
    astralBackgroundService.getPublicAstralBackgrounds()
      .then((res) => {
        if (res?.success && res?.data) {
          setBackgrounds((prev) => ({
            ...prev,
            ...res.data
          }));
        }
      })
      .catch((err) => {
        console.warn('Could not fetch Astral section backgrounds, using defaults:', err.message);
      });
  }, []);

  const imageUrl =
    profile?.astralCharacterImage?.url ||
    (typeof profile?.astralCharacterImage === 'string' ? profile.astralCharacterImage : '') ||
    profile?.profileImage?.url ||
    '/assets/astral-character.jpg';

  // Dynamic Image Palette Extraction
  const [imageColours, setImageColours] = useState(null);

  useEffect(() => {
    let isSubscribed = true;
    extractImageColours(imageUrl).then((palette) => {
      if (isSubscribed && palette) {
        setImageColours(palette);
      }
    });
    return () => {
      isSubscribed = false;
    };
  }, [imageUrl]);

  // Section Region Arrival entrance animation hook
  const regionArrivalStates = useAstralRegionArrival(activeSection, backgrounds.regionArrivalEnabled !== false);

  const cloudTransitionEnabled = backgrounds.cloudTransitionEnabled !== false;

  return (
    <div
      className="astral-home-root bg-slate-950 text-slate-100 min-h-screen relative overflow-x-hidden selection:bg-purple-600 selection:text-amber-300 font-sans"
      style={{
        '--astral-primary': imageColours?.primary || '#7c3aed',
        '--astral-secondary': imageColours?.secondary || '#3b82f6',
        '--astral-accent': imageColours?.accent || '#f59e0b',
        '--astral-glow': imageColours?.glow || 'rgba(168, 85, 247, 0.4)'
      }}
    >
      {/* Background System */}
      <AstralBackgroundSystem
        activeSection={activeSection}
        backgrounds={backgrounds}
        scrollDirection={scrollDirection}
      />

      {/* Ambient Particle Field Overlay */}
      <AstralParticles />

      {/* Reusable Celestial Cloud Veil Section Transition Overlay */}
      {cloudTransitionEnabled && (
        <AstralCloudTransitionOverlay
          enabled={cloudTransitionEnabled}
          activeSection={activeSection}
          direction={scrollDirection}
        />
      )}

      {/* Navbar */}
      <AstralNavbar
        activeSection={activeNavKey}
        onNavigate={navigateToSection}
      />

      {/* Main Sections */}
      <main className="relative z-10">
        <AstralHero
          profile={profile}
          backgroundConfig={{ ...(backgrounds.hero || {}), ...backgrounds }}
          projectsCount={projects.length || 18}
          skillsCount={skills.length || 15}
          certsCount={certificates.length || 6}
          arrivalState={regionArrivalStates.home?.state || 'settled'}
        />

        <AstralAbout
          profile={profile}
          backgroundConfig={backgrounds.about}
          arrivalState={regionArrivalStates.about?.state || 'settled'}
        />

        <AstralAbilities
          skills={skills}
          backgroundConfig={backgrounds.abilities}
          arrivalState={regionArrivalStates.abilities?.state || 'settled'}
        />

        <AstralQuests
          projects={projects}
          backgroundConfig={backgrounds.projects}
          arrivalState={regionArrivalStates.projects?.state || 'settled'}
        />

        <AstralJourney
          experiences={experiences}
          backgroundConfig={backgrounds.journey}
          arrivalState={regionArrivalStates.journey?.state || 'settled'}
        />

        <AstralServices
          services={services}
          backgroundConfig={backgrounds.hero}
          arrivalState={regionArrivalStates.services?.state || 'settled'}
        />

        <AstralAchievements
          certificates={certificates}
          backgroundConfig={backgrounds.achievements}
          arrivalState={regionArrivalStates.achievements?.state || 'settled'}
        />

        <AstralConstellation
          skills={skills}
          backgroundConfig={backgrounds.constellation}
          arrivalState={regionArrivalStates.constellation?.state || 'settled'}
        />

        <AstralContact
          profile={profile}
          backgroundConfig={backgrounds.contact}
          arrivalState={regionArrivalStates.contact?.state || 'settled'}
        />
      </main>

      {/* Footer */}
      <AstralFooter profile={profile} />
    </div>
  );
}
