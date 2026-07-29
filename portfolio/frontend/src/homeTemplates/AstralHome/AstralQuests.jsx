import React, { useState } from 'react';
import { AstralQuestModal } from './AstralQuestModal';
import { HiSparkles, HiStar, HiExternalLink, HiEye } from 'react-icons/hi';
import { GiCrossedSwords } from 'react-icons/gi';
import { FaGithub } from 'react-icons/fa';

export const AstralQuests = ({ projects = [] }) => {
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
    <section id="quests" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <GiCrossedSwords className="w-4 h-4 text-amber-400" />
            <span>Featured Adventures</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight">
            Quests & <span className="astral-heading-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeFilter === f
                  ? 'bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 shadow-lg shadow-amber-500/20 scale-105'
                  : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-amber-400/50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Quest Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((quest, idx) => {
            const imageUrl = quest.image?.url || quest.featuredImage?.url || quest.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';

            return (
              <div
                key={quest._id || idx}
                className="astral-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group border border-amber-500/30 hover:border-amber-400 transition-all duration-300"
              >
                <div>
                  {/* Card Image Header */}
                  <div className="relative h-48 overflow-hidden bg-slate-950">
                    <img
                      src={imageUrl}
                      alt={quest.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-mono bg-slate-950/80 text-amber-300 border border-amber-500/40 backdrop-blur-md">
                      {quest.category || 'Web App'}
                    </div>

                    {/* Star Rating Overlay */}
                    <div className="absolute bottom-2 left-3 flex items-center gap-1 text-amber-400 bg-slate-950/70 px-2 py-0.5 rounded-full text-xs">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <HiStar key={i} className="w-3 h-3" />
                      ))}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-display font-bold text-xl text-slate-100 group-hover:text-amber-300 transition-colors">
                      {quest.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {quest.shortDescription || quest.description || 'Full-stack application engineered with scalable architecture.'}
                    </p>

                    {/* Technologies Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {((Array.isArray(quest.technologies) ? quest.technologies : [quest.technologies]) || []).slice(0, 3).map((t, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800">
                          {typeof t === 'object' ? t.name : t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-5 pt-0 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedQuest(quest)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:brightness-110 shadow-md transition-all"
                  >
                    <HiEye className="w-4 h-4 text-amber-300" />
                    <span>View Quest</span>
                  </button>

                  {quest.demoUrl || quest.liveUrl ? (
                    <a
                      href={quest.demoUrl || quest.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-colors"
                      title="Live Demo"
                    >
                      <HiExternalLink className="w-4 h-4" />
                    </a>
                  ) : null}

                  {quest.githubUrl || quest.sourceUrl ? (
                    <a
                      href={quest.githubUrl || quest.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-colors"
                      title="GitHub Repository"
                    >
                      <FaGithub className="w-4 h-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quest Details Modal */}
      {selectedQuest && (
        <AstralQuestModal quest={selectedQuest} onClose={() => setSelectedQuest(null)} />
      )}
    </section>
  );
};

function getFallbackProjects() {
  return [
    {
      _id: 'q1',
      title: 'TaskFlow Pro',
      category: 'Web Apps',
      shortDescription: 'Advanced task management system for productive development teams.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    },
    {
      _id: 'q2',
      title: 'DevConnect',
      category: 'Full Stack',
      shortDescription: 'Developer social network with posts, comments, and real-time connections.',
      technologies: ['MERN Stack', 'Redux', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80'
    },
    {
      _id: 'q3',
      title: 'ShopSphere',
      category: 'Full Stack',
      shortDescription: 'Full-featured e-commerce platform with comprehensive admin management panel.',
      technologies: ['Next.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0a6756595316?auto=format&fit=crop&w=800&q=80'
    }
  ];
}
