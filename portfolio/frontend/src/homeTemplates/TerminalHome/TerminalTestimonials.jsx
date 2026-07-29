import React from 'react';
import { HiChatAlt2, HiStar } from 'react-icons/hi';
import { ImageFallback } from '../../components/common/ImageFallback';

export const TerminalTestimonials = ({ testimonials = [] }) => {
  const approved = Array.isArray(testimonials) ? testimonials.filter((t) => t.isApproved !== false) : [];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      <div className="flex items-center gap-3 mb-6">
        <HiChatAlt2 className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg font-bold text-white tracking-wider uppercase">
          PEER_FEEDBACK :: <span className="text-cyan-400">TESTIMONIALS</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {approved.map((tst, idx) => (
          <div key={tst._id || idx} className="terminal-window-border rounded-2xl p-5 bg-slate-900/60 backdrop-blur-md flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(tst.rating || 5)].map((_, i) => (
                  <HiStar key={i} className="w-4 h-4" />
                ))}
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed">"{tst.content}"</p>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-700">
                <ImageFallback src={tst.avatar?.url} alt={tst.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">{tst.name}</span>
                <span className="text-[10px] text-cyan-400 font-mono block">{tst.role || tst.company}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
