import React from 'react';
import { TerminalDetailRow } from './TerminalDetailRow';
import {
  HiUser,
  HiBriefcase,
  HiLocationMarker,
  HiAcademicCap,
  HiCode,
  HiDatabase,
  HiCloud,
  HiSparkles,
  HiCheckCircle,
  HiMail,
  HiChartBar
} from 'react-icons/hi';

export const TerminalDetailsList = ({ profile, skills = [], projectsCount = 0 }) => {
  const {
    name = 'Mushraf Mohamed',
    title = 'Full-Stack Web Developer',
    location = 'Bangalore, India',
    isAvailable = true,
    email,
    education = 'MCA — Computer Applications',
    statistics = {}
  } = profile || {};

  const getSkillsByCategory = (catName) => {
    if (!Array.isArray(skills)) return '';
    const filtered = skills.filter((s) => s.category?.toLowerCase() === catName.toLowerCase() && s.isActive !== false);
    return filtered.slice(0, 3).map((s) => s.name).join(' / ');
  };

  const frontendTech = getSkillsByCategory('frontend') || 'React / Tailwind / Framer';
  const backendTech = getSkillsByCategory('backend') || 'Node.js / Express.js';
  const databaseTech = getSkillsByCategory('database') || 'MongoDB Atlas / PostgreSQL';
  const toolsTech = getSkillsByCategory('tools') || getSkillsByCategory('deployment') || 'Git & GitHub';

  const rows = [
    { label: 'NAME', value: name, icon: HiUser },
    { label: 'ROLE', value: title, icon: HiBriefcase },
    { label: 'LOCATION', value: location, icon: HiLocationMarker },
    { label: 'STATUS', value: isAvailable ? 'Available for work' : 'Busy', icon: HiCheckCircle },
    { label: 'EMAIL', value: email, icon: HiMail, copyable: true },
    { label: 'EDUCATION', value: typeof education === 'object' ? `${education.degree || 'Degree'} - ${education.institution || 'University'}` : String(education), icon: HiAcademicCap },
    { label: 'FRONTEND', value: frontendTech, icon: HiCode },
    { label: 'BACKEND', value: backendTech, icon: HiSparkles },
    { label: 'DATABASE', value: databaseTech, icon: HiDatabase },
    { label: 'DEPLOYMENT', value: toolsTech, icon: HiCloud },
    { label: 'EXPERIENCE', value: statistics.yearsExperience ? `${statistics.yearsExperience} Years` : '3 Years', icon: HiChartBar }
  ].filter((r) => r.value);

  return (
    <div className="space-y-0.5 font-mono text-[10px] h-full flex flex-col justify-between py-0.5">
      <div className="text-[9px] text-slate-500 uppercase tracking-widest pb-1 border-b border-slate-800/80 mb-1 flex items-center justify-between shrink-0">
        <span>PROFILE_DETAILS_MATRIX</span>
        <span className="text-emerald-400 font-bold text-[9px]">LIVE_DATA_SYNC</span>
      </div>

      <div className="space-y-0.5 flex-1 flex flex-col justify-between">
        {rows.map((r, idx) => (
          <TerminalDetailRow
            key={r.label}
            label={r.label}
            value={r.value}
            icon={r.icon}
            index={idx}
            copyable={r.copyable}
          />
        ))}
      </div>

      <div className="pt-1 mt-1 border-t border-slate-800/80 flex items-center justify-between text-[9px] text-slate-500 shrink-0">
        <span>$ cat /sys/identity.log</span>
        <span className="text-cyan-400 font-mono font-bold">100% COMPLETE</span>
      </div>
    </div>
  );
};
