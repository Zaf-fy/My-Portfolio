import React, { useState } from 'react';
import { GiFlame, GiWaterDrop, GiLightningStorm, GiWindHole, GiRock, GiShieldReflect } from 'react-icons/gi';
import { FaSnowflake } from 'react-icons/fa';
import { HiCheckCircle, HiSparkles } from 'react-icons/hi';

export const AstralAbilities = ({ skills = [] }) => {
  const categories = [
    { id: 'frontend', name: 'Frontend', element: 'Flame', icon: GiFlame, color: 'text-orange-400 border-orange-500/50 bg-orange-500/10' },
    { id: 'backend', name: 'Backend', element: 'Tide', icon: GiWaterDrop, color: 'text-blue-400 border-blue-500/50 bg-blue-500/10' },
    { id: 'database', name: 'Database', element: 'Spark', icon: GiLightningStorm, color: 'text-purple-400 border-purple-500/50 bg-purple-500/10' },
    { id: 'deployment', name: 'Deployment', element: 'Wind', icon: GiWindHole, color: 'text-teal-400 border-teal-500/50 bg-teal-500/10' },
    { id: 'tools', name: 'Tools', element: 'Stone', icon: GiRock, color: 'text-amber-400 border-amber-500/50 bg-amber-500/10' },
    { id: 'design', name: 'Design', element: 'Frost', icon: FaSnowflake, color: 'text-cyan-400 border-cyan-500/50 bg-cyan-500/10' }
  ];

  const [activeCategory, setActiveCategory] = useState('frontend');

  // Filter skills based on selected category or fallback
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
    <section id="abilities" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <GiShieldReflect className="w-4 h-4 text-amber-400" />
            <span>My Technical Expertise</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight">
            Elemental <span className="astral-heading-gradient">Abilities</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive Ability Wheel */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            {/* Desktop Circular Wheel */}
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-500/30 astral-spin-slow" />
              <div className="absolute inset-8 rounded-full border border-purple-500/30 astral-spin-reverse-slow" />

              {/* Centre Hub */}
              <div className="relative z-20 w-32 h-32 rounded-full astral-glass-panel border-2 border-amber-400 flex flex-col items-center justify-center text-center p-2 shadow-2xl shadow-purple-950">
                <HiSparkles className="w-6 h-6 text-amber-400 animate-pulse mb-1" />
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
                const radius = 135; // radius in px
                const x = Math.round(radius * Math.cos(angle));
                const y = Math.round(radius * Math.sin(angle));

                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    className={`absolute z-30 w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-xs font-bold transition-all duration-300 shadow-xl ${
                      isActive
                        ? 'bg-gradient-to-tr from-amber-400 to-purple-600 text-slate-950 scale-125 border-2 border-amber-300 shadow-amber-500/50'
                        : 'bg-slate-900/90 text-slate-300 border border-slate-700 hover:border-amber-400 hover:scale-110'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-[10px] font-mono leading-none">{cat.element}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Category Selector Tabs */}
            <div className="flex md:hidden flex-wrap justify-center gap-2 pt-6">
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

          {/* Right: Skills Details Panel */}
          <div className="lg:col-span-6">
            <div className="astral-glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  {React.createElement(currentCategoryObj.icon, { className: 'w-7 h-7 text-amber-400' })}
                  <div>
                    <h3 className="font-display font-bold text-2xl text-slate-100">{currentCategoryObj.name} Affinity</h3>
                    <p className="text-xs text-amber-400 font-mono">Element: {currentCategoryObj.element}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-purple-900/40 text-purple-300 border border-purple-500/30">
                  {activeSkills.length} Abilities
                </span>
              </div>

              {/* Progress Bars List */}
              <div className="space-y-4">
                {activeSkills.map((sk, idx) => {
                  const level = sk.proficiency || sk.level || sk.percentage || (85 - idx * 4);
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-slate-200 flex items-center gap-2">
                          <HiCheckCircle className="w-4 h-4 text-amber-400" />
                          <span>{sk.name || sk.title || sk}</span>
                        </span>
                        <span className="text-amber-400 font-mono">{level}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
                        <div
                          className="h-full bg-gradient-to-r from-purple-600 via-indigo-500 to-amber-400 rounded-full transition-all duration-700 shadow-sm"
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
    </section>
  );
};

function getFallbackSkills(category) {
  const map = {
    frontend: [
      { name: 'React.js', proficiency: 95 },
      { name: 'JavaScript (ES6+)', proficiency: 92 },
      { name: 'Tailwind CSS / HTML5', proficiency: 90 },
      { name: 'Vite / Next.js', proficiency: 85 }
    ],
    backend: [
      { name: 'Node.js', proficiency: 92 },
      { name: 'Express.js', proficiency: 90 },
      { name: 'RESTful API Architecture', proficiency: 95 },
      { name: 'Authentication & JWT', proficiency: 88 }
    ],
    database: [
      { name: 'MongoDB / Mongoose', proficiency: 90 },
      { name: 'MongoDB Atlas Cloud', proficiency: 88 },
      { name: 'Database Indexing & Queries', proficiency: 85 }
    ],
    deployment: [
      { name: 'Vercel / Cloudflare', proficiency: 90 },
      { name: 'Render / Railway', proficiency: 88 },
      { name: 'CI/CD Pipelines & Git', proficiency: 85 }
    ],
    tools: [
      { name: 'Git & GitHub Workflow', proficiency: 95 },
      { name: 'Postman / API Testing', proficiency: 90 },
      { name: 'VS Code & Dev Tools', proficiency: 92 }
    ],
    design: [
      { name: 'Responsive Web UI', proficiency: 92 },
      { name: 'Glassmorphism & CSS Animations', proficiency: 90 },
      { name: 'Figma UI Layouts', proficiency: 82 }
    ]
  };
  return map[category] || map.frontend;
}
