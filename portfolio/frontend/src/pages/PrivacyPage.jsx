import React from 'react';
import { SeoHead } from '../components/seo/SeoHead';

export const PrivacyPage = () => {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <SeoHead
        title="Privacy Policy"
        description="Privacy policy detailing data handling, analytics logging, and contact form privacy."
      />

      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">Transparency</span>
        <h1 className="font-display font-extrabold text-4xl text-light-text dark:text-dark-text tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-light-muted dark:text-dark-muted">
          Last updated: January 2026
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-6 text-sm text-light-text dark:text-dark-text leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-accent-primary">1. Information Collection</h2>
          <p>
            When you submit a message via the Contact Form or submit a Testimonial, we collect your name, email address, and message text solely to respond to your inquiry or review your feedback.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-accent-primary">2. Analytics & IP Hashing</h2>
          <p>
            We use a privacy-conscious analytics system to understand general site traffic and page popularity. IP addresses are server-side HMAC-SHA256 hashed and are never stored in plain text. We do not track cursor positions, keystrokes, or sensitive form contents.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-accent-primary">3. Résumé Download Tracking</h2>
          <p>
            Downloading the résumé records basic aggregate metrics (file version, device type, browser, referrer) to help measure recruitment engagement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-accent-primary">4. Data Protection & Retainage</h2>
          <p>
            We do not sell, trade, or transfer your personal data to external third parties. Analytics records are automatically purged after the configured retention period.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-accent-primary">5. Contact Us</h2>
          <p>
            If you have any questions regarding this Privacy Policy or wish to request data removal, please contact us through the Contact page.
          </p>
        </section>
      </div>
    </div>
  );
};
