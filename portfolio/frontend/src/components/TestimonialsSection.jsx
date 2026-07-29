import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { HiStar } from 'react-icons/hi';
import { FaQuoteLeft } from 'react-icons/fa';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchApprovedTestimonials = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/public/testimonials`);
        if (res.data?.success) {
          setTestimonials(res.data.data);
        }
      } catch (err) {
        // Fallback demo testimonials if backend endpoint is initializing
      }
    };
    fetchApprovedTestimonials();
  }, []);

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">Client Feedback</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-light-text dark:text-dark-text">
          Client Testimonials & <span className="text-accent-primary">Recommendations</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item) => (
          <div
            key={item._id}
            className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-lg flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <FaQuoteLeft className="w-6 h-6 text-accent-primary/40" />
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <HiStar key={i} className="w-4 h-4" />
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-light-text dark:text-dark-text italic leading-relaxed">
                "{item.message}"
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-light-border/60 dark:border-dark-border/60">
              <div className="w-10 h-10 rounded-full bg-accent-primary text-white font-bold flex items-center justify-center text-xs overflow-hidden flex-shrink-0">
                {item.profileImage?.url ? (
                  <img src={item.profileImage.url} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  item.name?.charAt(0)
                )}
              </div>
              <div>
                <p className="font-bold text-sm text-light-text dark:text-dark-text">{item.name}</p>
                <p className="text-[11px] text-light-muted dark:text-dark-muted">{item.designation} {item.company ? `at ${item.company}` : ''}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
