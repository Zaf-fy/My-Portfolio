import React from 'react';

export const AstralRegionTitle = ({
  badgeIcon: BadgeIcon,
  badgeText,
  titlePrefix,
  titleHighlight,
  arrivalState = 'settled'
}) => {
  return (
    <div className={`astral-region-title text-center space-y-3 astral-region-title--${arrivalState}`}>
      {/* Category Badge */}
      {badgeText && (
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-900/50 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest backdrop-blur-md astral-region-title__badge">
          {BadgeIcon && <BadgeIcon className="w-4 h-4 text-amber-400" />}
          <span>{badgeText}</span>
        </div>
      )}

      {/* Main Section Heading */}
      <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight relative inline-block astral-region-title__heading">
        {titlePrefix}{' '}
        {titleHighlight && (
          <span className="astral-heading-gradient">{titleHighlight}</span>
        )}
        <span className="astral-region-title__light-sweep" aria-hidden="true" />
      </h2>

      {/* Glowing Gold Underline */}
      <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent astral-region-title__underline" />
    </div>
  );
};

export default AstralRegionTitle;
