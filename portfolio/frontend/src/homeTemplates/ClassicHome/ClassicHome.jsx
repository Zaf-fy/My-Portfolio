import React from 'react';
import { ClassicHero } from './ClassicHero';
import { StatsSection } from '../../components/home/StatsSection';
import { ClassicAboutPreview } from './ClassicAboutPreview';
import { ClassicSkillsPreview } from './ClassicSkillsPreview';
import { ClassicProjectsPreview } from './ClassicProjectsPreview';
import { ClassicExperiencePreview } from './ClassicExperiencePreview';
import { ClassicServicesPreview } from './ClassicServicesPreview';
import { ClassicCertificatesPreview } from './ClassicCertificatesPreview';
import { ClassicTestimonialsPreview } from './ClassicTestimonialsPreview';
import { ClassicContactCTA } from './ClassicContactCTA';
import './classicHome.css';

export default function ClassicHome({ data }) {
  const { profile, featuredProjects, skills, experiences, services, certificates, testimonials } = data || {};

  return (
    <div className="classic-home-container w-full">
      <ClassicHero profile={profile} />
      <StatsSection statistics={profile?.statistics} />
      <ClassicAboutPreview profile={profile} />
      <ClassicSkillsPreview skills={skills} />
      <ClassicProjectsPreview projects={featuredProjects} />
      <ClassicExperiencePreview experiences={experiences} />
      <ClassicServicesPreview services={services} />
      <ClassicCertificatesPreview certificates={certificates} />
      <ClassicTestimonialsPreview testimonials={testimonials} />
      <ClassicContactCTA />
    </div>
  );
}
