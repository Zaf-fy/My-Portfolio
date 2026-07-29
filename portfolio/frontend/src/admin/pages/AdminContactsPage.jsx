import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAdminContacts, deleteContactApi, updateContactStatusApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiMail, HiTrash, HiDownload, HiSearch, HiEye } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminContactsPage = () => {
  const [contacts, setContacts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadContacts = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetchAdminContacts({ page, limit: 10, search, status: statusFilter });
      if (res?.success) {
        setContacts(res.data.contacts);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      toast.error('Failed to load contact enquiries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts(1);
  }, [search, statusFilter]);

  const handleExportCSV = () => {
    const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    window.open(`${apiBase}/admin/contacts/export`, '_blank');
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteContactApi(deleteTarget._id);
      if (res?.success) {
        toast.success('Contact enquiry deleted.');
        setDeleteTarget(null);
        loadContacts(pagination.page);
      }
    } catch (err) {
      toast.error('Failed to delete enquiry.');
    }
  };

  const columns = [
    {
      header: 'Sender Details',
      cell: (row) => (
        <div>
          <p className="font-bold text-sm text-light-text dark:text-dark-text">{row.name}</p>
          <p className="text-xs text-light-muted dark:text-dark-muted">{row.email}</p>
        </div>
      )
    },
    { header: 'Subject', accessor: 'subject' },
    { header: 'Project Type', accessor: 'projectType' },
    {
      header: 'Status',
      cell: (row) => <StatusBadge status={row.status} />
    },
    {
      header: 'Received',
      cell: (row) => (
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {new Date(row.createdAt).toLocaleDateString()}
        </span>
      )
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Link
            to={`/admin/contacts/${row._id}`}
            className="p-2 rounded-xl border border-light-border dark:border-dark-border hover:border-accent-primary text-light-text dark:text-dark-text"
          >
            <HiEye className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setDeleteTarget(row)}
            className="p-2 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10"
          >
            <HiTrash className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
            Contact Enquiries
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Review incoming client messages, manage internal notes, reply via email, and export CSV telemetry.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text font-bold text-xs hover:border-accent-primary transition-colors"
        >
          <HiDownload className="w-4 h-4 text-accent-primary" />
          Export Enquiries CSV
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <HiSearch className="absolute left-3.5 top-3.5 w-4 h-4 text-light-muted dark:text-dark-muted" />
          <input
            type="text"
            placeholder="Search enquiries by name, email or message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-xs"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-xs font-medium"
        >
          <option value="">All Statuses</option>
          <option value="new">New Only</option>
          <option value="read">Read Only</option>
          <option value="replied">Replied Only</option>
          <option value="archived">Archived Only</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={contacts}
        loading={loading}
        pagination={pagination}
        onPageChange={(page) => loadContacts(page)}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Contact Enquiry"
        message={`Delete message from '${deleteTarget?.name}' (${deleteTarget?.email})?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
