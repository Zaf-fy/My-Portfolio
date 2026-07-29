import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchAdminProjectById, createAdminProjectApi, updateAdminProjectApi } from '../services/adminApi';
import { ImageUploader } from '../components/ImageUploader';
import { ScreenshotsUploader } from '../components/ScreenshotsUploader';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges';
import toast from 'react-hot-toast';

const sanitizeArrayItems = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.map((item) => {
    if (typeof item === 'object' && item !== null) {
      return item.name || item.title || item.label || String(item);
    }
    return String(item);
  });
};

export const ProjectFormPage = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    customSlug: '',
    shortDescription: '',
    fullDescription: '',
    businessProblem: '',
    solution: '',
    category: 'Full Stack',
    githubUrl: '',
    liveUrl: '',
    databaseUsed: 'MongoDB Atlas',
    status: 'draft',
    developmentStatus: 'completed',
    featured: false,
    technologies: [],
    features: [],
    challenges: []
  });

  const [techInput, setTechInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
  const [coverImageFile, setCoverImageFile] = useState(null);
  const [screenshotFiles, setScreenshotFiles] = useState([]);

  useUnsavedChanges(isDirty);

  useEffect(() => {
    if (isEdit) {
      const loadProject = async () => {
        try {
          const res = await fetchAdminProjectById(id);
          if (res?.success && res?.data) {
            const p = res.data;
            setFormData({
              ...p,
              category: typeof p.category === 'object' ? p.category?.name || 'Full Stack' : p.category || 'Full Stack',
              technologies: sanitizeArrayItems(p.technologies),
              features: sanitizeArrayItems(p.features),
              challenges: sanitizeArrayItems(p.challenges)
            });
          }
        } catch (err) {
          toast.error('Failed to load project details.');
        } finally {
          setLoading(false);
        }
      };
      loadProject();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setIsDirty(true);
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddTech = () => {
    if (techInput.trim()) {
      setIsDirty(true);
      setFormData((prev) => ({
        ...prev,
        technologies: [...(prev.technologies || []), techInput.trim()]
      }));
      setTechInput('');
    }
  };

  const handleRemoveTech = (idx) => {
    setIsDirty(true);
    setFormData((prev) => ({
      ...prev,
      technologies: (prev.technologies || []).filter((_, i) => i !== idx)
    }));
  };

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setIsDirty(true);
      setFormData((prev) => ({
        ...prev,
        features: [...(prev.features || []), featureInput.trim()]
      }));
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (idx) => {
    setIsDirty(true);
    setFormData((prev) => ({
      ...prev,
      features: (prev.features || []).filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.shortDescription) {
      toast.error('Please enter Title and Short Description.');
      return;
    }

    setSaving(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === 'coverImage' || key === 'screenshots') return;
        if (typeof formData[key] === 'object' && formData[key] !== null) {
          data.append(key, JSON.stringify(formData[key]));
        } else {
          data.append(key, formData[key] ?? '');
        }
      });

      if (coverImageFile) {
        data.append('coverImage', coverImageFile);
      } else if (formData.coverImage) {
        data.append('coverImage', JSON.stringify(formData.coverImage));
      }

      if (screenshotFiles.length > 0) {
        Array.from(screenshotFiles).forEach((f) => data.append('screenshots', f));
      } else if (formData.screenshots && formData.screenshots.length > 0) {
        data.append('screenshots', JSON.stringify(formData.screenshots));
      }

      const res = isEdit
        ? await updateAdminProjectApi(id, data)
        : await createAdminProjectApi(data);

      if (res?.success) {
        setIsDirty(false);
        toast.success(`Project ${isEdit ? 'updated' : 'created'} successfully!`);
        navigate('/admin/projects');
      }
    } catch (err) {
      toast.error(err.message || 'Error saving project.');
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
            {isEdit ? `Edit Project: ${formData.title}` : 'Create New Project'}
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Fill in details, upload Cloudinary assets, and choose draft or published status.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30 hover:bg-accent-primary/90 transition-all disabled:opacity-50"
        >
          {saving ? 'Saving Project...' : isEdit ? 'Update Project' : 'Publish Project'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Main Details */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Core Project Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Project Title *</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title || ''}
                onChange={handleChange}
                placeholder="e.g. NextGen SaaS Analytics Platform"
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-light-text dark:text-dark-text"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Custom Slug</label>
              <input
                type="text"
                name="customSlug"
                value={formData.customSlug || ''}
                onChange={handleChange}
                placeholder="e.g. nextgen-saas-platform"
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-light-text dark:text-dark-text"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Category</label>
              <select
                name="category"
                value={typeof formData.category === 'object' ? formData.category?.name || 'Full Stack' : formData.category || 'Full Stack'}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-light-text dark:text-dark-text"
              >
                <option value="Full Stack">Full Stack</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend & API">Backend & API</option>
                <option value="Mobile App">Mobile App</option>
                <option value="DevOps & Cloud">DevOps & Cloud</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Status</label>
              <select
                name="status"
                value={formData.status || 'draft'}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-light-text dark:text-dark-text"
              >
                <option value="draft">Draft (Hidden)</option>
                <option value="published">Published (Public)</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Featured</label>
              <div className="flex items-center gap-2 pt-3">
                <input
                  type="checkbox"
                  name="featured"
                  id="featured"
                  checked={Boolean(formData.featured)}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-accent-primary"
                />
                <label htmlFor="featured" className="text-xs font-semibold text-light-text dark:text-dark-text">
                  Feature on Homepage
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Short Description *</label>
            <textarea
              name="shortDescription"
              required
              rows={3}
              value={formData.shortDescription || ''}
              onChange={handleChange}
              placeholder="Brief summary for project cards"
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-light-text dark:text-dark-text"
            />
          </div>
        </div>

        {/* Cloudinary Media Row */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Cloudinary Cover Image & Screenshots
          </h2>

          <ImageUploader
            label="Main Project Cover Image"
            currentUrl={formData.coverImage?.url}
            onFileSelect={(file) => {
              setIsDirty(true);
              setCoverImageFile(file);
            }}
            onRemove={() => {
              setIsDirty(true);
              setCoverImageFile(null);
              setFormData((prev) => ({ ...prev, coverImage: null }));
            }}
          />

          <ScreenshotsUploader
            screenshots={formData.screenshots || []}
            onFilesSelect={(files) => {
              setIsDirty(true);
              setScreenshotFiles((prev) => [...Array.from(prev || []), ...files]);
            }}
            onRemoveScreenshot={(idx) => {
              setIsDirty(true);
              setFormData((prev) => ({
                ...prev,
                screenshots: (prev.screenshots || []).filter((_, i) => i !== idx)
              }));
            }}
          />
        </div>

        {/* Technologies List */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Technologies Used
          </h2>

          <div className="flex gap-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Add technology e.g. React, Node.js, Tailwind CSS"
              className="flex-1 px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-light-text dark:text-dark-text"
            />
            <button
              type="button"
              onClick={handleAddTech}
              className="px-4 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {(formData.technologies || []).map((tech, idx) => {
              const techLabel = typeof tech === 'object' && tech !== null ? tech.name || tech.title || String(tech) : String(tech);
              return (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-accent-primary/10 text-accent-primary text-xs font-semibold"
                >
                  {techLabel}
                  <button type="button" onClick={() => handleRemoveTech(idx)} className="hover:text-red-500">×</button>
                </span>
              );
            })}
          </div>
        </div>

        {/* Features List */}
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
            Key Features
          </h2>

          <div className="flex gap-2">
            <input
              type="text"
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              placeholder="Add key feature"
              className="flex-1 px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-light-text dark:text-dark-text"
            />
            <button
              type="button"
              onClick={handleAddFeature}
              className="px-4 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs"
            >
              Add
            </button>
          </div>

          <div className="space-y-2 pt-2">
            {(formData.features || []).map((feat, idx) => {
              const featLabel = typeof feat === 'object' && feat !== null ? feat.title || feat.name || String(feat) : String(feat);
              return (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-xs">
                  <span className="text-light-text dark:text-dark-text">{featLabel}</span>
                  <button type="button" onClick={() => handleRemoveFeature(idx)} className="text-red-500 font-bold hover:underline">Remove</button>
                </div>
              );
            })}
          </div>
        </div>

      </form>
    </div>
  );
};
