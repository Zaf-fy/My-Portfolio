import React from 'react';
import { TerminalIdentityCard } from './TerminalIdentityCard';
import { TerminalPersonalDetailsCard } from './TerminalPersonalDetailsCard';

export const TerminalHero = ({ profile, skills = [], projects = [], canEdit = false, onEditProfile }) => {
  return (
    <section className="relative w-full py-2 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">
      {/* Background Ambient Neon Backdrop Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[280px] h-[180px] bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

      {/* Expanded 2-Column Desktop Grid Layout (310px–340px / 1fr, max-width 1200px, equal height 480px) */}
      <div className="terminal-profile-layout grid grid-cols-1 lg:grid-cols-[minmax(310px,340px)_minmax(0,1fr)] gap-5 items-stretch h-auto lg:h-[480px]">
        {/* Left Portfolio Identity Card */}
        <div className="w-full flex h-full">
          <TerminalIdentityCard
            profile={profile}
            canEdit={canEdit}
            onEditProfile={onEditProfile}
          />
        </div>

        {/* Right Personal Visual Details Card */}
        <div className="w-full flex h-full">
          <TerminalPersonalDetailsCard
            profile={profile}
            skills={skills}
            projectsCount={projects?.length || 18}
          />
        </div>
      </div>

      {/* Subtle Connector Line to Statistics Section */}
      <div className="mt-5 cyber-connector-line relative">
        <div className="absolute left-1/2 -translate-x-1/2 -top-1.5 w-3 h-3 rounded-full border border-cyan-400/50 bg-[#030611]" />
      </div>
    </section>
  );
};
