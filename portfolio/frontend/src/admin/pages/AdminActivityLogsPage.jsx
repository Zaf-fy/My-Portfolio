import React, { useEffect, useState } from 'react';
import { fetchActivityLogs } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { HiSearch } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminActivityLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 15, total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('');

  const loadLogs = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetchActivityLogs({ page, limit: 15, search, module: moduleFilter });
      if (res?.success) {
        setLogs(res.data.logs);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      toast.error('Failed to load activity logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs(1);
  }, [search, moduleFilter]);

  const columns = [
    {
      header: 'Administrator',
      cell: (row) => (
        <div>
          <p className="font-bold text-sm text-light-text dark:text-dark-text">{row.adminName || 'System'}</p>
          <p className="text-[10px] text-light-muted dark:text-dark-muted">{new Date(row.createdAt).toLocaleString()}</p>
        </div>
      )
    },
    {
      header: 'Action / Module',
      cell: (row) => (
        <div>
          <span className="text-xs font-bold text-accent-primary uppercase">{row.action}</span>
          <span className="text-xs text-light-muted dark:text-dark-muted ml-2">({row.module})</span>
        </div>
      )
    },
    { header: 'Description', accessor: 'description' },
    {
      header: 'Status',
      cell: (row) => <StatusBadge status={row.status} />
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
          Audit Activity Logs
        </h1>
        <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
          Read-only audit record of all administrative logins, content changes, and settings updates.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <HiSearch className="absolute left-3.5 top-3.5 w-4 h-4 text-light-muted dark:text-dark-muted" />
          <input
            type="text"
            placeholder="Search audit logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-xs"
          />
        </div>

        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-xs font-medium"
        >
          <option value="">All Modules</option>
          <option value="auth">Authentication</option>
          <option value="projects">Projects</option>
          <option value="profile">Profile</option>
          <option value="settings">Settings</option>
          <option value="blogs">Blogs</option>
          <option value="contacts">Contacts</option>
          <option value="admins">Admin Team</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={logs}
        loading={loading}
        pagination={pagination}
        onPageChange={(page) => loadLogs(page)}
      />
    </div>
  );
};
