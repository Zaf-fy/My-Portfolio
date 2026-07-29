import React, { useEffect, useState } from 'react';
import { fetchAdminTestimonials, createAdminTestimonialApi, updateAdminTestimonialApi, deleteAdminTestimonialApi, toggleTestimonialApprovalApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { ImageUploader } from '../components/ImageUploader';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash, HiStar, HiCheckCircle, HiXCircle } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminTestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    company: '',
    message: '',
    rating: 5,
    isApproved: true,
    isFeatured: false
  });

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminTestimonials();
      if (res?.success) setTestimonials(res.data);
    } catch (err) {
      toast.error('Failed to load testimonials.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const handleOpenCreate = () => {
    setEditingTestimonial(null);
    setImageFile(null);
    setFormData({ name: '', designation: '', company: '', message: '', rating: 5, isApproved: true, isFeatured: false });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingTestimonial(item);
    setImageFile(null);
    setFormData({
      name: item.name,
      designation: item.designation || '',
      company: item.company || '',
      message: item.message,
      rating: item.rating || 5,
      isApproved: item.isApproved || false,
      isFeatured: item.isFeatured || false
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) {
      toast.error('Client name and message are required.');
      return;
    }

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      if (imageFile) data.append('profileImage', imageFile);

      const res = editingTestimonial
        ? await updateAdminTestimonialApi(editingTestimonial._id, data)
        : await createAdminTestimonialApi(data);

      if (res?.success) {
        toast.success(`Testimonial ${editingTestimonial ? 'updated' : 'created'} successfully!`);
        setModalOpen(false);
        loadTestimonials();
      }
    } catch (err) {
      toast.error(err.message || 'Error saving testimonial.');
    }
  };

  const handleToggleApproval = async (id) => {
    try {
      const res = await toggleTestimonialApprovalApi(id);
      if (res?.success) {
        toast.success('Testimonial approval status toggled.');
        loadTestimonials();
      }
    } catch (err) {
      toast.error('Error updating approval status.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteAdminTestimonialApi(deleteTarget._id);
      if (res?.success) {
        toast.success('Testimonial deleted.');
        setDeleteTarget(null);
        loadTestimonials();
      }
    } catch (err) {
      toast.error('Failed to delete testimonial.');
    }
  };

  const columns = [
    {
      header: 'Client Name',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent-primary text-white font-bold flex items-center justify-center text-xs overflow-hidden flex-shrink-0">
            {row.profileImage?.url ? (
              <img src={row.profileImage.url} alt={row.name} className="w-full h-full object-cover" />
            ) : (
              row.name?.charAt(0)
            )}
          </div>
          <div>
            <p className="font-bold text-sm text-light-text dark:text-dark-text">{row.name}</p>
            <p className="text-xs text-light-muted dark:text-dark-muted">{row.designation} {row.company ? `at ${row.company}` : ''}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Rating',
      cell: (row) => (
        <div className="flex items-center gap-1 text-amber-500">
          <HiStar className="w-4 h-4" />
          <span className="text-xs font-bold text-light-text dark:text-dark-text">{row.rating}/5</span>
        </div>
      )
    },
    {
      header: 'Approval',
      cell: (row) => (
        <button
          onClick={() => handleToggleApproval(row._id)}
          className={`flex items-center gap-1.5 text-xs font-bold ${row.isApproved ? 'text-emerald-500' : 'text-amber-500'}`}
        >
          {row.isApproved ? <HiCheckCircle className="w-4 h-4" /> : <HiXCircle className="w-4 h-4" />}
          {row.isApproved ? 'Approved' : 'Pending Review'}
        </button>
      )
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleOpenEdit(row)} className="p-2 rounded-xl border border-light-border dark:border-dark-border">
            <HiPencil className="w-4 h-4 text-light-text dark:text-dark-text" />
          </button>
          <button onClick={() => setDeleteTarget(row)} className="p-2 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10">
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
            Testimonials Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Review, approve, and display client testimonials and ratings.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          Add Testimonial
        </button>
      </div>

      <DataTable columns={columns} data={testimonials} loading={loading} />

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <ImageUploader
                label="Client Avatar Image"
                currentUrl={editingTestimonial?.profileImage?.url}
                onFileSelect={(file) => setImageFile(file)}
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Client Name *</label>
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
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Designation</label>
                  <input
                    type="text"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    placeholder="e.g. CTO"
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Acme Inc"
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Testimonial Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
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
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Testimonial"
        message={`Delete testimonial from '${deleteTarget?.name}'?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
