import React, { useState } from 'react';
import { AstralSectionBackground } from './AstralSectionBackground';
import { AstralRegionTitle } from './AstralRegionTitle';
import { GiFlame, GiWaterDrop, GiLightningStorm, GiWindHole, GiRock, GiShieldReflect } from 'react-icons/gi';
import { FaSnowflake } from 'react-icons/fa';
import { HiCheckCircle, HiSparkles } from 'react-icons/hi';

export const AstralAbilities = ({ skills = [], backgroundConfig, arrivalState = 'settled' }) => {
  const categories = [
    { id: 'frontend', name: 'Frontend', element: 'Pyro', icon: GiFlame, color: 'from-orange-500 to-amber-500', glow: 'shadow-orange-500/50' },
    { id: 'backend', name: 'Backend', element: 'Hydro', icon: GiWaterDrop, color: 'from-blue-500 to-cyan-500', glow: 'shadow-blue-500/50' },
    { id: 'database', name: 'Database', element: 'Electro', icon: GiLightningStorm, color: 'from-purple-500 to-indigo-500', glow: 'shadow-purple-500/50' },
    { id: 'deployment', name: 'Deployment', element: 'Anemo', icon: GiWindHole, color: 'from-teal-400 to-emerald-500', glow: 'shadow-teal-500/50' },
    { id: 'tools', name: 'Tools', element: 'Geo', icon: GiRock, color: 'from-amber-500 to-yellow-600', glow: 'shadow-amber-500/50' },
    { id: 'design', name: 'Design', element: 'Frost', icon: FaSnowflake, color: 'from-cyan-400 to-blue-400', glow: 'shadow-cyan-500/50' }
  ];

  const [activeCategory, setActiveCategory] = useState('frontend');

  const getFilteredSkills = () => {
    if (!skills || skills.length === 0) {
      return getFallbackSkills(activeCategory);
    }
    const filtered = skills.filter((s) => {
      const cat = (s.category || '').toLowerCase();
      return cat.includes(activeCategory) || (activeCategory === 'frontend' && ['frontend', 'ui', 'web'].some(k => cat.includes(k)));
    });
    return filtered.length > 0 ? filtered : getFallbackSkills(activeCategory);
  };

  const currentCategoryObj = categories.find((c) => c.id === activeCategory) || categories[0];
  const activeSkills = getFilteredSkills();

  return (
    <AstralSectionBackground section="abilities" config={backgroundConfig}>
      <div id="abilities" className={`py-24 relative overflow-hidden astral-abilities-scene astral-region astral-region--${arrivalState}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Reusable Region Title Component */}
          <AstralRegionTitle
            badgeIcon={GiShieldReflect}
            badgeText="My Technical Expertise"
            titlePrefix="Elemental"
            titleHighlight="Abilities"
            arrivalState={arrivalState}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Interactive Ability Wheel */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center" data-astral-arrival="primary">
              {/* Desktop Circular Wheel */}
              <div className="relative w-80 h-80 sm:w-[420px] sm:h-[420px] flex items-center justify-center">
                {/* Outer Decorative Rings */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-400/40 astral-spin-slow" />
                <div className="absolute inset-10 rounded-full border border-purple-500/40 astral-spin-reverse-slow" />
                <div className="absolute inset-20 rounded-full border border-indigo-500/20" />

                {/* Connecting Lines SVG */}
                <svg className="absolute inset-0 w-full h-full stroke-amber-400/30" strokeWidth="1">
                  {categories.map((_, idx) => {
                    const angle = (idx * (360 / categories.length) - 90) * (Math.PI / 180);
                    const radius = 145;
                    const x2 = Math.round(210 + radius * Math.cos(angle));
                    const y2 = Math.round(210 + radius * Math.sin(angle));
                    return <line key={idx} x1="210" y1="210" x2={x2} y2={y2} strokeDasharray="3,3" />;
                  })}
                </svg>

                {/* Centre Hub */}
                <div className="relative z-20 w-36 h-36 rounded-full astral-glass-panel border-2 border-amber-400 flex flex-col items-center justify-center text-center p-3 shadow-2xl shadow-purple-950">
                  <HiSparkles className="w-7 h-7 text-amber-400 animate-spin-slow mb-1" />
                  <span className="font-display font-extrabold text-xs text-slate-100 uppercase tracking-widest leading-tight">
                    TECHNICAL
                  </span>
                  <span className="font-serif italic text-xs text-amber-400 font-bold">
                    AFFINITY
                  </span>
                </div>

                {/* Orbital Category Nodes */}
                {categories.map((cat, idx) => {
                  const angle = (idx * (360 / categories.length) - 90) * (Math.PI / 180);
                  const radius = 145;
                  const x = Math.round(radius * Math.cos(angle));
                  const y = Math.round(radius * Math.sin(angle));

                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                      className={`absolute z-30 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center text-xs font-bold transition-all duration-300 shadow-xl ${
                        isActive
                          ? `bg-gradient-to-tr ${cat.color} text-slate-950 scale-125 border-2 border-amber-300 ${cat.glow} ring-4 ring-amber-400/30`
                          : 'bg-slate-900/90 text-slate-300 border border-slate-700 hover:border-amber-400 hover:scale-110'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mb-0.5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                      <span className={`text-[10px] font-mono leading-none ${isActive ? 'text-slate-950 font-extrabold' : 'text-slate-300'}`}>{cat.element}</span>
                      <span className={`text-[9px] uppercase font-semibold opacity-80 ${isActive ? 'text-slate-950' : 'text-slate-400'}`}>{cat.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Category Selector Tabs */}
              <div className="flex sm:hidden flex-wrap justify-center gap-2 pt-6">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-amber-400 text-slate-950 shadow-md'
                          : 'bg-slate-900 text-slate-300 border border-slate-800'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Skills Details Panel */}
            <div className="lg:col-span-6" data-astral-arrival="panel">
              <div className="astral-glass-panel p-6 sm:p-8 rounded-3xl space-y-6 border-amber-500/30 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl bg-gradient-to-tr ${currentCategoryObj.color} text-slate-950 shadow-lg`}>
                      {React.createElement(currentCategoryObj.icon, { className: 'w-7 h-7' })}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl text-slate-100">{currentCategoryObj.element} Affinity</h3>
                      <p className="text-xs text-amber-400 font-mono font-semibold">{currentCategoryObj.name} Skill Tree</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-purple-900/50 text-amber-300 border border-amber-500/40 font-bold">
                    {activeSkills.length} Abilities
                  </span>
                </div>

                {/* Progress Bars List */}
                <div className="space-y-5">
                  {activeSkills.map((sk, idx) => {
                    const level = sk.proficiency || sk.level || sk.percentage || (92 - idx * 5);
                    return (
                      <div key={idx} className="space-y-2">
                        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                          <span className="text-slate-100 flex items-center gap-2">
                            <HiCheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>{sk.name || sk.title || sk}</span>
                          </span>
                          <span className="text-amber-400 font-mono font-bold">{level}%</span>
                        </div>
                        <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5 shadow-inner">
                          <div
                            className="h-full bg-gradient-to-r from-purple-600 via-indigo-500 to-amber-400 rounded-full transition-all duration-700 shadow-md"
                            style={{ width: `${Math.min(100, Math.max(10, level))}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </AstralSectionBackground>
  );
};

function getFallbackSkills(category) {
  const map = {
    frontend: [
      { name: 'React.js / Next.js', proficiency: 95 },
      { name: 'JavaScript (ES6+) / TypeScript', proficiency: 92 },
      { name: 'Tailwind CSS / Vanilla CSS', proficiency: 94 },
      { name: 'Vite & Webpack Tooling', proficiency: 88 }
    ],
    backend: [
      { name: 'Node.js Runtime', proficiency: 92 },
      { name: 'Express.js Framework', proficiency: 90 },
      { name: 'RESTful API Architecture', proficiency: 95 },
      { name: 'JWT & OAuth Authentication', proficiency: 88 }
    ],
    database: [
      { name: 'MongoDB / Mongoose ODM', proficiency: 92 },
      { name: 'MongoDB Atlas Cloud', proficiency: 90 },
      { name: 'Database Indexing & Queries', proficiency: 85 }
    ],
    deployment: [
      { name: 'Vercel / Cloudflare Deployments', proficiency: 90 },
      { name: 'Render / Railway Cloud Hosting', proficiency: 88 },
      { name: 'CI/CD Pipelines & Git Workflows', proficiency: 86 }
    ],
    tools: [
      { name: 'Git & GitHub Workflow', proficiency: 95 },
      { name: 'Postman API Testing', proficiency: 92 },
      { name: 'VS Code & DevTools', proficiency: 94 }
    ],
    design: [
      { name: 'Responsive Web UI Design', proficiency: 94 },
      { name: 'Glassmorphism & CSS Animations', proficiency: 92 },
      { name: 'Figma UI Mockups', proficiency: 84 }
    ]
  };
  return map[category] || map.frontend;
}
