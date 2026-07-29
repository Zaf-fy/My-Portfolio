import React, { useEffect, useState } from 'react';
import { fetchAdminTeam, createAdminTeamApi, toggleAdminTeamStatusApi, deleteAdminTeamApi, resetAdminTeamPasswordApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiTrash, HiKey } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminManagementPage = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [resetTarget, setResetTarget] = useState(null);
  const [newPassword, setNewPassword] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    role: 'admin'
  });

  const loadTeam = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminTeam();
      if (res?.success) setTeam(res.data.admins);
    } catch (err) {
      toast.error('Failed to load team administrators.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeam();
  }, []);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.username || !formData.email || !formData.password) {
      toast.error('All fields are required.');
      return;
    }

    try {
      const res = await createAdminTeamApi(formData);
      if (res?.success) {
        toast.success('New administrator account created!');
        setModalOpen(false);
        setFormData({ name: '', username: '', email: '', password: '', role: 'admin' });
        loadTeam();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to create account.');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      const res = await toggleAdminTeamStatusApi(id);
      if (res?.success) {
        toast.success('Admin status updated.');
        loadTeam();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to toggle status.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteAdminTeamApi(deleteTarget._id);
      if (res?.success) {
        toast.success(`Account '${deleteTarget.name}' deleted.`);
        setDeleteTarget(null);
        loadTeam();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to delete admin.');
    }
  };

  const handleResetPassword = async () => {
    if (!resetTarget || !newPassword) return;
    try {
      const res = await resetAdminTeamPasswordApi(resetTarget._id, newPassword);
      if (res?.success) {
        toast.success(`Password for ${resetTarget.name} reset successfully.`);
        setResetTarget(null);
        setNewPassword('');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to reset password.');
    }
  };

  const columns = [
    {
      header: 'Administrator',
      cell: (row) => (
        <div>
          <p className="font-bold text-sm text-light-text dark:text-dark-text">{row.name}</p>
          <p className="text-xs text-light-muted dark:text-dark-muted">@{row.username} • {row.email}</p>
        </div>
      )
    },
    {
      header: 'Role',
      cell: (row) => <StatusBadge status={row.role} />
    },
    {
      header: 'Active',
      cell: (row) => (
        <button
          onClick={() => handleToggleStatus(row._id)}
          className={`text-xs font-bold ${row.isActive ? 'text-emerald-500' : 'text-slate-400'}`}
        >
          {row.isActive ? 'Active' : 'Disabled'}
        </button>
      )
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setResetTarget(row)}
            title="Reset Password"
            className="p-2 rounded-xl border border-light-border dark:border-dark-border"
          >
            <HiKey className="w-4 h-4 text-amber-500" />
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            title="Delete Account"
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
            Admin Team & RBAC Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Super Administrator privilege to add administrators, reset passwords, and manage permissions.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          Create Admin Account
        </button>
      </div>

      <DataTable columns={columns} data={team} loading={loading} />

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              Create New Administrator
            </h3>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Username *</label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  >
                    <option value="admin">Administrator</option>
                    <option value="editor">Editor</option>
                    <option value="super_admin">Super Administrator</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Temporary Password *</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-light-border dark:border-dark-border text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-accent-primary text-white text-xs font-bold shadow-md"
                >
                  Create Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Dialog */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-sm w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
              Reset Password for {resetTarget.name}
            </h3>
            <input
              type="password"
              placeholder="Enter new strong password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setResetTarget(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">
                Cancel
              </button>
              <button onClick={handleResetPassword} className="px-5 py-2 rounded-xl bg-accent-primary text-white text-xs font-bold">
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Administrator Account"
        message={`Delete administrator account for '${deleteTarget?.name}'?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
