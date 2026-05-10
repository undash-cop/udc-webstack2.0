import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { readViteEnv } from '../utils/readViteEnv';

// Google Analytics configuration
const ve = readViteEnv() as ImportMetaEnv & { VITE_GA_TRACKING_ID?: string };
const GA_TRACKING_ID = ve.VITE_GA_TRACKING_ID ?? 'G-XXXXXXXXXX';
const IS_GA_ENABLED = Boolean(GA_TRACKING_ID) && GA_TRACKING_ID !== 'G-XXXXXXXXXX';

// Lazy load Google Analytics only when needed
let analyticsLoaded = false;
let analyticsLoading = false;

const loadAnalytics = () => {
  if (analyticsLoaded || analyticsLoading || typeof window === 'undefined' || !IS_GA_ENABLED) {
    return;
  }
  
  analyticsLoading = true;
  
  // Load Google Analytics script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  script.onload = () => {
    analyticsLoaded = true;
    analyticsLoading = false;
    
    // Initialize gtag
    window.gtag = window.gtag || function(...args: unknown[]) {
      (window.gtag.q = window.gtag.q || []).push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_TRACKING_ID, {
      page_title: document.title,
      page_location: window.location.href,
    });
  };
  document.head.appendChild(script);
};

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

// Initialize Google Analytics — only after explicit cookie consent (GDPR/DPDPA compliance)
export const initializeAnalytics = () => {
  if (typeof window === 'undefined' || !IS_GA_ENABLED) return;

  // Only load if user has already consented
  if (hasAnalyticsConsent()) {
    loadAnalytics();
    return;
  }

  // Listen for future consent approval (set by CookieConsent component)
  const onConsentChanged = () => {
    if (hasAnalyticsConsent()) {
      loadAnalytics();
      window.removeEventListener('cookieConsentUpdated', onConsentChanged);
    }
  };
  window.addEventListener('cookieConsentUpdated', onConsentChanged);
};

// Track page views
export const trackPageView = (url: string, title?: string) => {
  if (typeof window !== 'undefined') {
    // Ensure analytics is loaded
    if (!analyticsLoaded) {
      loadAnalytics();
    }
    
    if (window.gtag && IS_GA_ENABLED) {
      window.gtag('config', GA_TRACKING_ID, {
        page_path: url,
        page_title: title || document.title,
      });
    }
  }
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
  if (typeof window !== 'undefined') {
    // Ensure analytics is loaded
    if (!analyticsLoaded) {
      loadAnalytics();
    }
    
    if (!allowedEventCategories.has(category)) {
      console.warn(`Analytics category "${category}" is not in the event dictionary`);
    }

    if (window.gtag && IS_GA_ENABLED) {
      const payload: AnalyticsEventPayload = {
        event_category: category,
        event_label: label,
        value: value,
        page_path: window.location.pathname
      };
      window.gtag('event', action, payload);
    }
  }
};

// Track conversions
export const trackConversion = (conversionId: string, value?: number, currency = 'USD') => {
  if (typeof window !== 'undefined' && window.gtag && IS_GA_ENABLED) {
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

// Track form submissions
export const trackFormSubmission = (formName: string, success = true) => {
  trackEvent(success ? 'form_submit_success' : 'form_submit_error', 'form', formName);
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
  if (typeof window === 'undefined' || !window.gtag || !IS_GA_ENABLED) return;
  const payload: AnalyticsEventPayload = {
    event_category: 'content',
    content_type: contentType,
    content_id: contentId,
    page_path: window.location.pathname
  };
  window.gtag('event', 'content_view', payload);
};

export const trackAIInsightEvent = (action: string, modelName: string, experimentId?: string) => {
  if (typeof window === 'undefined' || !window.gtag || !IS_GA_ENABLED) return;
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
    trackPageView(location.pathname + location.search);
  }, [location]);

  return {
    trackEvent,
    trackConversion,
    trackEngagement,
    trackFormSubmission,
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
    gtag: {
      (...args: unknown[]): void;
      q: unknown[][];
    };
  }
}
