import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { HomePage } from './HomePage';
import { ProjectDetailsPage } from './ProjectDetailsPage';
import { BlogDetailsPage } from './BlogDetailsPage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const PreviewPage = () => {
  const { type, identifier } = useParams();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [livePayload, setLivePayload] = useState(null);
  const [draftData, setDraftData] = useState(null);
  const [loading, setLoading] = useState(!!token);
  const [errorMsg, setErrorMsg] = useState('');

  // 1. Listen for postMessage unsaved form updates from Admin iframe
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data && event.data.type === 'PORTFOLIO_PREVIEW_UPDATE') {
        setLivePayload(event.data.payload);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // 2. Fetch signed draft preview object if token is present
  useEffect(() => {
    if (token && type && identifier) {
      const fetchDraft = async () => {
        setLoading(true);
        try {
          const res = await axios.get(`${API_BASE_URL}/preview/${type}/${identifier}?token=${token}`);
          if (res.data?.success) {
            setDraftData(res.data.data);
          }
        } catch (err) {
          setErrorMsg(err.response?.data?.message || 'Preview link expired or invalid.');
        } finally {
          setLoading(false);
        }
      };
      fetchDraft();
    }
  }, [type, identifier, token]);

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8 flex items-center justify-center text-center">
        <div className="max-w-md space-y-4 p-8 rounded-3xl border border-red-500/30 bg-slate-900 shadow-2xl">
          <p className="text-red-500 font-bold text-lg">Preview Authorization Failed</p>
          <p className="text-xs text-slate-400">{errorMsg}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* NoIndex Security Tag */}
      <meta name="robots" content="noindex,nofollow" />

      {/* Unsaved Form Preview Banner */}
      <div className="bg-amber-500 text-slate-950 py-1 px-4 text-center text-xs font-extrabold uppercase tracking-wider sticky top-0 z-50">
        Live CMS Preview Mode {token ? '(Signed Draft Token)' : '(Unsaved PostMessage)'}
      </div>

      {type === 'project' ? (
        <ProjectDetailsPage previewData={livePayload || draftData} />
      ) : type === 'blog' ? (
        <BlogDetailsPage previewData={livePayload || draftData} />
      ) : (
        <HomePage previewData={livePayload || draftData} />
      )}
    </div>
  );
};
