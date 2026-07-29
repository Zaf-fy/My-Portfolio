import React from 'react';
import { TemplateStatusBadge } from './TemplateStatusBadge';
import { HiEye, HiSave, HiCheckCircle, HiTerminal, HiTemplate } from 'react-icons/hi';

export const HomepageTemplateCard = ({
  template,
  isActive,
  isDraft,
  onPreview,
  onSaveDraft,
  onPublish,
  canPublish,
  canEdit
}) => {
  const isTerminal = template.id === 'terminal';
  const Icon = isTerminal ? HiTerminal : HiTemplate;

  return (
    <div className={`relative rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between p-6 ${
      isActive
        ? 'border-emerald-500/50 bg-slate-900/90 shadow-xl shadow-emerald-500/10'
        : isDraft
        ? 'border-yellow-500/50 bg-slate-900/80 shadow-lg shadow-yellow-500/10'
        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
    }`}>
      <div className="space-y-4">
        {/* Header & Badges */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`p-2.5 rounded-xl ${isTerminal ? 'bg-cyan-500/10 text-cyan-400' : 'bg-purple-500/10 text-purple-400'}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-white">{template.name}</h3>
              <p className="text-xs text-slate-400">{template.description}</p>
            </div>
          </div>

          <TemplateStatusBadge status={isActive ? 'active' : (isDraft ? 'draft' : 'available')} />
        </div>

        {/* Visual Preview Thumbnail Box */}
        <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex flex-col items-center justify-center p-4 text-center group">
          {template.id === 'astral' ? (
            <div className="w-full h-full p-4 rounded-xl bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 border border-amber-500/40 flex flex-col justify-between text-left text-xs text-slate-200 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-amber-500/30 pb-2">
                <span className="font-bold text-amber-300 flex items-center gap-1">✦ Astral Realm</span>
                <span className="text-[9px] text-purple-300 font-mono bg-purple-900/60 px-2 py-0.5 rounded-full border border-purple-500/30">RPG FANTASY</span>
              </div>
              <div className="space-y-1">
                <p className="font-extrabold text-white text-sm">Celestial Portal Hero</p>
                <p className="text-[10px] text-amber-400 font-mono">Adventurer Profile Loaded</p>
              </div>
              <div className="text-[10px] text-slate-400">
                Elemental Ability Wheel, Quests & Achievement Cards.
              </div>
            </div>
          ) : isTerminal ? (
            <div className="w-full h-full p-4 rounded-xl bg-slate-900 border border-cyan-500/30 flex flex-col justify-between font-mono text-[11px] text-cyan-400">
              <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-slate-500 text-[9px] ml-1">dev@terminal:~</span>
              </div>
              <div className="text-left space-y-1 text-slate-300">
                <p className="text-emerald-400">$ ./start_developer_workspace.sh</p>
                <p className="text-slate-400 text-[10px]">Loading futuristic terminal interface...</p>
              </div>
              <div className="text-xs font-bold text-cyan-400 tracking-wider text-right">
                [TERMINAL_ACTIVE]
              </div>
            </div>
          ) : (
            <div className="w-full h-full p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between text-left text-xs text-slate-300">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-white">Classic Portfolio</span>
                <span className="text-[10px] text-purple-400 font-semibold uppercase">Clean Design</span>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white">Mushraf Mohamed</p>
                <p className="text-[11px] text-slate-400">Full-Stack Web Developer</p>
              </div>
              <div className="text-[10px] text-slate-500">
                Preserves original hero, skills grid, projects cards, and CTA sections.
              </div>
            </div>
          )}

          {/* Quick Hover Preview Button */}
          <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
              onClick={() => onPreview(template.id)}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg"
            >
              <HiEye className="w-4 h-4" />
              <span>Launch Live Preview</span>
            </button>
          </div>
        </div>
      </div>

      {/* Action Toolbar Buttons */}
      <div className="flex items-center gap-2 pt-4 border-t border-slate-800/80 mt-4">
        <button
          onClick={() => onPreview(template.id)}
          className="flex-1 py-2.5 px-3 rounded-xl border border-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors"
        >
          <HiEye className="w-4 h-4 text-cyan-400" />
          <span>Preview</span>
        </button>

        {canEdit && !isActive && (
          <button
            onClick={() => onSaveDraft(template.id)}
            disabled={isDraft}
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
              isDraft
                ? 'border-yellow-500/40 text-yellow-400 bg-yellow-500/10 cursor-default'
                : 'border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <HiSave className="w-4 h-4 text-yellow-400" />
            <span>{isDraft ? 'Draft Saved' : 'Save Draft'}</span>
          </button>
        )}

        {canPublish && (
          <button
            onClick={() => onPublish(template.id)}
            disabled={isActive}
            className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md ${
              isActive
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-cyan-500/20'
            }`}
          >
            <HiCheckCircle className="w-4 h-4" />
            <span>{isActive ? 'Published' : 'Publish'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
