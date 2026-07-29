import React from 'react';

export const AstralCharacter = ({ profile, size = 'hero' }) => {
  const imageUrl =
    profile?.astralCharacterImage?.url ||
    (typeof profile?.astralCharacterImage === 'string' ? profile.astralCharacterImage : '') ||
    profile?.profileImage?.url ||
    (typeof profile?.profileImage === 'string' ? profile.profileImage : '') ||
    '/assets/astral-character.jpg';

  const focalX = profile?.astralCharacterFocalX ?? 50;
  const focalY = profile?.astralCharacterFocalY ?? 45;
  const scale = profile?.astralCharacterScale ?? 1;

  if (size === 'compact') {
    return (
      <div className="relative w-44 h-44 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
        {/* Outer Rotating Ring */}
        <div className="absolute inset-0 rounded-full border border-amber-500/40 border-dashed astral-spin-slow" />
        <div className="absolute inset-2 rounded-full border border-purple-500/30 astral-spin-reverse-slow" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-t from-purple-900/40 via-transparent to-amber-500/20 blur-md astral-aura-pulse" />

        {/* Masked Portrait Container */}
        <div className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-full overflow-hidden border-2 border-amber-400/60 shadow-xl shadow-purple-950/60 bg-slate-950">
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
        </div>
        {/* Crystal emblem bottom */}
        <div className="absolute -bottom-2 w-6 h-6 rotate-45 bg-gradient-to-tr from-amber-400 to-purple-600 border border-amber-300 shadow-md shadow-amber-500/40" />
      </div>
    );
  }

  return (
    <div className="relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] lg:w-[500px] lg:h-[500px] mx-auto flex items-center justify-center">
      {/* Outer Glow Energy */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-900/50 via-indigo-600/30 to-amber-500/30 blur-2xl astral-aura-pulse" />

      {/* Rotating Constellation Outer Ring */}
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-400/40 astral-spin-slow flex items-center justify-center">
        {/* Constellation Nodes */}
        <div className="absolute -top-2 w-3 h-3 rounded-full bg-amber-400 shadow-lg shadow-amber-400" />
        <div className="absolute -bottom-2 w-3 h-3 rounded-full bg-purple-400 shadow-lg shadow-purple-400" />
        <div className="absolute -left-2 w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400" />
        <div className="absolute -right-2 w-3 h-3 rounded-full bg-amber-300 shadow-lg shadow-amber-300" />
      </div>

      {/* Rotating Inner Geometric Ring */}
      <div className="absolute inset-6 sm:inset-8 rounded-full border border-purple-500/40 astral-spin-reverse-slow flex items-center justify-center">
        <div className="w-full h-full rounded-full border border-amber-500/20 rotate-45" />
      </div>

      {/* Floating Crystals */}
      <div className="absolute top-4 left-6 w-5 h-8 bg-gradient-to-b from-cyan-300 to-indigo-600 clip-crystal shadow-lg shadow-cyan-500/30 animate-bounce" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-8 right-6 w-6 h-9 bg-gradient-to-b from-amber-300 to-purple-600 clip-crystal shadow-lg shadow-amber-500/30 animate-bounce" style={{ animationDuration: '5s' }} />
      <div className="absolute top-12 right-8 w-4 h-6 bg-gradient-to-b from-purple-300 to-purple-800 clip-crystal shadow-lg shadow-purple-500/30 animate-bounce" style={{ animationDuration: '3.5s' }} />

      {/* Portal Character Mask */}
      <div className="relative w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[410px] lg:h-[410px] rounded-full overflow-hidden border-4 border-amber-400/80 shadow-2xl shadow-purple-950 bg-slate-950 flex items-center justify-center">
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
          className="astral-character-float transition-all duration-300"
          onError={(e) => {
            e.target.src = '/assets/astral-character.jpg';
          }}
        />

        {/* Soft Vignette Overlay to integrate background */}
        <div className="absolute inset-0 pointer-events-none rounded-full bg-radial-vignette opacity-40" />
      </div>
    </div>
  );
};
