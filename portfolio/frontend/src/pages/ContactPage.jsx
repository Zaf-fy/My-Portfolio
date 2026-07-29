import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchProfile, fetchSettings } from '../services/api';
import { ContactForm } from '../components/contact/ContactForm';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import { HiMail, HiPhone, HiLocationMarker, HiCheckCircle } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';

export const ContactPage = () => {
  const { data: profile, loading: pLoading, error: pError } = useFetch(fetchProfile);
  const { data: settings } = useFetch(fetchSettings);

  if (pLoading) return <PageLoader />;

  const socialLinks = profile?.socialLinks || settings?.socialLinks || {};

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
          Get In Touch
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text">
          Let's Work Together
        </h1>
        <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
          Have a project inquiry, contract opportunity, or engineering questions? Send me a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact Details & Social Sidebar */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-lg space-y-6">
            <h3 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
              Direct Contact Details
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-accent-primary/10 text-accent-primary">
                  <HiMail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold text-light-muted dark:text-dark-muted">Email</span>
                  <p className="text-sm font-bold text-light-text dark:text-dark-text">
                    {profile?.email || 'mushrafmohamed.dev@gmail.com'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-accent-primary/10 text-accent-primary">
                  <HiPhone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold text-light-muted dark:text-dark-muted">Phone</span>
                  <p className="text-sm font-bold text-light-text dark:text-dark-text">
                    {profile?.phone || '+94 77 123 4567'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-accent-primary/10 text-accent-primary">
                  <HiLocationMarker className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold text-light-muted dark:text-dark-muted">Location</span>
                  <p className="text-sm font-bold text-light-text dark:text-dark-text">
                    {profile?.location || 'Colombo, Sri Lanka'}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-light-border/60 dark:border-dark-border/60">
              <span className="text-xs uppercase font-semibold text-light-muted dark:text-dark-muted block mb-3">
                Social Networks
              </span>
              <div className="flex gap-3">
                {socialLinks.github && (
                  <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all">
                    <FaGithub className="w-5 h-5" />
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all">
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                )}
                {socialLinks.twitter && (
                  <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all">
                    <FaTwitter className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

      </div>

    </div>
  );
};
