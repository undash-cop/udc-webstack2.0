import { readViteEnv } from '../utils/readViteEnv';

const LOCAL_RECRUITMENT_API = 'http://localhost:8000/api/v1/recruitment/public';
const DEFAULT_RECRUITMENT_API = 'https://app.undash-cop.com/api/v1/recruitment/public';

const getRecruitmentApiBase = () => {
  const env = readViteEnv() as ImportMetaEnv & {
    VITE_RECRUITMENT_API_BASE?: string;
    VITE_USE_STATIC_JOBS?: string;
  };
  const configured = env.VITE_RECRUITMENT_API_BASE?.trim();
  if (configured) {
    return configured.replace(/\/$/, '');
  }
  if (env.DEV && env.VITE_USE_STATIC_JOBS === 'true') {
    return '';
  }
  if (env.DEV) {
    return LOCAL_RECRUITMENT_API;
  }
  return DEFAULT_RECRUITMENT_API;
};

export const RECRUITMENT_API_BASE = getRecruitmentApiBase();

export const API_ENDPOINTS = {
  JOBS: RECRUITMENT_API_BASE ? `${RECRUITMENT_API_BASE}/jobs/` : '',
  jobBySlug: (slug: string) => (RECRUITMENT_API_BASE ? `${RECRUITMENT_API_BASE}/jobs/${slug}/` : ''),
  APPLICATIONS: RECRUITMENT_API_BASE ? `${RECRUITMENT_API_BASE}/applications/` : '',
  GENERAL_APPLICATIONS: RECRUITMENT_API_BASE ? `${RECRUITMENT_API_BASE}/general-applications/` : '',
  HEALTH: RECRUITMENT_API_BASE ? `${RECRUITMENT_API_BASE}/health/` : '',
} as const;

// Legacy worker fallback (deprecated after eup-suite cutover)
const LOCAL_WORKER_API_URL = 'http://localhost:8787/api';
const DEPLOYED_WORKER_API_URL = 'https://udc-applications-worker.undash-cop2737.workers.dev/api';

const getLegacyWorkerApiUrl = () => {
  const env = readViteEnv() as ImportMetaEnv & {
    VITE_API_BASE_URL?: string;
    VITE_USE_LOCAL_API?: string;
  };
  const configuredApiUrl = env.VITE_API_BASE_URL?.trim();
  if (configuredApiUrl) {
    return configuredApiUrl.replace(/\/$/, '');
  }
  if (env.DEV && env.VITE_USE_LOCAL_API === 'true') {
    return LOCAL_WORKER_API_URL;
  }
  return DEPLOYED_WORKER_API_URL;
};

export const LEGACY_API_BASE_URL = getLegacyWorkerApiUrl();
export const LEGACY_APPLICATIONS = `${LEGACY_API_BASE_URL}/applications`;

const LOCAL_MEETINGS_PUBLIC = 'http://localhost:8000/api/v1/meetings/public';
const DEFAULT_MEETINGS_PUBLIC = 'https://app.undash-cop.com/api/v1/meetings/public';
const DEFAULT_APP_BOOKING_ORIGIN = 'https://app.undash-cop.com';

const getMeetingsPublicBase = () => {
  const env = readViteEnv() as ImportMetaEnv & { VITE_MEETINGS_API_BASE?: string };
  const configured = env.VITE_MEETINGS_API_BASE?.trim();
  if (configured) return configured.replace(/\/$/, '');
  if (env.DEV) return LOCAL_MEETINGS_PUBLIC;
  return DEFAULT_MEETINGS_PUBLIC;
};

export const MEETINGS_PUBLIC_BASE = getMeetingsPublicBase();

export const getAppBookingOrigin = () => {
  const env = readViteEnv() as ImportMetaEnv & { VITE_APP_BOOKING_ORIGIN?: string };
  const configured = env.VITE_APP_BOOKING_ORIGIN?.trim();
  if (configured) return configured.replace(/\/$/, '');
  if (env.DEV) return 'http://localhost:3000';
  return DEFAULT_APP_BOOKING_ORIGIN;
};

export const DEMO_BOOKING_ENDPOINTS = {
  QUEUES: `${MEETINGS_PUBLIC_BASE}/queues/`,
  queueBookingUrl: (slug: string) => `${getAppBookingOrigin()}/meetings/book/queue/${slug}`,
} as const;
