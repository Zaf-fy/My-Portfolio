import React, { useEffect } from 'react';
import { HiX, HiExternalLink, HiCode, HiSparkles, HiStar } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

export const AstralQuestModal = ({ quest, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!quest) return null;

  const imageUrl = quest.image?.url || quest.featuredImage?.url || quest.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-3xl astral-glass-panel rounded-3xl overflow-hidden border-2 border-amber-500/50 shadow-2xl shadow-purple-950 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-2">
            <HiSparkles className="w-5 h-5 text-amber-400" />
            <h3 className="font-display font-bold text-lg text-slate-100">{quest.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-amber-400 hover:bg-slate-700 transition-colors"
            aria-label="Close Quest Details"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Project Image */}
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <img src={imageUrl} alt={quest.title} className="w-full h-full object-cover" />
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-mono bg-purple-900/80 text-amber-300 border border-amber-500/40">
              {quest.category || 'Full Stack'}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <HiStar key={i} className="w-4 h-4" />
              ))}
              <span className="text-xs text-slate-400 ml-2 font-mono">RANK: S-CLASS QUEST</span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {quest.fullDescription || quest.description || quest.summary || 'A high-performance web application designed with modern UI standards, seamless backend APIs, and efficient database architectures.'}
            </p>

            {/* Tech Tags */}
            {quest.technologies && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(quest.technologies) ? quest.technologies : [quest.technologies]).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900 text-amber-300 border border-slate-700"
                    >
                      {typeof tech === 'object' ? tech.name : tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="p-5 border-t border-slate-800 bg-slate-900/80 flex items-center justify-end gap-3">
          {quest.githubUrl || quest.sourceUrl ? (
            <a
              href={quest.githubUrl || quest.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs hover:text-amber-400 hover:border-amber-400 transition-all flex items-center gap-2"
            >
              <FaGithub className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          ) : null}

          {quest.demoUrl || quest.liveUrl ? (
            <a
              href={quest.demoUrl || quest.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-lg hover:brightness-110 transition-all flex items-center gap-2"
            >
              <span>Live Quest Demo</span>
              <HiExternalLink className="w-4 h-4" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};
