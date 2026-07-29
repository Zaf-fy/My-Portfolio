import React, { createContext, useContext, useState } from 'react';

const PreviewContext = createContext();

export const PreviewProvider = ({ children }) => {
  const [previewDevice, setPreviewDevice] = useState('desktop'); // mobile, tablet, laptop, desktop
  const [previewTheme, setPreviewTheme] = useState('dark');
  const [previewMotion, setPreviewMotion] = useState('normal'); // normal, reduced
  const [previewPayload, setPreviewPayload] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const deviceWidthMap = {
    mobile: '375px',
    tablet: '768px',
    laptop: '1024px',
    desktop: '100%'
  };

  const updatePreviewPayload = (module, payload) => {
    setPreviewPayload({
      type: 'PORTFOLIO_PREVIEW_UPDATE',
      module,
      payload
    });
  };

  return (
    <PreviewContext.Provider
      value={{
        previewDevice,
        setPreviewDevice,
        previewTheme,
        setPreviewTheme,
        previewMotion,
        setPreviewMotion,
        previewPayload,
        updatePreviewPayload,
        isPreviewOpen,
        setIsPreviewOpen,
        deviceWidth: deviceWidthMap[previewDevice] || '100%'
      }}
    >
      {children}
    </PreviewContext.Provider>
  );
};

export const useLivePreview = () => {
  const context = useContext(PreviewContext);
  if (!context) {
    throw new Error('useLivePreview must be used within a PreviewProvider');
  }
  return context;
};
