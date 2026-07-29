import React from 'react';
import { PreviewToolbar } from './PreviewToolbar';
import { LivePreviewFrame } from './LivePreviewFrame';

export const LivePreviewPanel = ({ targetUrl, onClose }) => {
  return (
    <div className="h-full flex flex-col border-l border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-2xl">
      <PreviewToolbar onClose={onClose} previewUrl={targetUrl} />
      <LivePreviewFrame targetUrl={targetUrl} />
    </div>
  );
};
