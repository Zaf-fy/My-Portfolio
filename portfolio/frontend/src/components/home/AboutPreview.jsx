import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi';
import { ImageFallback } from '../common/ImageFallback';

export const AboutPreview = ({ profile }) => {
  return (
    <section className="py-20 bg-light-bg dark:bg-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-light-border dark:border-dark-border shadow-xl">
              <ImageFallback
                src={profile?.profileImage?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                alt="About Mushraf Mohamed"
                className="w-full h-96 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="text-xs uppercase tracking-widest font-semibold text-accent-cyan">Location</p>
                  <p className="text-lg font-bold">{profile?.location || 'Colombo, Sri Lanka'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
                About Me
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-light-text dark:text-dark-text mt-1">
                Engineering Dynamic Full-Stack Applications
              </h2>
            </div>

            <p className="text-base text-light-muted dark:text-dark-muted leading-relaxed">
              {profile?.fullBio ||
                'I specialize in building complete web products from interactive React frontends to secure Node.js APIs and optimized MongoDB cloud database collections. My goal is to build software solutions that directly address real-world business challenges.'}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-light-text dark:text-dark-text">
              <li className="flex items-center gap-2">
                <HiCheckCircle className="w-5 h-5 text-accent-primary" />
                MongoDB Atlas Cloud Architecture
              </li>
              <li className="flex items-center gap-2">
                <HiCheckCircle className="w-5 h-5 text-accent-primary" />
                RESTful API Security & Middleware
              </li>
              <li className="flex items-center gap-2">
                <HiCheckCircle className="w-5 h-5 text-accent-primary" />
                Responsive Tailwind CSS & Framer Motion
              </li>
              <li className="flex items-center gap-2">
                <HiCheckCircle className="w-5 h-5 text-accent-primary" />
                Clean Code & Production Readiness
              </li>
            </ul>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-primary text-white font-semibold text-sm hover:bg-accent-primary/90 transition-all shadow-md active:scale-95"
              >
                Learn More About Me
                <HiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
