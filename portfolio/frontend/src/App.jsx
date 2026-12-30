import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { AdminAuthProvider } from './admin/context/AdminAuthContext';
import { AnimationProvider } from './context/AnimationContext';
import { PreviewProvider } from './context/PreviewContext';
import { PublicLayout } from './layouts/PublicLayout';

// Interactive & Animation Core Components
import { ScrollProgress } from './components/animations/ScrollProgress';
import { CustomCursor } from './components/animations/CustomCursor';
import { PageLoader } from './components/common/PageLoader';

// Public Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ServicesPage } from './pages/ServicesPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { ContactPage } from './pages/ContactPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogDetailsPage } from './pages/BlogDetailsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { PreviewPage } from './pages/PreviewPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Custom Dedicated GitHub Terminal Profile Page
const GitHubTerminalProfile = lazy(() => import('./pages/GitHubTerminalProfile/GitHubTerminalProfile'));

// Admin CMS Pages & Layout
import { AdminLayout } from './admin/layouts/AdminLayout';
import { AdminLoginPage } from './admin/pages/AdminLoginPage';
import { AdminDashboardPage } from './admin/pages/AdminDashboardPage';
import { AdminProfilePage } from './admin/pages/AdminProfilePage';
import { AdminProjectsPage } from './admin/pages/AdminProjectsPage';
import { ProjectFormPage } from './admin/pages/ProjectFormPage';
import { AdminSkillsPage } from './admin/pages/AdminSkillsPage';
import { AdminExperiencePage } from './admin/pages/AdminExperiencePage';
import { AdminEducationPage } from './admin/pages/AdminEducationPage';
import { AdminServicesPage } from './admin/pages/AdminServicesPage';
import { AdminCertificatesPage } from './admin/pages/AdminCertificatesPage';
import { AdminBlogsPage } from './admin/pages/AdminBlogsPage';
import { BlogFormPage } from './admin/pages/BlogFormPage';
import { AdminTestimonialsPage } from './admin/pages/AdminTestimonialsPage';
import { AdminContactsPage } from './admin/pages/AdminContactsPage';
import { ContactDetailsPage } from './admin/pages/ContactDetailsPage';
import { AdminSettingsPage } from './admin/pages/AdminSettingsPage';
import { AdminHomepageTemplatePage } from './admin/pages/AdminHomepageTemplatePage';
import { AstralBackgroundManagerPage } from './admin/pages/AstralBackgroundManagerPage';
import { AdminTemplatePreviewPage } from './admin/pages/AdminTemplatePreviewPage';
import { AdminExperienceSettingsPage } from './admin/pages/AdminExperienceSettingsPage';
import { AdminAnalyticsPage } from './admin/pages/AdminAnalyticsPage';
import { AdminResumeAnalyticsPage } from './admin/pages/AdminResumeAnalyticsPage';
import { AdminActivityLogsPage } from './admin/pages/AdminActivityLogsPage';
import { AdminManagementPage } from './admin/pages/AdminManagementPage';
import { AdminAccountPage } from './admin/pages/AdminAccountPage';

export function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AnimationProvider>
          <PreviewProvider>
            <AdminAuthProvider>
              <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
              <ScrollProgress />
              <CustomCursor />
              <Routes>
                {/* Public Portfolio Routes */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/skills" element={<SkillsPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/certificates" element={<CertificatesPage />} />
                  <Route path="/blog" element={<BlogListPage />} />
                  <Route path="/blog/:slug" element={<BlogDetailsPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route
                    path="/github-terminal-profile"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <GitHubTerminalProfile />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/github-profile"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <GitHubTerminalProfile />
                      </Suspense>
                    }
                  />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/404" element={<NotFoundPage />} />
                </Route>

                {/* Dedicated Preview Routes */}
                <Route path="/preview/site" element={<PreviewPage />} />
                <Route path="/preview/:type/:identifier" element={<PreviewPage />} />
                <Route path="/admin/preview/homepage/:templateId" element={<AdminTemplatePreviewPage />} />

                {/* Admin Unauthenticated Route */}
                <Route path="/admin/login" element={<AdminLoginPage />} />

                {/* Protected Admin CMS Shell Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="dashboard" element={<AdminDashboardPage />} />
                  <Route path="profile" element={<AdminProfilePage />} />
                  <Route path="projects" element={<AdminProjectsPage />} />
                  <Route path="projects/new" element={<ProjectFormPage />} />
                  <Route path="projects/:id/edit" element={<ProjectFormPage />} />
                  <Route path="skills" element={<AdminSkillsPage />} />
                  <Route path="experiences" element={<AdminExperiencePage />} />
                  <Route path="education" element={<AdminEducationPage />} />
                  <Route path="services" element={<AdminServicesPage />} />
                  <Route path="certificates" element={<AdminCertificatesPage />} />
                  <Route path="blogs" element={<AdminBlogsPage />} />
                  <Route path="blogs/new" element={<BlogFormPage />} />
                  <Route path="blogs/:id/edit" element={<BlogFormPage />} />
                  <Route path="testimonials" element={<AdminTestimonialsPage />} />
                  <Route path="contacts" element={<AdminContactsPage />} />
                  <Route path="contacts/:id" element={<ContactDetailsPage />} />
                  <Route path="settings" element={<AdminSettingsPage />} />
                  <Route path="homepage-template" element={<AdminHomepageTemplatePage />} />
                  <Route path="homepage/astral-backgrounds" element={<AstralBackgroundManagerPage />} />
                  <Route path="astral-backgrounds" element={<AstralBackgroundManagerPage />} />
                  <Route path="experience-settings" element={<AdminExperienceSettingsPage />} />
                  <Route path="analytics" element={<AdminAnalyticsPage />} />
                  <Route path="resume-analytics" element={<AdminResumeAnalyticsPage />} />
                  <Route path="activity-logs" element={<AdminActivityLogsPage />} />
                  <Route path="admins" element={<AdminManagementPage />} />
                  <Route path="my-account" element={<AdminAccountPage />} />
                </Route>

                {/* Fallback 404 Route */}
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes>
            </AdminAuthProvider>
          </PreviewProvider>
        </AnimationProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
