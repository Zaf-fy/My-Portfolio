import React, { useEffect, useState } from 'react';
import { fetchAdminProfile, updateAdminProfileApi } from '../services/adminApi';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { ImageUploader } from '../components/ImageUploader';
import { FileUploader } from '../components/FileUploader';
import toast from 'react-hot-toast';

export const AdminProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  const [astralCharacterImageFile, setAstralCharacterImageFile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetchAdminProfile();
        if (res?.success) setProfile(res.data);
      } catch (err) {
        toast.error(err.message || 'Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.keys(profile).forEach((key) => {
        if (typeof profile[key] === 'object' && profile[key] !== null) {
          formData.append(key, JSON.stringify(profile[key]));
        } else {
          formData.append(key, profile[key]);
        }
      });

      if (profileImageFile) formData.append('profileImage', profileImageFile);
      if (astralCharacterImageFile) formData.append('astralCharacterImage', astralCharacterImageFile);
      if (resumeFile) formData.append('resume', resumeFile);

      const res = await updateAdminProfileApi(formData);
      if (res?.success) {
        setProfile(res.data);
        if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
          const channel = new BroadcastChannel('portfolio-profile');
          channel.postMessage({ type: 'ASTRAL_CHARACTER_UPDATED', updatedAt: Date.now() });
          channel.close();
        }
        toast.success('Main profile updated successfully!');
      }
    } catch (err) {
      toast.error(err.message || 'Error updating profile.');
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
            Manage Main Portfolio Profile
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Update personal bio, professional titles, Cloudinary avatar, Astral Realm character & PDF resume.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30 hover:bg-accent-primary/90 transition-all disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Profile Changes'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Media Uploads Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm">
          <ImageUploader
            label="Classic/Terminal Profile Avatar"
            currentUrl={profile?.profileImage?.url || ''}
            onFileSelect={(file) => setProfileImageFile(file)}
            onRemove={() => {
              setProfileImageFile(null);
              setProfile((prev) => ({ ...prev, profileImage: { url: '', publicId: '' } }));
            }}
          />
          <FileUploader
            label="Resume PDF Document (Cloudinary)"
            currentUrl={profile?.resume?.url}
            fileName={profile?.resume?.fileName}
            onFileSelect={(file) => setResumeFile(file)}
          />
        </div>

        {/* Astral Realm Character & Template Controls */}
        <div className="p-6 rounded-3xl border border-purple-500/30 bg-purple-950/20 dark:bg-purple-950/40 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
            <div>
              <h2 className="font-display font-bold text-lg text-purple-300 flex items-center gap-2">
                <span>✦ Astral Realm Character & Display Settings</span>
              </h2>
              <p className="text-xs text-purple-400">Configure separate Astral Realm character photo cutout, focal points, and animation intensity.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploader
              label="Astral Realm Character Image (PNG/WebP/JPG)"
              currentUrl={profile?.astralCharacterImage?.url || ''}
              onFileSelect={(file) => setAstralCharacterImageFile(file)}
              onRemove={() => {
                setAstralCharacterImageFile(null);
                setProfile((prev) => ({ ...prev, astralCharacterImage: { url: '', publicId: '' } }));
              }}
            />

            <div className="space-y-4 text-xs text-slate-200">
              <div className="space-y-1">
                <label className="font-semibold text-purple-300">Focal Point X ({profile?.astralCharacterFocalX ?? 50}%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  name="astralCharacterFocalX"
                  value={profile?.astralCharacterFocalX ?? 50}
                  onChange={handleChange}
                  className="w-full accent-purple-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-purple-300">Focal Point Y ({profile?.astralCharacterFocalY ?? 45}%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  name="astralCharacterFocalY"
                  value={profile?.astralCharacterFocalY ?? 45}
                  onChange={handleChange}
                  className="w-full accent-purple-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-purple-300">Scale Factor ({profile?.astralCharacterScale ?? 1}x)</label>
                <input
                  type="range"
                  min="0.8"
                  max="1.8"
                  step="0.05"
                  name="astralCharacterScale"
                  value={profile?.astralCharacterScale ?? 1}
                  onChange={handleChange}
                  className="w-full accent-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="font-semibold text-purple-300">Particle Density</label>
                  <select
                    name="astralParticleIntensity"
                    value={profile?.astralParticleIntensity || 'normal'}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-purple-500/30 bg-slate-900 text-xs text-slate-100"
                  >
                    <option value="off">Off</option>
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-purple-300">Animation Speed</label>
                  <select
                    name="astralAnimationIntensity"
                    value={profile?.astralAnimationIntensity || 'normal'}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-purple-500/30 bg-slate-900 text-xs text-slate-100"
                  >
                    <option value="off">Off</option>
                    <option value="subtle">Subtle</option>
                    <option value="normal">Normal</option>
                    <option value="cinematic">Cinematic</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Details */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Personal & Contact Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Full Name</label>
              <input
                type="text"
                name="name"
                value={profile?.name || ''}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Email Address</label>
              <input
                type="email"
                name="email"
                value={profile?.email || ''}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={profile?.phone || ''}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Location</label>
              <input
                type="text"
                name="location"
                value={profile?.location || ''}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Headline</label>
            <input
              type="text"
              name="headline"
              value={profile?.headline || ''}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Short Biography</label>
            <textarea
              name="shortBio"
              rows={3}
              value={profile?.shortBio || ''}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Full Biography</label>
            <textarea
              name="fullBio"
              rows={6}
              value={profile?.fullBio || ''}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>
        </div>

      </form>
    </div>
  );
};
