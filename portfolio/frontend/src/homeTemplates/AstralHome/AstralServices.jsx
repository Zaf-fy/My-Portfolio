import React from 'react';
import { GiCrystalWand, GiOrbital, GiLightningArc, GiCube, GiFairy, GiRocketFlight } from 'react-icons/gi';
import { HiSparkles } from 'react-icons/hi';

export const AstralServices = ({ services = [] }) => {
  const displayServices = services.length > 0 ? services : getFallbackServices();

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-900/40 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <GiCrystalWand className="w-4 h-4 text-amber-400" />
            <span>Specialised Offerings</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-100 tracking-tight">
            Developer <span className="astral-heading-gradient">Services</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((srv, idx) => {
            const Icon = getServiceIcon(idx);
            return (
              <div
                key={srv._id || idx}
                className="astral-glass-card p-6 rounded-3xl border border-slate-800 hover:border-amber-400 transition-all duration-300 space-y-4 group relative"
              >
                {/* Symbol & Title */}
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-400 to-purple-600 text-slate-950 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-amber-300 transition-colors">
                      {srv.title || srv.name}
                    </h3>
                    <span className="text-[10px] font-mono text-purple-400 uppercase">Service Chapter</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {srv.description || 'Professional software engineering services tailored to modern web and business requirements.'}
                </p>

                {/* Tech tags */}
                {srv.technologies && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                    {(Array.isArray(srv.technologies) ? srv.technologies : [srv.technologies]).map((t, i) => (
                      <span key={i} className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-slate-900 text-amber-300 border border-slate-800">
                        {typeof t === 'object' ? t.name : t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function getServiceIcon(index) {
  const icons = [GiOrbital, GiLightningArc, GiCube, GiFairy, GiRocketFlight, GiCrystalWand];
  return icons[index % icons.length];
}

function getFallbackServices() {
  return [
    {
      title: 'Full-Stack Development',
      description: 'End-to-end web application development using React, Node.js, Express, and MongoDB.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express']
    },
    {
      title: 'Frontend Development',
      description: 'Building responsive, interactive user interfaces with rich CSS animations and modern state management.',
      technologies: ['React', 'Tailwind CSS', 'Vite', 'JavaScript']
    },
    {
      title: 'REST API Development',
      description: 'Architecting secure, performant RESTful endpoints, JWT authentication, and database integrations.',
      technologies: ['Node.js', 'Express', 'JWT', 'REST API']
    },
    {
      title: 'MongoDB Database Design',
      description: 'Designing optimized MongoDB schemas, indexing strategies, and Cloud Atlas deployments.',
      technologies: ['MongoDB', 'Mongoose', 'Atlas Cloud']
    },
    {
      title: 'Responsive UI/UX Design',
      description: 'Designing pixel-perfect layouts optimized across desktop, tablet, and mobile browsers.',
      technologies: ['HTML5', 'CSS3', 'Glassmorphism', 'Responsive']
    },
    {
      title: 'Deployment & Maintenance',
      description: 'Deploying cloud applications to production platforms with SSL, monitoring, and updates.',
      technologies: ['Vercel', 'Render', 'Git', 'CI/CD']
    }
  ];
}
