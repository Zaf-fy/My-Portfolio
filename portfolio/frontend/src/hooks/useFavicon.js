import { useEffect } from 'react';
import { fetchSettings } from '../services/api';

export const updateDocumentFavicon = (faviconUrl) => {
  if (!faviconUrl) return;

  const appFavicon = document.getElementById('app-favicon');
  if (appFavicon) {
    appFavicon.href = faviconUrl;
  }

  const selectors = ["link[rel*='icon']", "link[rel='shortcut icon']", "link[rel='apple-touch-icon']"];
  let links = document.querySelectorAll(selectors.join(','));

  if (links.length === 0) {
    const link = document.createElement('link');
    link.rel = 'shortcut icon';
    document.getElementsByTagName('head')[0].appendChild(link);
    links = [link];
  }

  links.forEach((link) => {
    link.href = faviconUrl;
  });
};

export const useFavicon = () => {
  useEffect(() => {
    let isMounted = true;
    fetchSettings()
      .then((res) => {
        if (isMounted && res?.data?.favicon?.url) {
          updateDocumentFavicon(res.data.favicon.url);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);
};
