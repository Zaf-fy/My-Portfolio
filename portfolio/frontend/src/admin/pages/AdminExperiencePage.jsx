import React, { useEffect, useState } from 'react';
import { fetchAdminExperiences, createAdminExperienceApi, updateAdminExperienceApi, deleteAdminExperienceApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminExperiencePage = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState(null);

  const [formData, setFormData] = useState({
    organisation: '',
    position: '',
    employmentType: 'Full-time',
    location: '',
    startDate: '',
    endDate: '',
    currentlyWorking: false,
    description: ''
  });

  const loadExperiences = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminExperiences();
      if (res?.success) setExperiences(res.data);
    } catch (err) {
      toast.error('Failed to load experiences.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExperiences();
  }, []);

  const handleOpenCreate = () => {
    setEditingExp(null);
    setFormData({
      organisation: '',
      position: '',
      employmentType: 'Full-time',
      location: '',
      startDate: '',
      endDate: '',
      currentlyWorking: false,
      description: ''
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (exp) => {
    setEditingExp(exp);
    setFormData({
      organisation: exp.organisation,
      position: exp.position,
      employmentType: exp.employmentType || 'Full-time',
      location: exp.location || '',
      startDate: exp.startDate ? new Date(exp.startDate).toISOString().slice(0, 7) : '',
      endDate: exp.endDate ? new Date(exp.endDate).toISOString().slice(0, 7) : '',
      currentlyWorking: exp.currentlyWorking || false,
      description: exp.description || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.organisation || !formData.position || !formData.startDate) {
      toast.error('Organisation, Position, and Start Date are required.');
      return;
    }

    try {
      const res = editingExp
        ? await updateAdminExperienceApi(editingExp._id, formData)
        : await createAdminExperienceApi(formData);

      if (res?.success) {
        toast.success(`Experience ${editingExp ? 'updated' : 'created'} successfully!`);
        setModalOpen(false);
        loadExperiences();
      }
    } catch (err) {
      toast.error(err.message || 'Error saving experience.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteAdminExperienceApi(deleteTarget._id);
      if (res?.success) {
        toast.success('Experience record deleted.');
        setDeleteTarget(null);
        loadExperiences();
      }
    } catch (err) {
      toast.error('Failed to delete experience.');
    }
  };

  const columns = [
    { header: 'Position', accessor: 'position' },
    { header: 'Organisation', accessor: 'organisation' },
    { header: 'Employment Type', accessor: 'employmentType' },
    {
      header: 'Period',
      cell: (row) => (
        <span className="text-xs text-light-muted dark:text-dark-muted font-medium">
          {row.startDate ? new Date(row.startDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : ''} -{' '}
          {row.currentlyWorking ? <strong className="text-emerald-500">Present</strong> : row.endDate ? new Date(row.endDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : ''}
        </span>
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
            Experience Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Manage career history, employment tenure, and technical responsibilities.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      <DataTable columns={columns} data={experiences} loading={loading} />

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {editingExp ? 'Edit Experience' : 'Add Experience'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Position *</label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="e.g. Senior Full Stack Engineer"
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Organisation *</label>
                  <input
                    type="text"
                    required
                    value={formData.organisation}
                    onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                    placeholder="e.g. TechCorp Labs"
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Start Date *</label>
                  <input
                    type="month"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">End Date</label>
                  <input
                    type="month"
                    disabled={formData.currentlyWorking}
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm disabled:opacity-40"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="currentlyWorking"
                  checked={formData.currentlyWorking}
                  onChange={(e) => setFormData({ ...formData, currentlyWorking: e.target.checked })}
                  className="w-4 h-4 rounded text-accent-primary"
                />
                <label htmlFor="currentlyWorking" className="text-xs font-semibold text-light-text dark:text-dark-text">
                  I currently work here (Displays "Present" publicly)
                </label>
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
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Experience"
        message={`Delete experience '${deleteTarget?.position} at ${deleteTarget?.organisation}'?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
