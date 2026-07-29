import React, { useEffect, useState } from 'react';
import { fetchAdminEducation, createAdminEducationApi, updateAdminEducationApi, deleteAdminEducationApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminEducationPage = () => {
  const [educationList, setEducationList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState(null);

  const [formData, setFormData] = useState({
    institution: '',
    degree: '',
    fieldOfStudy: '',
    studyMode: 'Regular',
    startDate: '',
    endDate: '',
    currentlyStudying: false,
    grade: ''
  });

  const loadEducation = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminEducation();
      if (res?.success) setEducationList(res.data);
    } catch (err) {
      toast.error('Failed to load education records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEducation();
  }, []);

  const handleOpenCreate = () => {
    setEditingEdu(null);
    setFormData({
      institution: '',
      degree: '',
      fieldOfStudy: '',
      studyMode: 'Regular',
      startDate: '',
      endDate: '',
      currentlyStudying: false,
      grade: ''
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (edu) => {
    setEditingEdu(edu);
    setFormData({
      institution: edu.institution,
      degree: edu.degree,
      fieldOfStudy: edu.fieldOfStudy || '',
      studyMode: edu.studyMode || 'Regular',
      startDate: edu.startDate ? new Date(edu.startDate).toISOString().slice(0, 7) : '',
      endDate: edu.endDate ? new Date(edu.endDate).toISOString().slice(0, 7) : '',
      currentlyStudying: edu.currentlyStudying || false,
      grade: edu.grade || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.institution || !formData.degree) {
      toast.error('Institution and Degree are required.');
      return;
    }

    try {
      const res = editingEdu
        ? await updateAdminEducationApi(editingEdu._id, formData)
        : await createAdminEducationApi(formData);

      if (res?.success) {
        toast.success(`Education record ${editingEdu ? 'updated' : 'created'} successfully!`);
        setModalOpen(false);
        loadEducation();
      }
    } catch (err) {
      toast.error(err.message || 'Error saving education record.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteAdminEducationApi(deleteTarget._id);
      if (res?.success) {
        toast.success('Education record deleted.');
        setDeleteTarget(null);
        loadEducation();
      }
    } catch (err) {
      toast.error('Failed to delete education record.');
    }
  };

  const columns = [
    { header: 'Degree', accessor: 'degree' },
    { header: 'Institution', accessor: 'institution' },
    { header: 'Field of Study', accessor: 'fieldOfStudy' },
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
            Education Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Manage academic qualifications, university degrees, and coursework.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      <DataTable columns={columns} data={educationList} loading={loading} />

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {editingEdu ? 'Edit Education' : 'Add Education'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Degree *</label>
                <input
                  type="text"
                  required
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  placeholder="e.g. Bachelor of Science in Computer Science"
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Institution *</label>
                <input
                  type="text"
                  required
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder="e.g. University of Technology"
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
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Education Record"
        message={`Delete education record '${deleteTarget?.degree}'?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
