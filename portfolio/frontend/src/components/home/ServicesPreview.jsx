import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi';
import { DynamicIcon } from '../../utils/formatters';
import { TiltCard } from '../animations/TiltCard';

export const ServicesPreview = ({ services }) => {
  const displayServices = services?.slice(0, 4) || [];

  return (
    <section className="py-20 bg-light-bg dark:bg-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
              Solutions & Engineering
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-light-text dark:text-dark-text mt-1">
              Services Offered
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary hover:underline"
          >
            All Services & Pricing Options
            <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayServices.map((service) => (
            <TiltCard key={service._id || service.slug}>
              <div className="h-full p-8 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-accent-primary/10 dark:bg-accent-primary/20 text-accent-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <DynamicIcon iconName={service.icon} className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
                    {service.title}
                  </h3>
                  <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                    {service.shortDescription}
                  </p>
                  {service.features?.length > 0 && (
                    <ul className="space-y-2 pt-2">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs font-medium text-light-text dark:text-dark-text">
                          <HiCheckCircle className="w-4 h-4 text-accent-primary flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-light-border/60 dark:border-dark-border/60">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-primary hover:underline"
                  >
                    Request Consultation
                    <HiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

      </div>
    </section>
  );
};
