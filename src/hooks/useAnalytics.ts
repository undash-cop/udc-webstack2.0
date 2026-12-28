import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { readViteEnv } from '../utils/readViteEnv';

// Google Analytics configuration
const ve = readViteEnv() as ImportMetaEnv & { VITE_GA_TRACKING_ID?: string };
const GA_TRACKING_ID = ve.VITE_GA_TRACKING_ID || (ve.PROD ? 'G-XH87NX4L87' : '');
const IS_GA_ENABLED = Boolean(GA_TRACKING_ID) && GA_TRACKING_ID !== 'G-XXXXXXXXXX';

let analyticsLoaded = false;
let consentListenerAttached = false;

// Check if user has consented to analytics cookies
const hasAnalyticsConsent = (): boolean => {
  try {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) return false;
    const prefs = JSON.parse(consent) as { analytics?: boolean };
    return prefs.analytics === true;
  } catch {
    return false;
  }
};

const setGaDisabled = (disabled: boolean) => {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_TRACKING_ID}`] = disabled;
};

/** Loads Google Analytics only after explicit consent. Returns whether tracking is allowed. */
const ensureAnalytics = (): boolean => {
  if (typeof window === 'undefined' || !IS_GA_ENABLED || !hasAnalyticsConsent()) return false;
  setGaDisabled(false);
  if (analyticsLoaded) return true;

  analyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js requires the Arguments object rather than an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_TRACKING_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  document.head.appendChild(script);
  return true;
};

// Initialize Google Analytics — only after explicit cookie consent (GDPR/DPDPA compliance)
export const initializeAnalytics = () => {
  if (typeof window === 'undefined' || !IS_GA_ENABLED) return;
  ensureAnalytics();
  if (consentListenerAttached) return;
  consentListenerAttached = true;
  window.addEventListener('cookieConsentUpdated', () => {
    if (hasAnalyticsConsent()) {
      trackPageView(window.location.pathname + window.location.search);
    } else {
      setGaDisabled(true);
    }
  });
};

// Track page views
export const trackPageView = (url: string, title?: string) => {
  if (!ensureAnalytics()) return;
  window.gtag('event', 'page_view', {
    page_path: url,
    page_location: window.location.href,
    page_title: title || document.title,
  });
};

type AnalyticsEventPayload = {
  event_category: string;
  event_label?: string;
  value?: number;
  page_path?: string;
  content_type?: string;
  content_id?: string;
  experiment_id?: string;
  model_name?: string;
};

const allowedEventCategories = new Set([
  'engagement',
  'form',
  'button',
  'site_search',
  'download',
  'outbound_link',
  'performance',
  'content',
  'ai_insight'
]);

// Track custom events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (!ensureAnalytics()) return;
  if (!allowedEventCategories.has(category)) {
    console.warn(`Analytics category "${category}" is not in the event dictionary`);
  }
  const payload: AnalyticsEventPayload = {
    event_category: category,
    event_label: label,
    value: value,
    page_path: window.location.pathname
  };
  window.gtag('event', action, payload);
};

// Track conversions
export const trackConversion = (conversionId: string, value?: number, currency = 'USD') => {
  if (ensureAnalytics()) {
    window.gtag('event', 'conversion', {
      send_to: conversionId,
      value: value,
      currency: currency,
    });
  }
};

// Track user engagement
export const trackEngagement = (action: string, element: string) => {
  trackEvent(action, 'engagement', element);
};

// Track button clicks
export const trackButtonClick = (buttonName: string, location: string) => {
  trackEvent('click', 'button', `${buttonName}_${location}`);
};

// Track search queries
export const trackSearch = (query: string, resultsCount: number) => {
  trackEvent('search', 'site_search', query, resultsCount);
};

// Track downloads
export const trackDownload = (fileName: string, fileType: string) => {
  trackEvent('file_download', 'download', `${fileName}.${fileType}`);
};

// Track outbound links
export const trackOutboundLink = (_url: string, linkText: string) => {
  trackEvent('click', 'outbound_link', linkText);
};

export const trackContentView = (contentType: 'blog' | 'case_study' | 'resource' | 'product', contentId: string) => {
  if (!ensureAnalytics()) return;
  const payload: AnalyticsEventPayload = {
    event_category: 'content',
    content_type: contentType,
    content_id: contentId,
    page_path: window.location.pathname
  };
  window.gtag('event', 'content_view', payload);
};

export const trackAIInsightEvent = (action: string, modelName: string, experimentId?: string) => {
  if (!ensureAnalytics()) return;
  const payload: AnalyticsEventPayload = {
    event_category: 'ai_insight',
    model_name: modelName,
    experiment_id: experimentId,
    page_path: window.location.pathname
  };
  window.gtag('event', action, payload);
};

// Custom hook for automatic page view tracking
export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page view on route change
    trackPageView(location.pathname + window.location.search);
  }, [location.pathname]);

  return {
    trackEvent,
    trackConversion,
    trackEngagement,
    trackButtonClick,
    trackSearch,
    trackDownload,
    trackOutboundLink,
    trackContentView,
    trackAIInsightEvent,
  };
};

// Declare gtag function for TypeScript
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}
