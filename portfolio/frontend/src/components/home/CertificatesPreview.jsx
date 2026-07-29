import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiExternalLink, HiBadgeCheck, HiArrowRight, HiX } from 'react-icons/hi';
import { ImageFallback } from '../common/ImageFallback';
import { formatDate } from '../../utils/formatters';

export const CertificatesPreview = ({ certificates }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const displayCerts = certificates?.slice(0, 3) || [];

  return (
    <section className="py-20 bg-light-surface/40 dark:bg-dark-surface/40 border-t border-light-border/60 dark:border-dark-border/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
              Verified Credentials
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-light-text dark:text-dark-text mt-1">
              Certificates & Achievements
            </h2>
          </div>
          <Link
            to="/certificates"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary hover:underline"
          >
            View All Credentials
            <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayCerts.map((cert) => (
            <div
              key={cert._id || cert.credentialId}
              className="rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div
                className="relative h-44 overflow-hidden cursor-pointer bg-slate-900"
                onClick={() => setSelectedImage(cert.certificateImage?.url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80')}
              >
                <ImageFallback
                  src={cert.certificateImage?.url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80'}
                  alt={cert.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                  Click to Expand Preview
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 text-accent-primary text-xs font-semibold mb-1">
                    <HiBadgeCheck className="w-4 h-4" />
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-light-text dark:text-dark-text leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <div className="pt-3 border-t border-light-border/60 dark:border-dark-border/60 flex items-center justify-between text-xs text-light-muted dark:text-dark-muted">
                  <span>Issued: {formatDate(cert.issueDate)}</span>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-accent-primary hover:underline"
                    >
                      Verify <HiExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal for Certificate Preview */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl p-2">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
            >
              <HiX className="w-6 h-6" />
            </button>
            <img src={selectedImage} alt="Certificate Large Preview" className="w-full max-h-[80vh] object-contain rounded-xl" />
          </div>
        </div>
      )}
    </section>
  );
};
