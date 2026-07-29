import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAdminProjects, deleteAdminProjectApi, updateProjectStatusApi, toggleProjectFeaturedApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash, HiStar, HiSearch } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadProjects = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetchAdminProjects({ page, limit: 10, search, status: statusFilter });
      if (res?.success) {
        setProjects(res.data.projects);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      toast.error(err.message || 'Error loading projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects(1);
  }, [search, statusFilter]);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await deleteAdminProjectApi(deleteTarget._id);
      if (res?.success) {
        toast.success(`Project '${deleteTarget.title}' deleted successfully.`);
        setDeleteTarget(null);
        loadProjects(pagination.page);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to delete project.');
    } finally {
      setDeleting(false);
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'published' ? 'draft' : 'published';
    try {
      const res = await updateProjectStatusApi(id, nextStatus);
      if (res?.success) {
        toast.success(`Project status updated to ${nextStatus}.`);
        loadProjects(pagination.page);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update status.');
    }
  };

  const handleFeaturedToggle = async (id) => {
    try {
      const res = await toggleProjectFeaturedApi(id);
      if (res?.success) {
        toast.success('Featured state toggled.');
        loadProjects(pagination.page);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to toggle featured status.');
    }
  };

  const columns = [
    {
      header: 'Project Title',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 text-white font-bold flex items-center justify-center text-xs flex-shrink-0">
            {row.coverImage?.url ? (
              <img src={row.coverImage.url} alt={row.title} className="w-full h-full object-cover rounded-xl" />
            ) : (
              row.title?.charAt(0)
            )}
          </div>
          <div>
            <p className="font-bold text-sm text-light-text dark:text-dark-text">{row.title}</p>
            <p className="text-xs text-light-muted dark:text-dark-muted">{row.category}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Status',
      cell: (row) => (
        <button onClick={() => handleStatusToggle(row._id, row.status)}>
          <StatusBadge status={row.status} />
        </button>
      )
    },
    {
      header: 'Featured',
      cell: (row) => (
        <button
          onClick={() => handleFeaturedToggle(row._id)}
          className={`p-2 rounded-xl border transition-colors ${
            row.featured
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
              : 'border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted'
          }`}
        >
          <HiStar className="w-4 h-4" />
        </button>
      )
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Link
            to={`/admin/projects/${row._id}/edit`}
            className="p-2 rounded-xl border border-light-border dark:border-dark-border hover:border-accent-primary text-light-text dark:text-dark-text"
          >
            <HiPencil className="w-4 h-4" />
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
            Project Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Create, edit, feature, and organize portfolio project showcases.
          </p>
        </div>

        <Link
          to="/admin/projects/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30 hover:bg-accent-primary/90 transition-all"
        >
          <HiPlus className="w-4 h-4" />
          Add New Project
        </Link>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <HiSearch className="absolute left-3.5 top-3.5 w-4 h-4 text-light-muted dark:text-dark-muted" />
          <input
            type="text"
            placeholder="Search projects..."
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
          <option value="published">Published Only</option>
          <option value="draft">Drafts Only</option>
          <option value="archived">Archived Only</option>
        </select>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={projects}
        loading={loading}
        pagination={pagination}
        onPageChange={(page) => loadProjects(page)}
      />

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Project"
        message={`Are you sure you want to permanently delete '${deleteTarget?.title}'? Cover and screenshot assets on Cloudinary will also be deleted.`}
        confirmText="Yes, Delete Project"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
