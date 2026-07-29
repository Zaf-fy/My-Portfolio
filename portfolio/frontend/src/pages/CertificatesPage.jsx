import React, { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchCertificates } from '../services/api';
import { ImageFallback } from '../components/common/ImageFallback';
import { formatDate } from '../utils/formatters';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import { HiBadgeCheck, HiExternalLink, HiX } from 'react-icons/hi';

export const CertificatesPage = () => {
  const { data: certificates, loading, error, refetch } = useFetch(fetchCertificates);
  const [selectedImage, setSelectedImage] = useState(null);

  if (loading) return <PageLoader />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
          Verified Qualifications
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text">
          Certificates & Credentials
        </h1>
        <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
          Official developer certifications and completed professional coursework.
        </p>
      </div>

      {/* Certificates Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates?.map((cert) => (
          <div
            key={cert._id || cert.credentialId}
            className="rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm hover:border-accent-primary/50 transition-all flex flex-col justify-between overflow-hidden group"
          >
            <div
              className="relative h-52 overflow-hidden cursor-pointer bg-slate-900"
              onClick={() => setSelectedImage(cert.certificateImage?.url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80')}
            >
              <ImageFallback
                src={cert.certificateImage?.url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80'}
                alt={cert.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                Click for Full-Screen Preview
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-1.5 text-accent-primary text-xs font-semibold mb-1">
                  <HiBadgeCheck className="w-4 h-4" />
                  <span>{cert.issuer}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text leading-snug">
                  {cert.title}
                </h3>
                {cert.credentialId && (
                  <p className="text-xs text-light-muted dark:text-dark-muted mt-1 font-mono">
                    ID: {cert.credentialId}
                  </p>
                )}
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
                    Verify Credential <HiExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full-Screen Preview Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl p-2">
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close Lightbox"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
            >
              <HiX className="w-6 h-6" />
            </button>
            <img src={selectedImage} alt="Certificate Full Preview" className="w-full max-h-[80vh] object-contain rounded-xl" />
          </div>
        </div>
      )}

    </div>
  );
};
