import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboardSummary, fetchDashboardCharts } from '../services/adminApi';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { StatusBadge } from '../components/StatusBadge';
import {
  HiCode,
  HiLightningBolt,
  HiBriefcase,
  HiBadgeCheck,
  HiDocumentText,
  HiMail,
  HiChatAlt2,
  HiEye,
  HiDownload,
  HiPlus,
  HiExternalLink,
  HiCog
} from 'react-icons/hi';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#6366f1', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b'];

export const AdminDashboardPage = () => {
  const [summary, setSummary] = useState(null);
  const [charts, setCharts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [sumRes, chartRes] = await Promise.all([
          fetchDashboardSummary(),
          fetchDashboardCharts()
        ]);
        if (sumRes?.success) setSummary(sumRes.data);
        if (chartRes?.success) setCharts(chartRes.data);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  if (loading) return <AdminPageLoader />;

  const counts = summary?.counts || {};

  const summaryCards = [
    { label: 'Total Projects', value: counts.totalProjects || 0, sub: `${counts.publishedProjects || 0} Published`, icon: HiCode, color: 'text-indigo-500 bg-indigo-500/10' },
    { label: 'Skills Added', value: counts.totalSkills || 0, sub: 'Active Categories', icon: HiLightningBolt, color: 'text-cyan-500 bg-cyan-500/10' },
    { label: 'Work Experience', value: counts.totalExperiences || 0, sub: 'Positions', icon: HiBriefcase, color: 'text-purple-500 bg-purple-500/10' },
    { label: 'Certificates', value: counts.totalCertificates || 0, sub: 'Verified Credentials', icon: HiBadgeCheck, color: 'text-emerald-500 bg-emerald-500/10' },
    { label: 'Blog Posts', value: counts.totalBlogs || 0, sub: `${counts.publishedBlogs || 0} Published`, icon: HiDocumentText, color: 'text-amber-500 bg-amber-500/10' },
    { label: 'New Enquiries', value: counts.newContacts || 0, sub: 'Requires Review', icon: HiMail, color: 'text-rose-500 bg-rose-500/10' },
    { label: 'Unique Visitors', value: counts.totalVisitors || 0, sub: 'Tracked Sessions', icon: HiEye, color: 'text-teal-500 bg-teal-500/10' },
    { label: 'Resume Downloads', value: counts.resumeDownloads || 0, sub: 'Total Downloads', icon: HiDownload, color: 'text-blue-500 bg-blue-500/10' }
  ];

  return (
    <div className="space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-accent-primary to-accent-cyan text-white shadow-xl">
        <div>
          <h1 className="font-display font-bold text-2xl">
            CMS Dashboard Overview
          </h1>
          <p className="text-xs text-white/80 mt-1">
            Real-time portfolio metrics, content telemetry & quick management shortcuts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/projects/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-xs transition-colors backdrop-blur-md"
          >
            <HiPlus className="w-4 h-4" />
            Add Project
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-xs shadow-md hover:bg-slate-100 transition-colors"
          >
            <HiExternalLink className="w-4 h-4" />
            Live Preview
          </a>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-light-muted dark:text-dark-muted">{card.label}</span>
                <div className={`p-2 rounded-xl ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-light-text dark:text-dark-text">{card.value}</p>
                <p className="text-[11px] text-light-muted dark:text-dark-muted mt-0.5">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Monthly Traffic Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Portfolio Visits by Month
          </h2>
          <div className="h-64 w-full">
            {charts?.trafficData && charts.trafficData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.trafficData}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: '12px', background: '#0f172a', color: '#fff', border: 'none' }} />
                  <Bar dataKey="visits" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-light-muted dark:text-dark-muted">
                No telemetry traffic recorded yet.
              </div>
            )}
          </div>
        </div>

        {/* Page Views Distribution */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Top Visited Pages
          </h2>
          <div className="h-64 w-full">
            {charts?.pageViewsData && charts.pageViewsData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={charts.pageViewsData}
                    dataKey="views"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {charts.pageViewsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', background: '#0f172a', color: '#fff', border: 'none' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-light-muted dark:text-dark-muted">
                No page view breakdowns recorded.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Tables Row: Recent Enquiries & Top Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Enquiries */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
              Recent Enquiries
            </h2>
            <Link to="/admin/contacts" className="text-xs font-bold text-accent-primary hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {summary?.recentEnquiries && summary.recentEnquiries.length > 0 ? (
              summary.recentEnquiries.map((contact) => (
                <div key={contact._id} className="p-4 rounded-2xl border border-light-border/60 dark:border-dark-border/60 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-light-text dark:text-dark-text">{contact.name}</p>
                    <p className="text-xs text-light-muted dark:text-dark-muted truncate max-w-xs">{contact.subject}</p>
                  </div>
                  <StatusBadge status={contact.status} />
                </div>
              ))
            ) : (
              <p className="text-xs text-light-muted dark:text-dark-muted py-6 text-center">No contact enquiries received yet.</p>
            )}
          </div>
        </div>

        {/* Top Viewed Projects */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
              Most Viewed Projects
            </h2>
            <Link to="/admin/projects" className="text-xs font-bold text-accent-primary hover:underline">
              Manage Projects
            </Link>
          </div>

          <div className="space-y-3">
            {summary?.topProjects && summary.topProjects.length > 0 ? (
              summary.topProjects.map((proj) => (
                <div key={proj._id} className="p-4 rounded-2xl border border-light-border/60 dark:border-dark-border/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 text-white font-bold flex items-center justify-center text-xs">
                      {proj.title?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-light-text dark:text-dark-text">{proj.title}</p>
                      <p className="text-xs text-light-muted dark:text-dark-muted">{proj.category}</p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-accent-primary">{proj.viewCount || 0} Views</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-light-muted dark:text-dark-muted py-6 text-center">No project views recorded yet.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
