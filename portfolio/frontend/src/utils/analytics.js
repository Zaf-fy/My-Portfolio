import { trackAnalyticsEvent } from '../services/api';

const getSessionId = () => {
  let sessionId = localStorage.getItem('portfolio_session_id');
  if (!sessionId) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem('portfolio_session_id', sessionId);
  }
  return sessionId;
};

export const logPageView = (pagePath) => {
  try {
    trackAnalyticsEvent({
      sessionId: getSessionId(),
      eventType: 'page_view',
      pagePath: pagePath || window.location.pathname,
      referrer: document.referrer || '',
      deviceType: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
      browser: navigator.userAgent
    }).catch(() => {});
  } catch (e) {}
};

export const logProjectView = (projectId, pagePath) => {
  try {
    trackAnalyticsEvent({
      sessionId: getSessionId(),
      eventType: 'project_view',
      pagePath: pagePath || window.location.pathname,
      projectId,
      deviceType: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop'
    }).catch(() => {});
  } catch (e) {}
};

export const logResumeDownload = () => {
  try {
    trackAnalyticsEvent({
      sessionId: getSessionId(),
      eventType: 'resume_download',
      pagePath: window.location.pathname
    }).catch(() => {});
  } catch (e) {}
};

export const logExternalClick = (url) => {
  try {
    trackAnalyticsEvent({
      sessionId: getSessionId(),
      eventType: 'external_link_click',
      pagePath: window.location.pathname,
      metadata: { url }
    }).catch(() => {});
  } catch (e) {}
};
