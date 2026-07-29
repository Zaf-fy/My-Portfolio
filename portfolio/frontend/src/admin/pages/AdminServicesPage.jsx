import React, { useEffect, useState } from 'react';
import { fetchAdminServices, createAdminServiceApi, updateAdminServiceApi, deleteAdminServiceApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    fullDescription: '',
    icon: ''
  });

  const loadServices = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminServices();
      if (res?.success) setServices(res.data);
    } catch (err) {
      toast.error('Failed to load services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleOpenCreate = () => {
    setEditingService(null);
    setFormData({ title: '', shortDescription: '', fullDescription: '', icon: '' });
    setModalOpen(true);
  };

  const handleOpenEdit = (srv) => {
    setEditingService(srv);
    setFormData({
      title: srv.title,
      shortDescription: srv.shortDescription,
      fullDescription: srv.fullDescription || '',
      icon: srv.icon || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.shortDescription) {
      toast.error('Title and Short Description are required.');
      return;
    }

    try {
      const res = editingService
        ? await updateAdminServiceApi(editingService._id, formData)
        : await createAdminServiceApi(formData);

      if (res?.success) {
        toast.success(`Service ${editingService ? 'updated' : 'created'} successfully!`);
        setModalOpen(false);
        loadServices();
      }
    } catch (err) {
      toast.error(err.message || 'Error saving service.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteAdminServiceApi(deleteTarget._id);
      if (res?.success) {
        toast.success('Service deleted.');
        setDeleteTarget(null);
        loadServices();
      }
    } catch (err) {
      toast.error('Failed to delete service.');
    }
  };

  const columns = [
    { header: 'Service Title', accessor: 'title' },
    { header: 'Short Description', accessor: 'shortDescription' },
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
            Services Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Manage offered professional engineering & consulting services.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      <DataTable columns={columns} data={services} loading={loading} />

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {editingService ? 'Edit Service' : 'Add Service'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Service Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Full-Stack Web Development"
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Short Description *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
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
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Service"
        message={`Delete service '${deleteTarget?.title}'?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
