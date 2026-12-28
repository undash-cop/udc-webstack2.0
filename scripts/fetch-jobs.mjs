import jobOpeningsData from '../src/data/jobOpeningsData.js';

/** Live recruitment listings for build-time pages, falling back to the cached snapshot. */
export async function fetchJobsForBuild() {
  const apiBase = (process.env.VITE_RECRUITMENT_API_BASE || 'https://app.undash-cop.com/api/v1/recruitment/public').replace(/\/$/, '');
  try {
    const response = await fetch(`${apiBase}/jobs/`, { signal: AbortSignal.timeout(10_000) });
    if (response.ok) {
      const jobs = await response.json();
      if (Array.isArray(jobs)) return jobs.filter((job) => /^[a-z0-9-]+$/.test(job?.slug ?? ''));
    }
  } catch {
    // fall through to static data
  }
  return jobOpeningsData;
}
