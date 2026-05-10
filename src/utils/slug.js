/**
 * URL-safe slug for routing (blogs, jobs, case studies, resources).
 * Kept as plain JS so Node (`generate-sitemap-simple.js`) can import data modules that use it.
 *
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .trim()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
