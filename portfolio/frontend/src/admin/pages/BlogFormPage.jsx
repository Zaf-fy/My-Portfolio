import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchAdminBlogById, createAdminBlogApi, updateAdminBlogApi } from '../services/adminApi';
import { ImageUploader } from '../components/ImageUploader';
import { AdminPageLoader } from '../components/AdminPageLoader';
import toast from 'react-hot-toast';

export const BlogFormPage = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [coverFile, setCoverFile] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    customSlug: '',
    excerpt: '',
    content: '',
    category: 'Engineering',
    tags: '',
    status: 'draft',
    featured: false
  });

  useEffect(() => {
    if (isEdit) {
      const loadBlog = async () => {
        try {
          const res = await fetchAdminBlogById(id);
          if (res?.success) {
            const b = res.data;
            setFormData({
              title: b.title,
              customSlug: b.slug || '',
              excerpt: b.excerpt,
              content: b.content,
              category: b.category || 'Engineering',
              tags: Array.isArray(b.tags) ? b.tags.join(', ') : '',
              status: b.status || 'draft',
              featured: b.featured || false,
              coverImage: b.coverImage
            });
          }
        } catch (err) {
          toast.error('Failed to load blog post.');
        } finally {
          setLoading(false);
        }
      };
      loadBlog();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.excerpt || !formData.content) {
      toast.error('Title, Excerpt, and Article Content are required.');
      return;
    }

    setSaving(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      if (coverFile) data.append('coverImage', coverFile);

      const res = isEdit
        ? await updateAdminBlogApi(id, data)
        : await createAdminBlogApi(data);

      if (res?.success) {
        toast.success(`Blog post ${isEdit ? 'updated' : 'created'} successfully!`);
        navigate('/admin/blogs');
      }
    } catch (err) {
      toast.error(err.message || 'Error saving blog post.');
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
            {isEdit ? `Edit Article: ${formData.title}` : 'Write New Blog Article'}
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Publish technical posts and tutorials with Cloudinary cover art.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30 disabled:opacity-50"
        >
          {saving ? 'Saving...' : isEdit ? 'Update Post' : 'Save Article'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Article Title *</label>
              <input
                type="text"
                required
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Building Scalable Microservices with Node.js & Atlas"
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Custom Slug</label>
              <input
                type="text"
                name="customSlug"
                value={formData.customSlug}
                onChange={handleChange}
                placeholder="e.g. building-scalable-microservices"
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Engineering, Tutorial, Architecture"
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              >
                <option value="draft">Draft (Hidden)</option>
                <option value="published">Published (Public)</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Tags (Comma Separated)</label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="Nodejs, MongoDB, Express"
                className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Excerpt *</label>
            <textarea
              required
              rows={2}
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Short summary for list cards"
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>

          <ImageUploader
            label="Cover Image (Cloudinary)"
            currentUrl={formData.coverImage?.url}
            onFileSelect={(file) => setCoverFile(file)}
          />

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Article Body Content (Markdown / HTML) *</label>
            <textarea
              required
              rows={12}
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write full article body text in Markdown or HTML..."
              className="w-full px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg font-mono text-sm leading-relaxed"
            />
          </div>
        </div>
      </form>
    </div>
  );
};
