import React, { useEffect, useState } from 'react';
import { fetchAdminSettings, updateAdminSettingsApi } from '../services/adminApi';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { ImageUploader } from '../components/ImageUploader';
import toast from 'react-hot-toast';

export const AdminSettingsPage = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoFile, setLogoFile] = useState(null);
  const [faviconFile, setFaviconFile] = useState(null);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetchAdminSettings();
        if (res?.success) setSettings(res.data);
      } catch (err) {
        toast.error('Failed to load website settings.');
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.keys(settings).forEach((key) => {
        if (key === 'logo' || key === 'favicon') return;
        if (typeof settings[key] === 'object' && settings[key] !== null) {
          formData.append(key, JSON.stringify(settings[key]));
        } else {
          formData.append(key, settings[key] ?? '');
        }
      });

      if (logoFile) {
        formData.append('logo', logoFile);
      } else if (settings.logo) {
        formData.append('logo', JSON.stringify(settings.logo));
      }

      if (faviconFile) {
        formData.append('favicon', faviconFile);
      } else if (settings.favicon) {
        formData.append('favicon', JSON.stringify(settings.favicon));
      }

      const res = await updateAdminSettingsApi(formData);
      if (res?.success) {
        setSettings(res.data);
        setLogoFile(null);
        setFaviconFile(null);
        toast.success('Website settings updated successfully!');

        // Update favicon immediately in document tab
        if (res.data?.favicon?.url) {
          let link = document.querySelector("link[rel*='icon']");
          if (!link) {
            link = document.createElement('link');
            link.rel = 'shortcut icon';
            document.getElementsByTagName('head')[0].appendChild(link);
          }
          link.href = res.data.favicon.url;
        }
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update website settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <AdminPageLoader />;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
            Global Website Settings
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Configure branding, site maintenance mode, Cloudinary logo & favicons.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30 hover:bg-accent-primary/90 transition-all disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Branding Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm">
          <ImageUploader
            label="Site Logo (Cloudinary)"
            currentUrl={settings?.logo?.url}
            onFileSelect={(file) => setLogoFile(file)}
            onRemove={() => {
              setLogoFile(null);
              setSettings((prev) => ({ ...prev, logo: null }));
            }}
          />
          <ImageUploader
            label="Site Favicon (Cloudinary)"
            currentUrl={settings?.favicon?.url}
            onFileSelect={(file) => setFaviconFile(file)}
            onRemove={() => {
              setFaviconFile(null);
              setSettings((prev) => ({ ...prev, favicon: null }));
            }}
          />
        </div>

        {/* Core Site Settings */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            General Site Information
          </h2>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Site Title</label>
            <input
              type="text"
              name="siteTitle"
              value={settings?.siteTitle || ''}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Site Description</label>
            <textarea
              name="siteDescription"
              rows={3}
              value={settings?.siteDescription || ''}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>

          {/* Controls & Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center justify-between p-4 rounded-2xl border border-light-border/60 dark:border-dark-border/60">
              <div>
                <p className="text-sm font-bold text-light-text dark:text-dark-text">Maintenance Mode</p>
                <p className="text-xs text-light-muted dark:text-dark-muted">Display maintenance screen</p>
              </div>
              <input
                type="checkbox"
                name="maintenanceMode"
                checked={settings?.maintenanceMode || false}
                onChange={handleChange}
                className="w-5 h-5 rounded text-accent-primary"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl border border-light-border/60 dark:border-dark-border/60">
              <div>
                <p className="text-sm font-bold text-light-text dark:text-dark-text">Blog Module Visibility</p>
                <p className="text-xs text-light-muted dark:text-dark-muted">Show public blog links</p>
              </div>
              <input
                type="checkbox"
                name="blogVisible"
                checked={settings?.blogVisible !== false}
                onChange={handleChange}
                className="w-5 h-5 rounded text-accent-primary"
              />
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};
