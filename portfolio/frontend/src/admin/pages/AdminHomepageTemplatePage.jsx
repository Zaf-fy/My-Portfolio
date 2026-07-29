import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { HomepageTemplateCard } from '../components/homepageTemplates/HomepageTemplateCard';
import { TemplatePublishDialog } from '../components/homepageTemplates/TemplatePublishDialog';
import { TemplateRestoreDialog } from '../components/homepageTemplates/TemplateRestoreDialog';
import { useAdminAuth } from '../context/AdminAuthContext';
import {
  fetchAdminHomepageTemplateApi,
  updateHomepageTemplateDraftApi,
  publishHomepageTemplateApi,
  restoreHomepageTemplateApi
} from '../services/adminApi';
import toast from 'react-hot-toast';
import { HiTemplate, HiRefresh, HiExternalLink, HiCheckCircle } from 'react-icons/hi';

export const AdminHomepageTemplatePage = () => {
  const navigate = useNavigate();
  const { admin } = useAdminAuth();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [publishing, setPublishing] = useState(false);
  const [restoring, setRestoring] = useState(false);

  const [publishTarget, setPublishTarget] = useState(null);
  const [showRestoreModal, setShowRestoreModal] = useState(false);

  const canPublish = admin?.role === 'super_admin' || admin?.permissions?.settings?.publishHomepageTemplate !== false;
  const canEdit = admin?.role === 'super_admin' || admin?.permissions?.settings?.edit !== false;

  const loadData = async () => {
    try {
      const res = await fetchAdminHomepageTemplateApi();
      if (res?.success) {
        setData(res.data);
      }
    } catch (err) {
      toast.error('Failed to load homepage template settings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveDraft = async (templateId) => {
    try {
      const res = await updateHomepageTemplateDraftApi(templateId);
      if (res?.success) {
        toast.success(`Saved "${templateId}" as draft.`);
        loadData();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to save draft.');
    }
  };

  const handleConfirmPublish = async () => {
    if (!publishTarget) return;
    setPublishing(true);
    try {
      const res = await publishHomepageTemplateApi(publishTarget);
      if (res?.success) {
        toast.success(`Published "${publishTarget}" homepage template successfully!`);
        setPublishTarget(null);
        loadData();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to publish template.');
    } finally {
      setPublishing(false);
    }
  };

  const handleConfirmRestore = async () => {
    setRestoring(true);
    try {
      const res = await restoreHomepageTemplateApi();
      if (res?.success) {
        toast.success(`Restored homepage template to "${res.data.activeTemplate}"!`);
        setShowRestoreModal(false);
        loadData();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to restore previous template.');
    } finally {
      setRestoring(false);
    }
  };

  const handlePreview = (templateId) => {
    navigate(`/admin/preview/homepage/${templateId}`);
  };

  if (loading) return <AdminPageLoader />;

  const activeTemplate = data?.activeTemplate || 'classic';
  const draftTemplate = data?.draftTemplate || activeTemplate;
  const previousTemplate = data?.previousTemplate || 'classic';
  const availableTemplates = data?.availableTemplates || [];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-border dark:border-dark-border pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-accent-primary/10 text-accent-primary">
              <HiTemplate className="w-6 h-6" />
            </div>
            <h1 className="font-display font-bold text-2xl text-light-text dark:text-dark-text">
              Homepage Template Manager
            </h1>
          </div>
          <p className="text-xs text-light-muted dark:text-dark-muted mt-1.5">
            Switch between Classic and Terminal homepage designs. Only published templates affect live public visitors.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border text-xs font-bold text-light-text dark:text-dark-text flex items-center gap-1.5 hover:border-accent-primary transition-all"
          >
            <span>View Public Site</span>
            <HiExternalLink className="w-4 h-4 text-accent-primary" />
          </a>

          {canPublish && activeTemplate !== previousTemplate && (
            <button
              onClick={() => setShowRestoreModal(true)}
              className="px-4 py-2.5 rounded-xl bg-purple-600/10 text-purple-400 border border-purple-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-purple-600 hover:text-white transition-all"
            >
              <HiRefresh className="w-4 h-4" />
              <span>Restore Previous ({previousTemplate})</span>
            </button>
          )}
        </div>
      </div>

      {/* Published Active Banner */}
      <div className="p-5 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <HiCheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
          <div>
            <p className="text-sm font-bold text-white">
              Currently Live Template: <span className="uppercase text-emerald-400">{activeTemplate} Portfolio</span>
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              Public visitors on <span className="font-mono text-cyan-400">/</span> will view the {activeTemplate} layout.
            </p>
          </div>
        </div>
      </div>

      {/* Template Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {availableTemplates.map((tmpl) => (
          <HomepageTemplateCard
            key={tmpl.id}
            template={tmpl}
            isActive={tmpl.id === activeTemplate}
            isDraft={tmpl.id === draftTemplate}
            onPreview={handlePreview}
            onSaveDraft={handleSaveDraft}
            onPublish={(id) => setPublishTarget(id)}
            canPublish={canPublish}
            canEdit={canEdit}
          />
        ))}
      </div>

      {/* Confirmation Modals */}
      <TemplatePublishDialog
        isOpen={!!publishTarget}
        onClose={() => setPublishTarget(null)}
        onConfirm={handleConfirmPublish}
        templateName={publishTarget === 'terminal' ? 'Terminal Portfolio' : 'Classic Portfolio'}
        loading={publishing}
      />

      <TemplateRestoreDialog
        isOpen={showRestoreModal}
        onClose={() => setShowRestoreModal(false)}
        onConfirm={handleConfirmRestore}
        previousTemplateName={previousTemplate === 'terminal' ? 'Terminal Portfolio' : 'Classic Portfolio'}
        loading={restoring}
      />
    </div>
  );
};
