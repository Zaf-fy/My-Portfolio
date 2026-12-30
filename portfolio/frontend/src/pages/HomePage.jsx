import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useHomePageData } from '../hooks/useHomePageData';
import { HomeTemplateRenderer } from '../homeTemplates/HomeTemplateRenderer';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import api from '../services/api';

export const HomePage = ({ previewData, previewTemplate }) => {
  const outletContext = useOutletContext();
  const templateFromOutlet = outletContext?.activeTemplate;

  const { data, loading, error, refetch } = useHomePageData(previewData);
  const [activeTemplate, setActiveTemplate] = useState(
    previewTemplate || templateFromOutlet || 'classic'
  );
  const [templateLoading, setTemplateLoading] = useState(!previewTemplate && !templateFromOutlet);

  useEffect(() => {
    if (previewTemplate) {
      setActiveTemplate(previewTemplate);
      setTemplateLoading(false);
      return;
    }

    if (templateFromOutlet) {
      setActiveTemplate(templateFromOutlet);
      setTemplateLoading(false);
      return;
    }

    let isMounted = true;
    api.get('/public/homepage-template')
      .then((res) => {
        if (isMounted && res?.data?.activeTemplate) {
          setActiveTemplate(res.data.activeTemplate);
        }
      })
      .catch(() => {
        if (isMounted) setActiveTemplate('classic');
      })
      .finally(() => {
        if (isMounted) setTemplateLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [previewTemplate, templateFromOutlet]);

  if (loading || templateLoading) return <PageLoader />;
  if (error && !data) return <ErrorState message={error} onRetry={refetch} />;

  return <HomeTemplateRenderer template={activeTemplate} data={data} />;
};
