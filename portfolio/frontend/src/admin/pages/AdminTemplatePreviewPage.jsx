import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { HomeTemplateRenderer } from '../../homeTemplates/HomeTemplateRenderer';
import { useHomePageData } from '../../hooks/useHomePageData';
import { PageLoader } from '../../components/common/PageLoader';
import { HiArrowLeft, HiDesktopComputer, HiDeviceTablet, HiDeviceMobile, HiCheckCircle, HiSun, HiMoon } from 'react-icons/hi';
import { publishHomepageTemplateApi } from '../services/adminApi';
import toast from 'react-hot-toast';

export const AdminTemplatePreviewPage = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const targetTemplate = ['terminal', 'astral'].includes(templateId) ? templateId : 'classic';

  const { data, loading } = useHomePageData();
  const [deviceMode, setDeviceMode] = useState('desktop'); // desktop, laptop, tablet, mobile
  const [previewTheme, setPreviewTheme] = useState('dark');
  const [publishing, setPublishing] = useState(false);

  const deviceStyles = {
    desktop: 'w-full max-w-full min-h-screen rounded-none',
    laptop: 'w-full max-w-5xl h-[800px] rounded-3xl border-8 border-slate-800 shadow-2xl overflow-y-auto',
    tablet: 'w-full max-w-2xl h-[700px] rounded-3xl border-8 border-slate-800 shadow-2xl overflow-y-auto',
    mobile: 'w-full max-w-sm h-[650px] rounded-3xl border-8 border-slate-800 shadow-2xl overflow-y-auto'
  };

  const handlePublishCurrent = async () => {
    setPublishing(true);
    try {
      const res = await publishHomepageTemplateApi(targetTemplate);
      if (res?.success) {
        toast.success(`Published "${targetTemplate}" template!`);
        navigate('/admin/homepage-template');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to publish template.');
    } finally {
      setPublishing(false);
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/admin/homepage-template');
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${previewTheme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <title>Admin Preview - {targetTemplate.toUpperCase()} Template</title>
      </Helmet>

      {/* Admin Floating Control Toolbar */}
      <header className="sticky top-0 z-[100] px-6 py-3 bg-slate-900 border-b border-slate-800 shadow-xl backdrop-blur-md flex flex-wrap items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer relative z-[101]"
            title="Back to Previous Page"
          >
            <HiArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">Previewing: {targetTemplate.toUpperCase()}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                ADMIN_ONLY_PREVIEW
              </span>
            </div>
            <p className="text-[10px] text-slate-400">No public page-view analytics recorded in preview mode</p>
          </div>
        </div>

        {/* Device Mode Switchers */}
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl text-xs">
          <button
            onClick={() => setDeviceMode('desktop')}
            className={`p-2 rounded-lg transition-colors ${deviceMode === 'desktop' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
            title="Desktop"
          >
            <HiDesktopComputer className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeviceMode('tablet')}
            className={`p-2 rounded-lg transition-colors ${deviceMode === 'tablet' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
            title="Tablet"
          >
            <HiDeviceTablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeviceMode('mobile')}
            className={`p-2 rounded-lg transition-colors ${deviceMode === 'mobile' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
            title="Mobile"
          >
            <HiDeviceMobile className="w-4 h-4" />
          </button>
        </div>

        {/* Theme & Publish Action */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPreviewTheme(previewTheme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors"
            title="Toggle Preview Theme"
          >
            {previewTheme === 'dark' ? <HiSun className="w-5 h-5 text-yellow-400" /> : <HiMoon className="w-5 h-5 text-purple-400" />}
          </button>

          <button
            onClick={handlePublishCurrent}
            disabled={publishing}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 transition-all disabled:opacity-50"
          >
            <HiCheckCircle className="w-4 h-4" />
            <span>{publishing ? 'Publishing...' : 'Publish Template'}</span>
          </button>
        </div>
      </header>

      {/* Frame Container */}
      <main className={`flex justify-center items-center ${deviceMode === 'desktop' ? 'p-0 w-full' : 'p-4 sm:p-8'}`}>
        <div className={deviceStyles[deviceMode]}>
          <HomeTemplateRenderer template={targetTemplate} data={data} />
        </div>
      </main>
    </div>
  );
};
