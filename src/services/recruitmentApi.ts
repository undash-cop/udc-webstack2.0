import jobOpeningsData, { getJobByParam as getStaticJobByParam } from '../data/jobOpeningsData';
import { API_ENDPOINTS, LEGACY_APPLICATIONS, RECRUITMENT_API_BASE } from '../config/api';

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

const useStaticJobs = () => {
  const env = import.meta.env as ImportMetaEnv & { VITE_USE_STATIC_JOBS?: string };
  return !RECRUITMENT_API_BASE || env.VITE_USE_STATIC_JOBS === 'true';
};

export async function fetchPublishedJobs(): Promise<JobOpening[]> {
  if (useStaticJobs()) {
    return jobOpeningsData as JobOpening[];
  }
  const response = await fetch(API_ENDPOINTS.JOBS);
  if (!response.ok) {
    throw new Error('Failed to load job openings');
  }
  return response.json();
}

export async function fetchJobBySlug(slug: string): Promise<JobOpening | undefined> {
  if (useStaticJobs()) {
    return getStaticJobByParam(slug) as JobOpening | undefined;
  }
  const response = await fetch(API_ENDPOINTS.jobBySlug(slug));
  if (response.status === 404) {
    return undefined;
  }
  if (!response.ok) {
    throw new Error('Failed to load job');
  }
  return response.json();
}

export function getApplicationsEndpoint(): string {
  return API_ENDPOINTS.APPLICATIONS || LEGACY_APPLICATIONS;
}

export function getGeneralApplicationsEndpoint(): string {
  return API_ENDPOINTS.GENERAL_APPLICATIONS || getApplicationsEndpoint();
}
