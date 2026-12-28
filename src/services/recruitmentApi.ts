import jobOpeningsData, { getJobByParam as getStaticJobByParam } from '../data/jobOpeningsData';
import { API_ENDPOINTS, RECRUITMENT_API_BASE } from '../config/api';
import { normalizeJob } from '../utils/careersJobPostingSchema';
import { readViteEnv } from '../utils/readViteEnv';

export interface JobOpening {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  posted: string;
  featured: boolean;
  urgent: boolean;
  description: string;
  skills: string[];
  responsibilities: string[];
}

const shouldUseStaticJobs = () => {
  const env = readViteEnv() as ImportMetaEnv & { VITE_USE_STATIC_JOBS?: string };
  return !RECRUITMENT_API_BASE || env.VITE_USE_STATIC_JOBS === 'true';
};

export async function fetchPublishedJobs(): Promise<JobOpening[]> {
  if (shouldUseStaticJobs()) {
    return (jobOpeningsData as JobOpening[]).map((job) => normalizeJob(job));
  }
  const response = await fetch(API_ENDPOINTS.JOBS);
  if (!response.ok) {
    throw new Error('Failed to load job openings');
  }
  const jobs = (await response.json()) as JobOpening[];
  return jobs.map((job) => normalizeJob(job));
}

export async function fetchJobBySlug(slug: string): Promise<JobOpening | undefined> {
  if (shouldUseStaticJobs()) {
    const job = getStaticJobByParam(slug) as JobOpening | undefined;
    return job && normalizeJob(job);
  }
  let response = await fetch(API_ENDPOINTS.jobBySlug(slug));
  if (response.status === 404) {
    const legacy = getStaticJobByParam(slug);
    if (!legacy || legacy.slug === slug) return undefined;
    response = await fetch(API_ENDPOINTS.jobBySlug(legacy.slug));
    if (response.status === 404) return undefined;
  }
  if (!response.ok) {
    throw new Error('Failed to load job');
  }
  return normalizeJob((await response.json()) as JobOpening);
}

export function getApplicationsEndpoint(): string {
  return API_ENDPOINTS.APPLICATIONS || 'https://app.undash-cop.com/api/v1/recruitment/public/applications/';
}

export function getGeneralApplicationsEndpoint(): string {
  return API_ENDPOINTS.GENERAL_APPLICATIONS || 'https://app.undash-cop.com/api/v1/recruitment/public/general-applications/';
}
