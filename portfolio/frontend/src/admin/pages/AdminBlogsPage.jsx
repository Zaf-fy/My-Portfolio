import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAdminBlogs, deleteAdminBlogApi, updateBlogStatusApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash, HiSearch } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminBlogsPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadBlogs = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetchAdminBlogs({ page, limit: 10, search, status: statusFilter });
      if (res?.success) {
        setBlogs(res.data.blogs);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      toast.error('Failed to load blogs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs(1);
  }, [search, statusFilter]);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await deleteAdminBlogApi(deleteTarget._id);
      if (res?.success) {
        toast.success(`Blog '${deleteTarget.title}' deleted.`);
        setDeleteTarget(null);
        loadBlogs(pagination.page);
      }
    } catch (err) {
      toast.error('Failed to delete blog.');
    } finally {
      setDeleting(false);
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'published' ? 'draft' : 'published';
    try {
      const res = await updateBlogStatusApi(id, nextStatus);
      if (res?.success) {
        toast.success(`Blog status updated to ${nextStatus}.`);
        loadBlogs(pagination.page);
      }
    } catch (err) {
      toast.error('Failed to update blog status.');
    }
  };

  const columns = [
    {
      header: 'Blog Title',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 overflow-hidden">
            {row.coverImage?.url ? (
              <img src={row.coverImage.url} alt={row.title} className="w-full h-full object-cover" />
            ) : (
              row.title?.charAt(0)
            )}
          </div>
          <div>
            <p className="font-bold text-sm text-light-text dark:text-dark-text">{row.title}</p>
            <p className="text-xs text-light-muted dark:text-dark-muted">{row.category} • {row.readingTime || 1} min read</p>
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
      header: 'Views',
      accessor: 'viewCount'
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Link
            to={`/admin/blogs/${row._id}/edit`}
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
            Blog Post Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Write technical articles, manage draft and published statuses.
          </p>
        </div>

        <Link
          to="/admin/blogs/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          New Blog Post
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <HiSearch className="absolute left-3.5 top-3.5 w-4 h-4 text-light-muted dark:text-dark-muted" />
          <input
            type="text"
            placeholder="Search articles..."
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
        </select>
      </div>

      <DataTable
        columns={columns}
        data={blogs}
        loading={loading}
        pagination={pagination}
        onPageChange={(page) => loadBlogs(page)}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Blog Post"
        message={`Permanently delete blog article '${deleteTarget?.title}'? Cover image on Cloudinary will also be deleted.`}
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
