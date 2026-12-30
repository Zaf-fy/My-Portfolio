import React, { useState } from 'react';
import { AstralQuestModal } from './AstralQuestModal';
import { AstralSectionBackground } from './AstralSectionBackground';
import { AstralRegionTitle } from './AstralRegionTitle';
import { HiStar, HiExternalLink, HiEye } from 'react-icons/hi';
import { GiCrossedSwords } from 'react-icons/gi';
import { FaGithub } from 'react-icons/fa';

export const AstralQuests = ({ projects = [], backgroundConfig, arrivalState = 'settled' }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedQuest, setSelectedQuest] = useState(null);

  const filters = ['All', 'Web Apps', 'Full Stack', 'API', 'Tools'];

  const displayProjects = projects.length > 0 ? projects : getFallbackProjects();

  const filteredProjects = displayProjects.filter((p) => {
    if (activeFilter === 'All') return true;
    const category = (p.category || '').toLowerCase();
    const tags = Array.isArray(p.tags) ? p.tags.join(' ').toLowerCase() : '';
    const query = activeFilter.toLowerCase();
    return category.includes(query) || tags.includes(query);
  });

  return (
    <AstralSectionBackground section="projects" config={backgroundConfig}>
      <div id="projects" className={`py-24 relative overflow-hidden astral-quests-scene astral-region astral-region--${arrivalState}`}>
        <div id="quests" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Reusable Region Title Component */}
          <AstralRegionTitle
            badgeIcon={GiCrossedSwords}
            badgeText="Featured Adventures"
            titlePrefix="Quests &"
            titleHighlight="Projects"
            arrivalState={arrivalState}
          />

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2" data-astral-arrival="primary">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === f
                    ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-purple-600 text-slate-950 shadow-lg shadow-amber-500/30 scale-105 border border-amber-300'
                    : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-amber-400/50 hover:text-white backdrop-blur-md'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Quest Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((quest, idx) => {
              const imageUrl = quest.image?.url || quest.featuredImage?.url || (typeof quest.image === 'string' ? quest.image : '') || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';

              return (
                <div
                  key={quest._id || idx}
                  className="astral-glass-card astral-corner-accent rounded-3xl overflow-hidden flex flex-col justify-between group border-2 border-amber-500/30 hover:border-amber-400 transition-all duration-300 shadow-xl"
                  data-astral-arrival="card"
                  data-astral-order={idx + 1}
                >
                  <div>
                    {/* Card Image Header */}
                    <div className="relative h-52 overflow-hidden bg-slate-950">
                      <img
                        src={imageUrl}
                        alt={quest.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-amber-300 border border-amber-500/40 backdrop-blur-md">
                        {quest.category || 'Web Application'}
                      </div>

                      {/* Star Rating Overlay */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1 text-amber-400 bg-slate-950/80 px-2.5 py-1 rounded-full text-xs border border-amber-500/30 backdrop-blur-md">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <HiStar key={i} className="w-3.5 h-3.5" />
                        ))}
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 space-y-3">
                      <h3 className="font-display font-bold text-xl text-slate-100 group-hover:text-amber-300 transition-colors">
                        {quest.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 font-light">
                        {quest.shortDescription || quest.description || 'Full-stack application engineered with scalable architecture.'}
                      </p>

                      {/* Technologies Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {((Array.isArray(quest.technologies) ? quest.technologies : [quest.technologies]) || []).slice(0, 4).map((t, i) => (
                          <span key={i} className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-950/60 text-purple-300 border border-purple-500/30">
                            {typeof t === 'object' ? t.name : t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="p-6 pt-0 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedQuest(quest)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-purple-900/60 hover:bg-purple-900 text-amber-300 font-bold text-xs border border-amber-500/40 transition-colors flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                    >
                      <HiEye className="w-4 h-4 text-amber-400" />
                      <span>View Details</span>
                    </button>

                    {quest.githubUrl && (
                      <a
                        href={quest.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                        title="GitHub Repository"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    )}

                    {quest.liveUrl && (
                      <a
                        href={quest.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold border border-amber-400 transition-colors"
                        title="Live Demo"
                      >
                        <HiExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Quest Details Modal */}
      {selectedQuest && (
        <AstralQuestModal quest={selectedQuest} onClose={() => setSelectedQuest(null)} />
      )}
    </AstralSectionBackground>
  );
};

function getFallbackProjects() {
  return [
    {
      _id: '1',
      title: 'Celestial Portfolio Engine',
      category: 'Web Apps',
      shortDescription: 'Anime fantasy portfolio featuring vector background systems and dynamic image palette extraction.',
      technologies: ['React.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com'
    },
    {
      _id: '2',
      title: 'Cloud Citadel API Gateway',
      category: 'Full Stack',
      shortDescription: 'High-performance API gateway with JWT authorization, rate limiting, and MongoDB Atlas cloud database.',
      technologies: ['Node.js', 'Express', 'MongoDB Atlas', 'JWT'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com'
    },
    {
      _id: '3',
      title: 'Starfall Media Library',
      category: 'Tools',
      shortDescription: 'Cloudinary media asset manager with image transformations and focal point positioning.',
      technologies: ['React.js', 'Cloudinary API', 'Express'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com'
    }
  ];
}
