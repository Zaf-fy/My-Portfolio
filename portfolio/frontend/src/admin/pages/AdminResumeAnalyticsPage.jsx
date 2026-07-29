import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { HiDownload, HiDocumentDownload, HiCalendar, HiDeviceMobile } from 'react-icons/hi';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const AdminResumeAnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/admin/analytics/resume`, { withCredentials: true });
      if (res.data?.success) {
        setData(res.data.data);
      }
    } catch (err) {
      toast.error('Failed to load resume download analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleExport = () => {
    window.open(`${API_BASE_URL}/admin/analytics/resume/export`, '_blank');
  };

  if (loading) return <AdminPageLoader />;

  const { summary, recentDownloads } = data || {};

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
            Résumé Download Analytics
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Track engagement, device types, and download frequency for your CV/résumé.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-primary text-white text-xs font-bold shadow-md hover:bg-accent-primary/90 transition-all"
        >
          <HiDownload className="w-4 h-4" />
          Export CSV Report
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-2">
          <div className="flex items-center justify-between text-accent-primary">
            <span className="text-xs font-bold uppercase tracking-wider">Total Downloads</span>
            <HiDocumentDownload className="w-6 h-6" />
          </div>
          <p className="font-display font-extrabold text-3xl text-light-text dark:text-dark-text">
            {summary?.totalDownloads || 0}
          </p>
        </div>

        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-500">
            <span className="text-xs font-bold uppercase tracking-wider">Downloads Today</span>
            <HiCalendar className="w-6 h-6" />
          </div>
          <p className="font-display font-extrabold text-3xl text-light-text dark:text-dark-text">
            {summary?.downloadsToday || 0}
          </p>
        </div>

        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-2">
          <div className="flex items-center justify-between text-indigo-400">
            <span className="text-xs font-bold uppercase tracking-wider">Downloads This Month</span>
            <HiDeviceMobile className="w-6 h-6" />
          </div>
          <p className="font-display font-extrabold text-3xl text-light-text dark:text-dark-text">
            {summary?.downloadsThisMonth || 0}
          </p>
        </div>
      </div>

      {/* Recent Downloads Table */}
      <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
        <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
          Recent Download Audit Trail
        </h2>

        {!recentDownloads || recentDownloads.length === 0 ? (
          <p className="text-xs text-light-muted dark:text-dark-muted py-8 text-center">
            No résumé downloads recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-light-border/60 dark:border-dark-border/60 text-light-muted dark:text-dark-muted uppercase font-bold">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Version</th>
                  <th className="py-3 px-4">Device / Browser</th>
                  <th className="py-3 px-4">Referrer</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-border/40 dark:divide-dark-border/40">
                {recentDownloads.map((item) => (
                  <tr key={item._id} className="hover:bg-light-bg/50 dark:hover:bg-dark-bg/50">
                    <td className="py-3 px-4 text-light-text dark:text-dark-text font-medium">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-accent-primary font-bold">{item.resumeVersion || '1.0'}</td>
                    <td className="py-3 px-4 text-light-text dark:text-dark-text capitalize">
                      {item.deviceType} ({item.browser})
                    </td>
                    <td className="py-3 px-4 text-light-muted dark:text-dark-muted truncate max-w-xs">{item.referrer}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500 capitalize">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
