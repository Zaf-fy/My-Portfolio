import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { PageLoader } from '../components/common/PageLoader';
import { DynamicSpotlight } from '../components/animations/DynamicSpotlight';
import { ParticleBackground } from '../components/animations/ParticleBackground';
import { useLenis } from '../hooks/useLenis';
import { useAnalytics } from '../hooks/useAnalytics';
import { useFavicon } from '../hooks/useFavicon';
import api from '../services/api';

export const PublicLayout = ({ profile, settings }) => {
  // Initialize Lenis smooth scroll, page analytics tracker, and dynamic favicon loader
  useLenis();
  useAnalytics();
  useFavicon();

  const [activeTemplate, setActiveTemplate] = useState(null);
  const [templateLoading, setTemplateLoading] = useState(true);

  // Fetch published homepage template setting to isolate template shells
  useEffect(() => {
    let isMounted = true;
    api.get('/public/homepage-template')
      .then((res) => {
        if (isMounted && res?.data?.activeTemplate) {
          setActiveTemplate(res.data.activeTemplate);
        } else if (isMounted) {
          setActiveTemplate('classic');
        }
      })
      .catch(() => {
        if (isMounted) setActiveTemplate('classic');
      })
      .finally(() => {
        if (isMounted) setTemplateLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Show page loader while template settings are fetching to prevent flash of Classic navbar
  if (templateLoading) {
    return <PageLoader />;
  }

  // Astral and Terminal own their complete public navigation and footer shell
  const isTemplateOwned = activeTemplate === 'astral' || activeTemplate === 'terminal';

  if (isTemplateOwned) {
    return (
      <div className="w-full min-h-screen">
        <main className="w-full">
          <Outlet context={{ activeTemplate }} />
        </main>
      </div>
    );
  }

  // Classic template layout with shared Classic navbar and footer
  return (
    <div className="relative min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text transition-colors duration-300">
      {/* Global Background Ambient Effects */}
      <ParticleBackground />

      {/* Shared Classic Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <DynamicSpotlight className="flex-1 w-full z-10">
        <main className="w-full">
          <Outlet context={{ activeTemplate }} />
        </main>
      </DynamicSpotlight>

      {/* Shared Classic Footer */}
      <Footer profile={profile} settings={settings} />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
};
