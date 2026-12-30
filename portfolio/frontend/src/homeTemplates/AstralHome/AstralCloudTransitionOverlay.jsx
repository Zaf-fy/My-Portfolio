import React from 'react';
import { useAstralSectionTransition } from '../../hooks/useAstralSectionTransition';

/**
 * Section accent mappings for the Celestial Cloud Veil glow overlay.
 */
const SECTION_GLOW_MAP = {
  home: 'rgba(168, 85, 247, 0.6)',
  about: 'rgba(245, 158, 11, 0.55)',
  abilities: 'rgba(59, 130, 246, 0.6)',
  projects: 'rgba(192, 132, 252, 0.6)',
  journey: 'rgba(251, 191, 36, 0.55)',
  achievements: 'rgba(147, 51, 234, 0.6)',
  constellation: 'rgba(103, 232, 249, 0.6)',
  contact: 'rgba(236, 72, 153, 0.6)'
};

export const AstralCloudTransitionOverlay = ({ enabled = true }) => {
  const { active, direction, toSection } = useAstralSectionTransition(enabled);

  if (!enabled) return null;

  const sectionGlow = SECTION_GLOW_MAP[toSection] || 'rgba(168, 85, 247, 0.6)';

  return (
    <div
      className={`astral-cloud-transition ${
        active ? 'astral-cloud-transition--active' : ''
      } ${
        direction === 'up' ? 'astral-cloud-transition--up' : 'astral-cloud-transition--down'
      }`}
      style={{
        '--astral-transition-glow': sectionGlow
      }}
      aria-hidden="true"
    >
      {/* Layer 1: Back Indigo Cloud Haze */}
      <div className="astral-cloud-transition__back" />

      {/* Layer 2: Main Left Fantasy Cloud */}
      <div className="astral-cloud-transition__cloud astral-cloud-transition__cloud--left" />

      {/* Layer 3: Main Right Fantasy Cloud */}
      <div className="astral-cloud-transition__cloud astral-cloud-transition__cloud--right" />

      {/* Layer 4: Pale Violet Front Mist */}
      <div className="astral-cloud-transition__mist" />

      {/* Center Astral Emblem & Gold Light Glow */}
      <div className="astral-cloud-transition__centre">
        <span className="astral-cloud-transition__star">✦</span>
      </div>

      {/* Star Particles */}
      <div className="astral-cloud-transition__particles" />
    </div>
  );
};

export default AstralCloudTransitionOverlay;
