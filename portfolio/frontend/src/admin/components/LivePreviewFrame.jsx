import React, { useRef, useEffect } from 'react';
import { useLivePreview } from '../../context/PreviewContext';

export const LivePreviewFrame = ({ targetUrl = '/preview/site' }) => {
  const iframeRef = useRef(null);
  const { deviceWidth, previewPayload, previewTheme, previewMotion } = useLivePreview();

  useEffect(() => {
    if (!iframeRef.current || !previewPayload) return;

    const timer = setTimeout(() => {
      try {
        iframeRef.current.contentWindow?.postMessage(
          {
            ...previewPayload,
            themeOverride: previewTheme,
            motionOverride: previewMotion
          },
          window.location.origin
        );
      } catch (err) {
        console.error('postMessage error:', err);
      }
    }, 150); // 150ms debounce

    return () => clearTimeout(timer);
  }, [previewPayload, previewTheme, previewMotion]);

  return (
    <div className="flex-1 bg-slate-950 p-4 flex items-center justify-center overflow-auto">
      <div
        className="h-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 transition-all duration-300 flex flex-col"
        style={{ width: deviceWidth, maxWidth: '100%' }}
      >
        <iframe
          ref={iframeRef}
          src={targetUrl}
          title="Live Portfolio Preview Frame"
          className="w-full h-full border-none bg-transparent"
        />
      </div>
    </div>
  );
};
