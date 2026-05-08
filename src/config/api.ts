const LOCAL_WORKER_API_URL = 'http://localhost:8787/api';
const DEPLOYED_WORKER_API_URL = 'https://udc-applications-worker.undash-cop2737.workers.dev/api';

// API configuration:
// 1) If VITE_API_BASE_URL is provided, use it.
// 2) In dev, use localhost worker only when VITE_USE_LOCAL_API=true.
// 3) Otherwise default to deployed worker to avoid localhost fetch failures.
const getApiUrl = () => {
  const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim();
  if (configuredApiUrl) {
    return configuredApiUrl.replace(/\/$/, '');
  }

  if (import.meta.env.DEV && import.meta.env.VITE_USE_LOCAL_API === 'true') {
    return LOCAL_WORKER_API_URL;
  }

  return DEPLOYED_WORKER_API_URL;
};

export const API_BASE_URL = getApiUrl();

// API endpoints
export const API_ENDPOINTS = {
  APPLICATIONS: `${API_BASE_URL}/applications`,
  HEALTH: `${API_BASE_URL}/health`
} as const;
