import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { DynamicSpotlight } from '../components/animations/DynamicSpotlight';
import { ParticleBackground } from '../components/animations/ParticleBackground';
import { useLenis } from '../hooks/useLenis';
import { useAnalytics } from '../hooks/useAnalytics';
import { useFavicon } from '../hooks/useFavicon';

export const PublicLayout = ({ profile, settings }) => {
  // Initialize Lenis smooth scroll, page analytics tracker, and dynamic favicon loader
  useLenis();
  useAnalytics();
  useFavicon();

  return (
    <div className="relative min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text transition-colors duration-300">
      {/* Global Background Ambient Effects */}
      <ParticleBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <DynamicSpotlight className="flex-1 w-full z-10">
        <main className="w-full">
          <Outlet />
        </main>
      </DynamicSpotlight>

      {/* Footer */}
      <Footer profile={profile} settings={settings} />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
};
