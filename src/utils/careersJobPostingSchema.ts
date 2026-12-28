import type { JobOpening } from '../data/jobOpeningsData';
import { SITE_ORIGIN, siteCanonical } from './seo';

const ORG_NAME = 'Undash-cop Private Limited';

const DAY_MS = 86_400_000;
/** Listings older than this no longer show an "Urgent" badge. */
export const URGENT_MAX_AGE_DAYS = 30;

/** Age in days from relative copy like "2 days ago" or an ISO date. */
export function jobAgeInDays(posted: string, now: Date = new Date()): number {
  const lower = (posted || '').toLowerCase().trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(lower)) {
    return Math.max(0, Math.floor((now.getTime() - Date.parse(lower.slice(0, 10))) / DAY_MS));
  }
  if (lower.includes('today') || lower === 'just posted' || lower.includes('just now') || /hour|minute/.test(lower)) return 0;
  if (lower.includes('yesterday')) return 1;
  const units: [RegExp, number][] = [[/(\d+)\s*day/, 1], [/(\d+)\s*week/, 7], [/(\d+)\s*month/, 30], [/(\d+)\s*year/, 365]];
  for (const [pattern, days] of units) {
    const m = lower.match(pattern);
    if (m) return parseInt(m[1], 10) * days;
  }
  if (lower.includes('week')) return 7;
  if (lower.includes('month')) return 30;
  if (lower.includes('year')) return 365;
  return 7;
}

/** Derive an ISO date (YYYY-MM-DD) from relative copy like "2 days ago". */
export function postedToDatePosted(posted: string, now: Date = new Date()): string {
  return new Date(now.getTime() - jobAgeInDays(posted, now) * DAY_MS).toISOString().slice(0, 10);
}

/** Human-readable posting date; older listings show the month they were posted. */
export function formatJobPosted(posted: string, now: Date = new Date()): string {
  const age = jobAgeInDays(posted, now);
  if (age > URGENT_MAX_AGE_DAYS) {
    return new Date(`${postedToDatePosted(posted, now)}T00:00:00Z`).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }
  if (!/^\d{4}-/.test(posted)) return posted;
  return age === 0 ? 'Today' : `${age} day${age === 1 ? '' : 's'} ago`;
}

export function normalizeJob<T extends Pick<JobOpening, 'posted' | 'urgent'>>(job: T, now: Date = new Date()): T {
  return job.urgent && jobAgeInDays(job.posted, now) > URGENT_MAX_AGE_DAYS ? { ...job, urgent: false } : job;
}

function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function mapEmploymentType(type: string): string {
  const t = type.toLowerCase();
  if (t.includes('full')) return 'FULL_TIME';
  if (t.includes('part')) return 'PART_TIME';
  if (t.includes('intern')) return 'INTERN';
  if (t.includes('contract')) return 'CONTRACTOR';
  if (t.includes('temp')) return 'TEMPORARY';
  return 'OTHER';
}

/** On-site roles are Bengaluru (Karnataka, India); roles may also be Remote. */
function parseLocation(location: string): {
  remote: boolean;
  locality: string;
  region: string;
  country: string;
} {
  const l = location.trim();
  if (/^remote$/i.test(l)) {
    return { remote: true, locality: '', region: '', country: 'IN' };
  }
  return {
    remote: false,
    locality: 'Bengaluru',
    region: 'Karnataka',
    country: 'IN',
  };
}

function buildDescription(job: JobOpening): string {
  const resp = job.responsibilities?.length
    ? `\n\nResponsibilities:\n${job.responsibilities.map((r) => `• ${r}`).join('\n')}`
    : '';
  const skills = job.skills?.length ? `\n\nSkills: ${job.skills.join(', ')}.` : '';
  return `${job.description}${resp}${skills}`.trim();
}

function jobPostingObject(job: JobOpening): Record<string, unknown> {
  const jobPageUrl = siteCanonical(`/job/${job.slug}`);
  const datePosted = postedToDatePosted(job.posted);
  const validThrough = addDays(datePosted, 90);
  const loc = parseLocation(job.location);
  const description = buildDescription(job);

  const hiringOrganization: Record<string, unknown> = {
    '@type': 'Organization',
    name: ORG_NAME,
    url: SITE_ORIGIN,
    sameAs: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/logo.png`,
  };

  const base: Record<string, unknown> = {
    '@type': 'JobPosting',
    '@id': `${jobPageUrl}#jobposting`,
    title: job.title,
    description,
    datePosted,
    employmentType: mapEmploymentType(job.type),
    hiringOrganization,
    identifier: {
      '@type': 'PropertyValue',
      name: 'job_id',
      value: String(job.id),
    },
    directApply: true,
    url: jobPageUrl,
  };

  // validThrough is optional; omit it once passed so still-open roles are not marked expired.
  if (validThrough > new Date().toISOString().slice(0, 10)) {
    base.validThrough = validThrough;
  }

  const experience = job.experience?.trim();
  if (experience) {
    base.experienceRequirements = experience;
  }

  if (loc.remote) {
    base.jobLocationType = 'TELECOMMUTE';
    base.applicantLocationRequirements = {
      '@type': 'Country',
      name: 'India',
    };
  } else {
    base.jobLocation = {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: loc.locality,
        addressRegion: loc.region,
        addressCountry: loc.country,
      },
    };
  }

  return base;
}

/** Single-role JSON-LD for `/job/:slug` (same JobPosting shape as on /careers). */
export function buildJobDetailStructuredData(job: JobOpening): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [jobPostingObject(job)],
  };
}

/**
 * JSON-LD for /careers: CollectionPage, ItemList of jobs, and one JobPosting per opening.
 * Uses the full job catalog (not UI filters) so crawlers see every listed role.
 */
export function buildCareersStructuredData(jobs: readonly JobOpening[]): Record<string, unknown> {
  const pageUrl = siteCanonical('/careers');
  const listId = `${pageUrl}#joblist`;

  const jobPostings = jobs.map((job) => jobPostingObject(job));

  const itemListElement = jobs.map((job, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: { '@id': `${siteCanonical(`/job/${job.slug}`)}#jobposting` },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Careers at Undash-cop',
        description:
          'Explore open roles across engineering, AI, product, design, data, and customer teams at Undash-cop.',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        mainEntity: { '@id': listId },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        name: 'Open positions',
        numberOfItems: jobs.length,
        itemListElement,
      },
      ...jobPostings,
    ],
  };
}
