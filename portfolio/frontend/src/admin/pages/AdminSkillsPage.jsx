import React, { useEffect, useState } from 'react';
import { fetchAdminSkills, createAdminSkillApi, updateAdminSkillApi, deleteAdminSkillApi, toggleSkillStatusApi } from '../services/adminApi';
import { DataTable } from '../components/DataTable';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { HiPlus, HiPencil, HiTrash, HiCheckCircle, HiXCircle } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AdminSkillsPage = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Frontend',
    level: 'Intermediate',
    icon: '',
    description: ''
  });

  const loadSkills = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminSkills({ category: categoryFilter });
      if (res?.success) setSkills(res.data);
    } catch (err) {
      toast.error('Failed to load skills.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, [categoryFilter]);

  const handleOpenCreate = () => {
    setEditingSkill(null);
    setFormData({ name: '', category: 'Frontend', level: 'Intermediate', icon: '', description: '' });
    setModalOpen(true);
  };

  const handleOpenEdit = (skill) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name,
      category: skill.category,
      level: skill.level || 'Intermediate',
      icon: skill.icon || '',
      description: skill.description || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) {
      toast.error('Skill name is required.');
      return;
    }

    try {
      const res = editingSkill
        ? await updateAdminSkillApi(editingSkill._id, formData)
        : await createAdminSkillApi(formData);

      if (res?.success) {
        toast.success(`Skill ${editingSkill ? 'updated' : 'created'} successfully!`);
        setModalOpen(false);
        loadSkills();
      }
    } catch (err) {
      toast.error(err.message || 'Error saving skill.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const res = await deleteAdminSkillApi(deleteTarget._id);
      if (res?.success) {
        toast.success(`Skill '${deleteTarget.name}' deleted.`);
        setDeleteTarget(null);
        loadSkills();
      }
    } catch (err) {
      toast.error('Failed to delete skill.');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      const res = await toggleSkillStatusApi(id);
      if (res?.success) {
        toast.success('Skill active status updated.');
        loadSkills();
      }
    } catch (err) {
      toast.error('Error toggling skill status.');
    }
  };

  const columns = [
    { header: 'Skill Name', accessor: 'name' },
    { header: 'Category', accessor: 'category' },
    {
      header: 'Proficiency Level',
      cell: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-semibold bg-accent-primary/10 text-accent-primary">
          {row.level}
        </span>
      )
    },
    {
      header: 'Status',
      cell: (row) => (
        <button
          onClick={() => handleToggleStatus(row._id)}
          className={`flex items-center gap-1.5 text-xs font-bold ${row.isActive ? 'text-emerald-500' : 'text-slate-400'}`}
        >
          {row.isActive ? <HiCheckCircle className="w-4 h-4" /> : <HiXCircle className="w-4 h-4" />}
          {row.isActive ? 'Active' : 'Inactive'}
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
            Skill Management
          </h1>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
            Manage technical proficiencies across Frontend, Backend, Tools & Databases.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30"
        >
          <HiPlus className="w-4 h-4" />
          Add Skill
        </button>
      </div>

      <DataTable columns={columns} data={skills} loading={loading} />

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {editingSkill ? 'Edit Skill' : 'Add New Skill'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Skill Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. React.js, Node.js"
                  className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Database">Database</option>
                    <option value="DevOps">DevOps</option>
                    <option value="Tools">Tools</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Level</label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Currently Learning">Currently Learning</option>
                  </select>
                </div>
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
                  Save Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Skill"
        message={`Are you sure you want to delete '${deleteTarget?.name}'?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
