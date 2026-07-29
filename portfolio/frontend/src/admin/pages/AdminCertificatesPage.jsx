import React, { useEffect, useState } from 'react';
import { fetchAdminCertificates, createAdminCertificateApi, updateAdminCertificateApi, deleteAdminCertificateApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { ImageUploader } from '../components/ImageUploader';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash, HiExternalLink } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminCertificatesPage = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    issueDate: '',
    expiryDate: '',
    doesNotExpire: true,
    credentialId: '',
    verificationUrl: ''
  });

  const loadCertificates = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminCertificates();
      if (res?.success) setCertificates(res.data);
    } catch (err) {
      toast.error('Failed to load certificates.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCertificates();
  }, []);

  const handleOpenCreate = () => {
    setEditingCert(null);
    setImageFile(null);
    setFormData({
      title: '',
      issuer: '',
      issueDate: '',
      expiryDate: '',
      doesNotExpire: true,
      credentialId: '',
      verificationUrl: ''
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (cert) => {
    setEditingCert(cert);
    setImageFile(null);
    setFormData({
      title: cert.title,
      issuer: cert.issuer,
      issueDate: cert.issueDate ? new Date(cert.issueDate).toISOString().slice(0, 10) : '',
      expiryDate: cert.expiryDate ? new Date(cert.expiryDate).toISOString().slice(0, 10) : '',
      doesNotExpire: cert.doesNotExpire || false,
      credentialId: cert.credentialId || '',
      verificationUrl: cert.verificationUrl || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.issuer) {
      toast.error('Certificate Title and Issuer are required.');
      return;
    }

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      if (imageFile) data.append('certificateImage', imageFile);

      const res = editingCert
        ? await updateAdminCertificateApi(editingCert._id, data)
        : await createAdminCertificateApi(data);

      if (res?.success) {
        toast.success(`Certificate ${editingCert ? 'updated' : 'created'} successfully!`);
        setModalOpen(false);
        loadCertificates();
      }
    } catch (err) {
      toast.error(err.message || 'Error saving certificate.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteAdminCertificateApi(deleteTarget._id);
      if (res?.success) {
        toast.success('Certificate deleted.');
        setDeleteTarget(null);
        loadCertificates();
      }
    } catch (err) {
      toast.error('Failed to delete certificate.');
    }
  };

  const columns = [
    {
      header: 'Certificate Title',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 text-white font-bold flex items-center justify-center text-xs overflow-hidden flex-shrink-0">
            {row.certificateImage?.url ? (
              <img src={row.certificateImage.url} alt={row.title} className="w-full h-full object-cover" />
            ) : (
              row.title?.charAt(0)
            )}
          </div>
          <div>
            <p className="font-bold text-sm text-light-text dark:text-dark-text">{row.title}</p>
            <p className="text-xs text-light-muted dark:text-dark-muted">{row.issuer}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Verification',
      cell: (row) => (
        row.verificationUrl ? (
          <a href={row.verificationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-accent-primary font-semibold hover:underline">
            Verify <HiExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <span className="text-xs text-slate-400">N/A</span>
        )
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
            Certificate Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Upload and verify technical certifications with Cloudinary image storage.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          Add Certificate
        </button>
      </div>

      <DataTable columns={columns} data={certificates} loading={loading} />

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {editingCert ? 'Edit Certificate' : 'Add Certificate'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <ImageUploader
                label="Certificate Image (Cloudinary)"
                currentUrl={editingCert?.certificateImage?.url}
                onFileSelect={(file) => setImageFile(file)}
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Issuer *</label>
                <input
                  type="text"
                  required
                  value={formData.issuer}
                  onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                  placeholder="e.g. AWS, MongoDB University"
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Verification URL</label>
                <input
                  type="url"
                  value={formData.verificationUrl}
                  onChange={(e) => setFormData({ ...formData, verificationUrl: e.target.value })}
                  placeholder="https://..."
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
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Certificate"
        message={`Delete certificate '${deleteTarget?.title}'?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
