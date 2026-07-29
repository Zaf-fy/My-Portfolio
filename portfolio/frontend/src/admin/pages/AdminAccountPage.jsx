import React, { useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { changeAdminPasswordApi } from '../services/adminApi';
import toast from 'react-hot-toast';

export const AdminAccountPage = () => {
  const { admin } = useAdminAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      toast.error('Current and new passwords are required.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New password and confirmation do not match.');
      return;
    }

    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters long.');
      return;
    }

    setSaving(true);
    try {
      const res = await changeAdminPasswordApi({ currentPassword, newPassword });
      if (res?.success) {
        toast.success('Password changed successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      toast.error(err.message || 'Error changing password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
          My Administrator Account
        </h1>
        <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
          Manage credentials, security settings, and view active role permissions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Account Details Card */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Account Details
          </h2>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs text-light-muted dark:text-dark-muted font-medium">Name:</span>
              <p className="font-bold text-light-text dark:text-dark-text">{admin?.name}</p>
            </div>

            <div>
              <span className="text-xs text-light-muted dark:text-dark-muted font-medium">Username:</span>
              <p className="font-bold text-light-text dark:text-dark-text">@{admin?.username}</p>
            </div>

            <div>
              <span className="text-xs text-light-muted dark:text-dark-muted font-medium">Email:</span>
              <p className="font-bold text-light-text dark:text-dark-text">{admin?.email}</p>
            </div>

            <div>
              <span className="text-xs text-light-muted dark:text-dark-muted font-medium">Assigned Role:</span>
              <p className="font-bold text-accent-primary capitalize">{admin?.role?.replace('_', ' ')}</p>
            </div>
          </div>
        </div>

        {/* Change Password Form */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Change Password
          </h2>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Current Password *</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">New Password *</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Confirm New Password *</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30 disabled:opacity-50"
            >
              {saving ? 'Updating Password...' : 'Update Security Password'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
