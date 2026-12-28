/**
 * Single "as of" timestamp for date-driven content (blog, case studies, resources).
 * The build pins this value so the browser bundle, sitemap, feeds, and prerendered
 * pages all describe the same set of URLs.
 */
function resolveAsOf() {
  if (typeof __CONTENT_AS_OF__ !== 'undefined') return new Date(__CONTENT_AS_OF__);
  const fromEnv = typeof process !== 'undefined' ? process.env?.CONTENT_AS_OF : undefined;
  const parsed = new Date(fromEnv || Date.now());
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export const CONTENT_AS_OF = resolveAsOf();

/** @param {Date} date */
export const toISODate = (date) => date.toISOString().split('T')[0];

/** UTC-based so generated dates and slugs do not depend on the visitor's timezone. */
export function addDays(date, count) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + count);
  return d;
}

export function addMonths(date, count) {
  const d = new Date(date);
  d.setUTCMonth(d.getUTCMonth() + count);
  return d;
}
