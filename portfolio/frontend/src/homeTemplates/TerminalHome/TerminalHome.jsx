import React from 'react';
import { TerminalHero } from './TerminalHero';
import { TerminalStatistics } from './TerminalStatistics';
import { TerminalActivityGrid } from './TerminalActivityGrid';
import { TerminalSkills } from './TerminalSkills';
import { TerminalProjects } from './TerminalProjects';
import { TerminalExperience } from './TerminalExperience';
import { TerminalServices } from './TerminalServices';
import { TerminalCertificates } from './TerminalCertificates';
import { TerminalTestimonials } from './TerminalTestimonials';
import { TerminalContact } from './TerminalContact';
import './terminalHome.css';

export default function TerminalHome({ data }) {
  const { profile, featuredProjects, skills, experiences, services, certificates, testimonials } = data || {};

  return (
    <div className="terminal-home-container terminal-grid-pattern w-full min-h-screen relative overflow-x-hidden pt-24 lg:pt-28 pb-16">
      {/* Background Ambient Radial Glows */}
      <div className="absolute top-[200px] left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[850px] right-1/4 w-[650px] h-[380px] bg-purple-600/15 blur-[150px] rounded-full pointer-events-none" />

      {/* Main Portfolio Layout Layer */}
      <main className="terminal-public-main w-full">
        {/* Decorative Low-Opacity Background System Text Labels */}
        <div className="hidden lg:flex justify-between items-center max-w-[1200px] mx-auto px-4 mb-3 cyber-bg-text">
          <div className="flex items-center gap-4">
            <span>SYSTEM_READY :: OK</span>
            <span>NODE_ENV: PRODUCTION</span>
          </div>
          <div className="flex items-center gap-4">
            <span>DATA_STREAM_CONNECTED</span>
            <span>AUTH_PROFILE_OK</span>
          </div>
        </div>

        {/* 2-Column Balanced Hero Dashboard (1200px max-width) */}
        <TerminalHero profile={profile} skills={skills} projects={featuredProjects} />

        {/* Cyberpunk Statistics Bar */}
        <TerminalStatistics statistics={profile?.statistics} />

        {/* Section Divider Connector */}
        <div className="max-w-[1200px] mx-auto py-2 px-4">
          <div className="cyber-connector-line relative">
            <div className="absolute left-1/4 -top-1 w-2 h-2 rounded-full bg-purple-400/50" />
            <div className="absolute right-1/4 -top-1 w-2 h-2 rounded-full bg-cyan-400/50" />
          </div>
        </div>

        {/* 52-Column Development Activity Contribution Matrix */}
        <TerminalActivityGrid projects={featuredProjects} experiences={experiences} certificates={certificates} />

        {/* Tech Matrix Skills */}
        <TerminalSkills skills={skills} />

        {/* Featured Projects Repository */}
        <TerminalProjects projects={featuredProjects} />

        {/* Experience Log Timeline */}
        <TerminalExperience experiences={experiences} />

        {/* Services & Modules */}
        <TerminalServices services={services} />

        {/* Certificates */}
        <TerminalCertificates certificates={certificates} />

        {/* Testimonials */}
        <TerminalTestimonials testimonials={testimonials} />

        {/* Contact Terminal */}
        <TerminalContact />
      </main>
    </div>
  );
}
