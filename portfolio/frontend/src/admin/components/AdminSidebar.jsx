import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import {
  HiChartBar,
  HiUser,
  HiCode,
  HiLightningBolt,
  HiBriefcase,
  HiAcademicCap,
  HiCog,
  HiBadgeCheck,
  HiDocumentText,
  HiChatAlt2,
  HiMail,
  HiEye,
  HiClipboardList,
  HiShieldCheck,
  HiUserGroup,
  HiSparkles,
  HiDocumentDownload,
  HiTemplate,
  HiPhotograph
} from 'react-icons/hi';

export const AdminSidebar = ({ isCollapsed, isMobileOpen, setIsMobileOpen }) => {
  const { admin } = useAdminAuth();

  const hasPermission = (moduleName) => {
    if (!admin) return false;
    if (admin.role === 'super_admin') return true;
    return !!admin.permissions?.[moduleName]?.view;
  };

  const navSections = [
    {
      title: 'Overview',
      items: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: HiChartBar, permission: 'dashboard' }
      ]
    },
    {
      title: 'Content',
      items: [
        { name: 'Profile', path: '/admin/profile', icon: HiUser, permission: 'profile' },
        { name: 'Projects', path: '/admin/projects', icon: HiCode, permission: 'projects' },
        { name: 'Skills', path: '/admin/skills', icon: HiLightningBolt, permission: 'skills' },
        { name: 'Experience', path: '/admin/experiences', icon: HiBriefcase, permission: 'experiences' },
        { name: 'Education', path: '/admin/education', icon: HiAcademicCap, permission: 'education' },
        { name: 'Services', path: '/admin/services', icon: HiCog, permission: 'services' },
        { name: 'Certificates', path: '/admin/certificates', icon: HiBadgeCheck, permission: 'certificates' },
        { name: 'Blogs', path: '/admin/blogs', icon: HiDocumentText, permission: 'blogs' },
        { name: 'Testimonials', path: '/admin/testimonials', icon: HiChatAlt2, permission: 'testimonials' }
      ]
    },
    {
      title: 'Communication',
      items: [
        { name: 'Contact Enquiries', path: '/admin/contacts', icon: HiMail, permission: 'contacts' }
      ]
    },
    {
      title: 'Insights',
      items: [
        { name: 'Analytics', path: '/admin/analytics', icon: HiEye, permission: 'analytics' },
        { name: 'Resume Downloads', path: '/admin/resume-analytics', icon: HiDocumentDownload, permission: 'analytics' },
        { name: 'Activity Logs', path: '/admin/activity-logs', icon: HiClipboardList, permission: 'activityLogs' }
      ]
    },
    {
      title: 'Configuration',
      items: [
        { name: 'Website Settings', path: '/admin/settings', icon: HiCog, permission: 'settings' },
        { name: 'Homepage Template', path: '/admin/homepage-template', icon: HiTemplate, permission: 'settings' },
        { name: 'Astral Backgrounds', path: '/admin/homepage/astral-backgrounds', icon: HiPhotograph, permission: 'settings' },
        { name: 'Experience Settings', path: '/admin/experience-settings', icon: HiSparkles, permission: 'settings' },
        { name: 'Admin Management', path: '/admin/admins', icon: HiUserGroup, superAdminOnly: true },
        { name: 'My Account', path: '/admin/my-account', icon: HiShieldCheck }
      ]
    }
  ];

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 border-r border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface flex flex-col justify-between ${
        isCollapsed ? 'w-20' : 'w-64'
      } ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-light-border/60 dark:border-dark-border/60">
        <NavLink to="/admin/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="p-2 rounded-xl bg-accent-primary text-white flex-shrink-0">
            <HiCode className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <span className="font-display font-bold text-lg tracking-tight text-light-text dark:text-dark-text whitespace-nowrap">
              CMS <span className="text-accent-primary">Control</span>
            </span>
          )}
        </NavLink>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {navSections.map((section, sIdx) => {
          const visibleItems = section.items.filter((item) => {
            if (item.superAdminOnly) return admin?.role === 'super_admin';
            if (!item.permission) return true;
            return hasPermission(item.permission);
          });

          if (visibleItems.length === 0) return null;

          return (
            <div key={sIdx} className="space-y-1">
              {!isCollapsed && (
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-light-muted dark:text-dark-muted mb-2">
                  {section.title}
                </p>
              )}
              {visibleItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-accent-primary text-white font-semibold shadow-md shadow-accent-primary/20'
                          : 'text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text hover:bg-light-card dark:hover:bg-dark-card'
                      } ${isCollapsed ? 'justify-center' : ''}`
                    }
                    title={isCollapsed ? item.name : undefined}
                  >
                    <IconComponent className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && <span className="truncate">{item.name}</span>}
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Footer User Badge */}
      <div className="p-3 border-t border-light-border/60 dark:border-dark-border/60">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-light-card/60 dark:bg-dark-card/60">
          <div className="w-8 h-8 rounded-full bg-accent-primary text-white font-bold flex items-center justify-center text-xs flex-shrink-0">
            {admin?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
          {!isCollapsed && (
            <div className="truncate">
              <p className="text-xs font-bold text-light-text dark:text-dark-text truncate">{admin?.name}</p>
              <p className="text-[10px] text-accent-primary capitalize font-medium">{admin?.role?.replace('_', ' ')}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
