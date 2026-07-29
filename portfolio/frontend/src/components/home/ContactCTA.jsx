import React from 'react';
import { Link } from 'react-router-dom';
import { HiMail, HiArrowRight } from 'react-icons/hi';

export const ContactCTA = () => {
  return (
    <section className="py-20 bg-light-bg dark:bg-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-cyan p-8 sm:p-14 text-white text-center sm:text-left shadow-2xl">
          
          {/* Decorative background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider">
                Let's Build Together
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Have a Web Project or Engineering Idea in Mind?
              </h2>
              <p className="text-base sm:text-lg text-white/90 max-w-2xl">
                Whether you need a dynamic React frontend, a secure Node.js REST backend, or cloud database architecture, I am available to help transform your requirements into high-performing software.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-accent-primary font-bold text-base hover:bg-slate-100 transition-all shadow-xl active:scale-95"
              >
                <HiMail className="w-5 h-5 text-accent-primary" />
                Start a Conversation
                <HiArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
