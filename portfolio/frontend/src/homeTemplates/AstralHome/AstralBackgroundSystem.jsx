import React from 'react';

/**
 * Multi-layered global background & environment renderer for Astral Realm template.
 * Renders floating castle islands, celestial moon orb, clouds, starfield, and nebula glooms.
 */
export const AstralBackgroundSystem = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Layer 1: Cosmic Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060810] via-[#0c0d1d] via-[#120f2b] to-[#080b15]" />

      {/* Layer 2: Cosmic Nebulae & Radial Light Blooms */}
      <div className="absolute top-[-5%] left-[20%] w-[800px] h-[800px] rounded-full bg-purple-600/15 blur-[160px]" />
      <div className="absolute top-[25%] right-[-10%] w-[700px] h-[700px] rounded-full bg-indigo-600/15 blur-[150px]" />
      <div className="absolute top-[45%] left-[-10%] w-[650px] h-[650px] rounded-full bg-amber-500/10 blur-[140px]" />
      <div className="absolute top-[65%] right-[10%] w-[750px] h-[750px] rounded-full bg-purple-900/20 blur-[160px]" />
      <div className="absolute bottom-[-5%] left-[30%] w-[850px] h-[850px] rounded-full bg-indigo-700/20 blur-[170px]" />

      {/* Layer 3: Celestial Moon / Cosmic Orb (Hero Upper Right) */}
      <div className="absolute top-12 right-12 sm:top-16 sm:right-24 w-32 h-32 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-amber-200/30 via-purple-300/20 to-indigo-500/10 blur-sm border border-amber-300/30 shadow-[0_0_80px_rgba(245,158,11,0.2)] opacity-80">
        <div className="absolute inset-2 rounded-full border border-purple-400/20 astral-spin-slow opacity-60" />
      </div>

      {/* Layer 4: SVG Vector Floating Islands & Palace Silhouettes (Hero & Global) */}
      <div className="absolute inset-0 opacity-75">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 3200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMin slice"
        >
          {/* HERO LEFT: Large Floating Island with Castle Spires */}
          <g transform="translate(-80, 140) scale(1.1)">
            {/* Island Base Shadow */}
            <path
              d="M 120 420 Q 220 540 360 480 Q 420 440 480 360 Q 380 320 280 320 Q 180 340 120 420 Z"
              fill="url(#islandBaseGradLeft)"
            />
            {/* Castle Towers & Spires */}
            <path
              d="M 200 340 L 200 240 L 220 210 L 240 240 L 240 340 M 260 340 L 260 180 L 285 140 L 310 180 L 310 340 M 330 340 L 330 260 L 345 235 L 360 260 L 360 340"
              stroke="#6b21a8"
              strokeWidth="3"
              fill="#1e1b4b"
              fillOpacity="0.85"
            />
            {/* Glowing Crystal Roots */}
            <path
              d="M 240 460 L 250 510 L 235 470 M 320 475 L 335 530 L 310 480"
              stroke="#fbbf24"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>

          {/* HERO RIGHT: Distant Floating Island Cluster */}
          <g transform="translate(1080, 180) scale(0.9)">
            <path
              d="M 100 360 Q 200 460 340 400 Q 400 360 440 300 Q 320 270 240 270 Q 150 280 100 360 Z"
              fill="url(#islandBaseGradRight)"
            />
            <path
              d="M 180 280 L 180 200 L 200 170 L 220 200 L 220 280 M 250 280 L 250 140 L 275 100 L 300 140 L 300 280"
              stroke="#4c1d95"
              strokeWidth="2"
              fill="#1f1938"
              fillOpacity="0.8"
            />
          </g>

          {/* HERO LOWER HORIZON: Distant Fantasy Skyline Silhouette */}
          <path
            d="M 0 780 L 120 740 L 160 760 L 240 710 L 270 760 L 380 730 L 450 770 L 580 700 L 640 760 L 780 720 L 890 770 L 1020 690 L 1120 750 L 1280 720 L 1440 760 L 1440 850 L 0 850 Z"
            fill="#0b0f1c"
            fillOpacity="0.75"
          />

          {/* ABOUT / MYSTICAL OBSERVATORY: Faint Stone Arch Silhouettes */}
          <g transform="translate(100, 1100)" opacity="0.4">
            <path
              d="M 0 200 C 0 80, 200 80, 200 200 M 300 200 C 300 60, 550 60, 550 200 M 650 200 C 650 90, 850 90, 850 200"
              stroke="#7c3aed"
              strokeWidth="4"
              fill="none"
              strokeDasharray="6 6"
            />
          </g>

          {/* QUESTS / ADVENTURE REALM: Distant Palace Silhouettes */}
          <g transform="translate(200, 2050)" opacity="0.5">
            <path
              d="M 0 300 L 40 240 L 80 300 L 150 210 L 220 300 L 280 250 L 340 300 M 600 300 L 650 220 L 700 300 L 780 180 L 860 300"
              stroke="#fbbf24"
              strokeWidth="2"
              fill="#18132b"
            />
          </g>

          {/* CONTACT / SUMMONING SHRINE: Glowing Crystal Pillars */}
          <g transform="translate(150, 2850)" opacity="0.6">
            <path
              d="M 100 250 L 120 80 L 140 250 Z M 1050 250 L 1070 60 L 1090 250 Z"
              fill="url(#crystalPillarGrad)"
            />
          </g>

          {/* SVG Gradient Definitions */}
          <defs>
            <linearGradient id="islandBaseGradLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2e1065" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#090d16" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="islandBaseGradRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#090d16" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="crystalPillarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#090d16" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Layer 5: Drifting Atmospheric Clouds & Mist */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[20%] left-[-10%] w-[120%] h-48 bg-gradient-to-r from-transparent via-purple-900/30 to-transparent blur-3xl astral-cloud-drift-left" />
        <div className="absolute top-[50%] right-[-10%] w-[120%] h-56 bg-gradient-to-r from-transparent via-indigo-900/30 to-transparent blur-3xl astral-cloud-drift-right" />
        <div className="absolute bottom-[10%] left-[-10%] w-[120%] h-64 bg-gradient-to-r from-transparent via-amber-500/15 to-transparent blur-3xl astral-cloud-drift-left" />
      </div>

      {/* Layer 6: Floating Crystals in Sky */}
      <div className="absolute top-[18%] left-[12%] w-5 h-9 bg-gradient-to-b from-cyan-300 to-indigo-600 clip-crystal shadow-lg shadow-cyan-500/30 animate-bounce" style={{ animationDuration: '6s' }} />
      <div className="absolute top-[35%] right-[15%] w-6 h-10 bg-gradient-to-b from-amber-300 to-purple-600 clip-crystal shadow-lg shadow-amber-500/30 animate-bounce" style={{ animationDuration: '7.5s' }} />
      <div className="absolute top-[60%] left-[8%] w-4 h-7 bg-gradient-to-b from-purple-300 to-purple-800 clip-crystal shadow-lg shadow-purple-500/30 animate-bounce" style={{ animationDuration: '5.5s' }} />
      <div className="absolute top-[82%] right-[10%] w-5 h-9 bg-gradient-to-b from-amber-400 to-indigo-700 clip-crystal shadow-lg shadow-amber-400/30 animate-bounce" style={{ animationDuration: '6.5s' }} />
    </div>
  );
};
