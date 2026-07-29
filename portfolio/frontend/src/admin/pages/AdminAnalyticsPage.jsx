import React, { useEffect, useState } from 'react';
import { fetchAnalyticsSummary, fetchAnalyticsTraffic, fetchAnalyticsDevices } from '../services/adminApi';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#6366f1', '#06b6d4', '#8b5cf6', '#10b981'];

export const AdminAnalyticsPage = () => {
  const [range, setRange] = useState('30d');
  const [summary, setSummary] = useState(null);
  const [traffic, setTraffic] = useState([]);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [sumRes, trafRes, devRes] = await Promise.all([
          fetchAnalyticsSummary({ range }),
          fetchAnalyticsTraffic({ range }),
          fetchAnalyticsDevices()
        ]);
        if (sumRes?.success) setSummary(sumRes.data);
        if (trafRes?.success) setTraffic(trafRes.data);
        if (devRes?.success) setDevices(devRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [range]);

  if (loading) return <AdminPageLoader />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
            Visitor Analytics & Telemetry
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Privacy-first traffic statistics (IP addresses hashed server-side with HMAC secret).
          </p>
        </div>

        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-xs font-semibold"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
        </select>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm">
          <p className="text-xs font-semibold text-light-muted dark:text-dark-muted">Page Views</p>
          <p className="font-display font-extrabold text-2xl text-light-text dark:text-dark-text mt-1">{summary?.totalPageViews || 0}</p>
        </div>
        <div className="p-5 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm">
          <p className="text-xs font-semibold text-light-muted dark:text-dark-muted">Unique Visitors</p>
          <p className="font-display font-extrabold text-2xl text-light-text dark:text-dark-text mt-1">{summary?.totalUniqueVisitors || 0}</p>
        </div>
        <div className="p-5 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm">
          <p className="text-xs font-semibold text-light-muted dark:text-dark-muted">Resume Downloads</p>
          <p className="font-display font-extrabold text-2xl text-light-text dark:text-dark-text mt-1">{summary?.totalResumeDownloads || 0}</p>
        </div>
        <div className="p-5 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm">
          <p className="text-xs font-semibold text-light-muted dark:text-dark-muted">Contact Submissions</p>
          <p className="font-display font-extrabold text-2xl text-light-text dark:text-dark-text mt-1">{summary?.totalContactSubmissions || 0}</p>
        </div>
      </div>

      {/* Traffic Graph */}
      <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
        <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">Daily Visitor & Pageview Trends</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={traffic}>
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip contentStyle={{ borderRadius: '12px', background: '#0f172a', color: '#fff', border: 'none' }} />
              <Bar dataKey="views" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
