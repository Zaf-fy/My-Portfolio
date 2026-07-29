import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { fetchServices } from '../services/api';
import { DynamicIcon } from '../utils/formatters';
import { TiltCard } from '../components/animations/TiltCard';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import { HiCheckCircle, HiArrowRight } from 'react-icons/hi';

export const ServicesPage = () => {
  const { data: services, loading, error, refetch } = useFetch(fetchServices);

  if (loading) return <PageLoader />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
          Services Offered
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text">
          Software Engineering Solutions
        </h1>
        <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
          High-performance web development, API security, custom database architectures, and production application deployments.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services?.map((service) => (
          <TiltCard key={service._id || service.slug}>
            <div className="h-full p-8 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-accent-primary/10 dark:bg-accent-primary/20 text-accent-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <DynamicIcon iconName={service.icon} className="w-7 h-7" />
                </div>

                <h3 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
                  {service.title}
                </h3>

                <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                  {service.shortDescription}
                </p>

                {service.features?.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-light-text dark:text-dark-text">
                      Key Deliverables:
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs font-medium text-light-text dark:text-dark-text">
                          <HiCheckCircle className="w-4 h-4 text-accent-primary flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-light-border/60 dark:border-dark-border/60">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-accent-primary/10 hover:bg-accent-primary text-accent-primary hover:text-white font-semibold text-xs transition-all active:scale-95"
                >
                  Book Service Consultation
                  <HiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>

    </div>
  );
};
