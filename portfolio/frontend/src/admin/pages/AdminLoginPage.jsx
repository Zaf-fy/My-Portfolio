import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { HiCode, HiLockClosed, HiMail, HiExclamationCircle } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminLoginPage = () => {
  const { isAuthenticated, login } = useAdminAuth();
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!emailOrUsername || !password) {
      setErrorMsg('Please enter both email/username and password.');
      return;
    }

    setErrorMsg('');
    setLoading(true);

    try {
      await login({ emailOrUsername, password });
      toast.success('Welcome back! Login successful.');
      navigate('/admin/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Invalid credentials or locked account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-6">
        
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-accent-primary text-white flex items-center justify-center text-2xl shadow-lg shadow-accent-primary/30">
            <HiCode />
          </div>
          <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
            Admin CMS Portal
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted">
            Authorized Administrator Access Only
          </p>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-semibold flex items-center gap-2">
            <HiExclamationCircle className="w-5 h-5 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text">
              Email or Username
            </label>
            <div className="relative">
              <HiMail className="absolute left-3.5 top-3.5 w-5 h-5 text-light-muted dark:text-dark-muted" />
              <input
                type="text"
                required
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                placeholder="admin@example.com or admin"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none focus:border-accent-primary"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text">
              Password
            </label>
            <div className="relative">
              <HiLockClosed className="absolute left-3.5 top-3.5 w-5 h-5 text-light-muted dark:text-dark-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none focus:border-accent-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-accent-primary text-white font-bold text-sm shadow-lg shadow-accent-primary/30 hover:bg-accent-primary/90 active:scale-98 transition-all disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="text-center">
          <p className="text-[11px] text-light-muted dark:text-dark-muted">
            Protected by JWT HTTP-only Cookies & Rate Limiting
          </p>
        </div>

      </div>
    </div>
  );
};
