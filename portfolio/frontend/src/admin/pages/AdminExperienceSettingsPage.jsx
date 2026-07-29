import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { LivePreviewPanel } from '../components/LivePreviewPanel';
import { useLivePreview } from '../../context/PreviewContext';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const AdminExperienceSettingsPage = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const { updatePreviewPayload } = useLivePreview();

  const loadSettings = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/admin/settings/experience`, { withCredentials: true });
      if (res.data?.success) setSettings(res.data.data);
    } catch (err) {
      toast.error('Failed to load experience settings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextVal = type === 'checkbox' ? checked : value;
    const updated = { ...settings, [name]: nextVal };
    setSettings(updated);
    updatePreviewPayload('experienceSettings', updated);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await axios.patch(`${API_BASE_URL}/admin/settings/experience`, settings, { withCredentials: true });
      if (res.data?.success) {
        setSettings(res.data.data);
        toast.success('Experience settings updated successfully!');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update experience settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}/admin/settings/experience/reset`, {}, { withCredentials: true });
      if (res.data?.success) {
        setSettings(res.data.data);
        toast.success('Experience settings reset to recommended defaults.');
      }
    } catch (err) {
      toast.error('Failed to reset settings.');
    }
  };

  if (loading) return <AdminPageLoader />;

  return (
    <div className={`grid grid-cols-1 ${showPreview ? 'lg:grid-cols-2' : 'max-w-4xl mx-auto'} gap-6`}>
      
      {/* Controls Column */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
              Experience & Animation Settings
            </h1>
            <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
              Configure Three.js 3D hero, custom cursors, Framer Motion transitions & card tilt.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="px-4 py-2 rounded-xl border border-light-border dark:border-dark-border text-xs font-bold text-accent-primary"
            >
              {showPreview ? 'Hide Preview' : 'Live Split Preview'}
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-accent-primary text-white text-xs font-bold shadow-md disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>

        {/* Form Sections */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Three.js 3D Hero & Particle Configuration
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Three.js Hero Concept</label>
              <select
                name="threeHeroStyle"
                value={settings?.threeHeroStyle || 'developer_workspace'}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              >
                <option value="developer_workspace">Developer Workspace (Floating Desks)</option>
                <option value="technology_orbit">Technology Orbit (Badge Ring)</option>
                <option value="abstract_network">Abstract Network (Particle Mesh)</option>
                <option value="minimal_geometry">Minimal Geometry (Low-GPU Shape)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Particle Density</label>
              <select
                name="particleDensity"
                value={settings?.particleDensity || 'medium'}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              >
                <option value="low">Low Density (60 Particles)</option>
                <option value="medium">Medium Density (140 Particles)</option>
                <option value="high">High Density (250 Particles)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Animation Intensity & Custom Cursor
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Animation Intensity</label>
              <select
                name="animationIntensity"
                value={settings?.animationIntensity || 'medium'}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              >
                <option value="off">Off (Static Accessibility)</option>
                <option value="low">Low (Subtle Fades Only)</option>
                <option value="medium">Medium (Recommended Balance)</option>
                <option value="high">High (Full Motion Effects)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Cursor Style</label>
              <select
                name="cursorStyle"
                value={settings?.cursorStyle || 'combined'}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              >
                <option value="dot">Dot Only</option>
                <option value="ring">Trailing Ring Only</option>
                <option value="spotlight">Spotlight Only</option>
                <option value="combined">Combined Dot & Trailing Ring</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button onClick={handleReset} className="px-4 py-2 rounded-xl border border-light-border dark:border-dark-border text-xs font-semibold">
            Reset to Recommended Defaults
          </button>
        </div>
      </div>

      {/* Live Preview Split Column */}
      {showPreview && (
        <div className="h-[750px] sticky top-20">
          <LivePreviewPanel targetUrl="/preview/site" onClose={() => setShowPreview(false)} />
        </div>
      )}

    </div>
  );
};
