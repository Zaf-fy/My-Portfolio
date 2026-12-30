import React, { useState, useEffect } from 'react';

/**
 * Resolves the appropriate Astral Realm character image.
 * Uses astralCharacterImage if available, falls back to profileImage or /assets/astral-character.jpg
 */
export const getResolvedAstralCharacterImage = (profile) => {
  const astralUrl =
    profile?.astralCharacterImage?.url ||
    (typeof profile?.astralCharacterImage === 'string' ? profile.astralCharacterImage : '');
  
  if (astralUrl && astralUrl.trim() !== '') {
    return astralUrl;
  }

  const profileUrl =
    profile?.profileImage?.url ||
    (typeof profile?.profileImage === 'string' ? profile.profileImage : '');

  if (profileUrl && !profileUrl.includes('cat') && !profileUrl.includes('unsplash')) {
    return profileUrl;
  }

  return '/assets/astral-character.jpg';
};

export const AstralCharacter = ({ profile, size = 'hero', portalSettings = {} }) => {
  const imageUrl = getResolvedAstralCharacterImage(profile);

  const focalX = profile?.astralCharacterFocalX ?? 50;
  const focalY = profile?.astralCharacterFocalY ?? 45;
  const scale = profile?.astralCharacterScale ?? 1;

  // Composite Portrait Configuration
  const compositeEnabled = portalSettings?.astralHeroCompositeEnabled === true;
  const compositeImageUrl = portalSettings?.astralHeroCompositeImageUrl || '';

  const [compositeLoaded, setCompositeLoaded] = useState(false);
  const [compositeFailed, setCompositeFailed] = useState(false);

  useEffect(() => {
    setCompositeLoaded(false);
    setCompositeFailed(false);

    if (!compositeEnabled || !compositeImageUrl) {
      return undefined;
    }

    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (!cancelled) {
        setCompositeLoaded(true);
        setCompositeFailed(false);
      }
    };

    img.onerror = () => {
      if (!cancelled) {
        setCompositeLoaded(false);
        setCompositeFailed(true);
        console.warn('Astral Hero composite image failed to load:', compositeImageUrl);
      }
    };

    img.src = compositeImageUrl;

    return () => {
      cancelled = true;
    };
  }, [compositeEnabled, compositeImageUrl]);

  const shouldRenderComposite = compositeEnabled && Boolean(compositeImageUrl) && compositeLoaded && !compositeFailed;

  // Hero Custom Portal Configuration (Layered Fallback)
  const portalEnabled = portalSettings?.astralHeroPortalEnabled ?? false;
  const portalFrameUrl = portalSettings?.astralHeroPortalFrameUrl || '';
  const portalScale = portalSettings?.astralHeroPortalScale ?? 1.20;
  const portalX = portalSettings?.astralHeroPortalX ?? 50;
  const portalY = portalSettings?.astralHeroPortalY ?? 46;
  const portalOpacity = portalSettings?.astralHeroPortalOpacity ?? 1;
  const portalRotation = portalSettings?.astralHeroPortalRotation ?? 0;
  const portalBlendMode = portalSettings?.astralHeroPortalBlendMode === 'screen' ? 'screen' : 'normal';
  const portalGlowEnabled = portalSettings?.astralHeroPortalGlowEnabled !== false;

  const characterScale = portalSettings?.astralHeroCharacterScale ?? 1.12;
  const characterX = portalSettings?.astralHeroCharacterX ?? 50;
  const characterY = portalSettings?.astralHeroCharacterY ?? 50;

  const [customPortalLoaded, setCustomPortalLoaded] = useState(false);
  const [customPortalFailed, setCustomPortalFailed] = useState(false);

  // Preload layered custom image
  useEffect(() => {
    setCustomPortalLoaded(false);
    setCustomPortalFailed(false);

    if (!portalEnabled || !portalFrameUrl || shouldRenderComposite) {
      return undefined;
    }

    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (!cancelled) {
        setCustomPortalLoaded(true);
        setCustomPortalFailed(false);
      }
    };

    img.onerror = () => {
      if (!cancelled) {
        setCustomPortalLoaded(false);
        setCustomPortalFailed(true);
        console.warn('Astral custom portal image failed to load:', portalFrameUrl);
      }
    };

    img.src = portalFrameUrl;

    return () => {
      cancelled = true;
    };
  }, [portalEnabled, portalFrameUrl, shouldRenderComposite]);

  const shouldRenderCustomPortal = portalEnabled && Boolean(portalFrameUrl) && customPortalLoaded && !customPortalFailed;

  if (size === 'compact') {
    return (
      <div className="relative w-48 h-48 sm:w-60 sm:h-60 mx-auto flex items-center justify-center">
        {/* Outer Rotating Energy Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-amber-400/40 border-dashed astral-spin-slow" />
        <div className="absolute inset-2 rounded-full border border-purple-500/40 astral-spin-reverse-slow" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-900/40 via-indigo-600/20 to-amber-500/30 blur-md astral-aura-pulse" />

        {/* Masked Portrait Container */}
        <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full overflow-hidden border-2 border-amber-400/80 shadow-2xl shadow-purple-950 bg-slate-950 flex items-center justify-center">
          <img
            src={imageUrl}
            alt={profile?.name || 'Astral Character'}
            style={{
              objectFit: 'cover',
              objectPosition: `${focalX}% ${focalY}%`,
              transform: `scale(${scale})`,
              width: '100%',
              height: '100%'
            }}
            className="transition-transform duration-500 hover:scale-105"
            onError={(e) => {
              e.target.src = '/assets/astral-character.jpg';
            }}
          />
          {/* Subtle Vignette */}
          <div className="absolute inset-0 pointer-events-none rounded-full bg-radial-vignette opacity-30" />
        </div>

        {/* Crystal emblem bottom */}
        <div className="absolute -bottom-2 w-7 h-7 rotate-45 bg-gradient-to-tr from-amber-400 to-purple-600 border-2 border-amber-300 shadow-lg shadow-amber-500/50 flex items-center justify-center z-10" />
      </div>
    );
  }

  // Primary Composite Portrait Rendering Mode
  if (shouldRenderComposite) {
    return (
      <div className="astral-hero-composite-container">
        <img
          src={compositeImageUrl}
          alt={profile?.name || 'Astral Hero Portrait'}
          className="astral-hero-composite-image astral-character-float"
          onError={() => setCompositeFailed(true)}
        />
        {/* Floating Crystal Shards (z-index: 6) */}
        <div className="astral-character-portal__crystals" aria-hidden="true">
          <div className="astral-crystal-shard astral-crystal-shard--1" title="Astral Shard" />
          <div className="astral-crystal-shard astral-crystal-shard--2" title="Celestial Shard" />
          <div className="astral-crystal-shard astral-crystal-shard--3" title="Starlight Shard" />
          <div className="astral-crystal-shard astral-crystal-shard--4" title="Solar Shard" />
          <div className="astral-crystal-shard astral-crystal-shard--5" title="Cosmic Shard" />
          <div className="astral-crystal-shard astral-crystal-shard--6" title="Mystic Shard" />
        </div>
      </div>
    );
  }

  // Layered Fallback Portal Mode
  return (
    <div
      className={`astral-character-portal ${
        shouldRenderCustomPortal ? 'astral-hero-portal--custom' : 'astral-hero-portal--fallback'
      } ${portalGlowEnabled ? 'astral-hero-portal--glow' : ''}`}
      style={{
        '--astral-portal-scale': portalScale,
        '--astral-portal-x': `${portalX}%`,
        '--astral-portal-y': `${portalY}%`,
        '--astral-portal-opacity': portalOpacity,
        '--astral-portal-rotation': `${portalRotation}deg`,
        '--astral-character-scale': characterScale,
        '--astral-character-x': `${characterX}%`,
        '--astral-character-y': `${characterY}%`
      }}
    >
      {/* 1. Background Soft Radial Aura (z-index: 1) */}
      <div className="astral-character-portal__aura" aria-hidden="true" />

      {/* 2. Default Rings & Orbits (z-index: 2, hidden/faded when custom ring loads) */}
      <div className="astral-character-portal__outer-orbit" aria-hidden="true">
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-amber-300 shadow-md shadow-amber-300 border border-white" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-purple-400 shadow-md shadow-purple-400 border border-white" />
        <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-300 shadow-md shadow-cyan-300 border border-white" />
        <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-400 shadow-md shadow-amber-400 border border-white" />
      </div>

      <div className="astral-character-portal__gold-ring" aria-hidden="true">
        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-amber-300 border border-slate-900" />
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-amber-300 border border-slate-900" />
        <span className="absolute top-1/2 left-0 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-amber-300 border border-slate-900" />
        <span className="absolute top-1/2 right-0 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-amber-300 border border-slate-900" />
      </div>

      <div className="astral-character-portal__violet-ring" aria-hidden="true" />

      {/* 3. Custom Celestial Hero Portal Frame Overlay (z-index: 3) */}
      {shouldRenderCustomPortal && (
        <img
          src={portalFrameUrl}
          alt=""
          className="astral-hero-portal__custom-frame"
          data-blend-mode={portalBlendMode}
          aria-hidden="true"
        />
      )}

      {/* 4. Constellation Lines & Star Nodes (z-index: 2) */}
      <div className="astral-character-portal__constellation" aria-hidden="true">
        <svg className="w-full h-full opacity-60" viewBox="0 0 100 100" fill="none">
          <circle cx="20" cy="30" r="1.5" fill="#FBBF24" />
          <circle cx="80" cy="25" r="1.5" fill="#C084FC" />
          <circle cx="85" cy="70" r="1.5" fill="#67E8F9" />
          <circle cx="15" cy="75" r="1.5" fill="#FBBF24" />
          <line x1="20" y1="30" x2="35" y2="15" stroke="rgba(251, 191, 36, 0.45)" strokeDasharray="2 2" />
          <line x1="80" y1="25" x2="68" y2="12" stroke="rgba(192, 132, 252, 0.45)" strokeDasharray="2 2" />
          <line x1="85" y1="70" x2="72" y2="82" stroke="rgba(103, 232, 249, 0.45)" strokeDasharray="2 2" />
          <line x1="15" y1="75" x2="28" y2="86" stroke="rgba(251, 191, 36, 0.45)" strokeDasharray="2 2" />
        </svg>
      </div>

      <div className="astral-character-portal__energy-field" aria-hidden="true" />

      {/* 5. Character Portrait Cutout (z-index: 4) */}
      <img
        src={imageUrl}
        alt={profile?.name || 'Astral Character'}
        className="astral-character-portal__character astral-character-float"
        onError={(e) => {
          e.target.src = '/assets/astral-character.jpg';
        }}
      />

      {/* 6. Lower Foreground Energy Ring Arc (z-index: 5) */}
      <div className="astral-character-portal__foreground-ring" aria-hidden="true" />

      {/* 7. Floating Crystal Shards (z-index: 6) */}
      <div className="astral-character-portal__crystals" aria-hidden="true">
        <div className="astral-crystal-shard astral-crystal-shard--1" title="Astral Shard" />
        <div className="astral-crystal-shard astral-crystal-shard--2" title="Celestial Shard" />
        <div className="astral-crystal-shard astral-crystal-shard--3" title="Starlight Shard" />
        <div className="astral-crystal-shard astral-crystal-shard--4" title="Solar Shard" />
        <div className="astral-crystal-shard astral-crystal-shard--5" title="Cosmic Shard" />
        <div className="astral-crystal-shard astral-crystal-shard--6" title="Mystic Shard" />
      </div>

      {/* 8. Star Particles */}
      <div className="astral-character-portal__particles" aria-hidden="true" />
    </div>
  );
};
