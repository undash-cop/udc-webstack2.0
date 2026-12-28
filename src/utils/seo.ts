/** Canonical site origin for meta tags */
export const SITE_ORIGIN = 'https://undash-cop.com';

/** Default social sharing image. Keep in sync with the og:image tag in index.html. */
export const DEFAULT_OG_IMAGE = '/logo.png';

/** Turn relative or protocol-relative URLs into absolute https URLs for Open Graph / Twitter */
export function absolutizeOgImage(url: string): string {
  const u = url.trim();
  if (!u) return `${SITE_ORIGIN}${DEFAULT_OG_IMAGE}`;
  if (u.startsWith('https://')) return u;
  if (u.startsWith('http://')) return u.replace(/^http:\/\//, 'https://');
  if (u.startsWith('//')) return `https:${u}`;
  const path = u.startsWith('/') ? u : `/${u}`;
  return `${SITE_ORIGIN}${path}`;
}

/** Open Google Maps (app or web) with a free-text place or address query */
export function googleMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Build canonical URL for an app path such as `/about` */
export function siteCanonical(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  try {
    const parsed = new URL(`${SITE_ORIGIN}${normalized}`);
    parsed.hash = '';
    parsed.search = '';
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
      parsed.pathname = parsed.pathname.slice(0, -1);
    }
    return parsed.toString();
  } catch {
    return `${SITE_ORIGIN}${normalized}`;
  }
}
