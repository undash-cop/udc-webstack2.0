import { siteCanonical } from './seo';
import { readViteEnv } from './readViteEnv';

/**
 * Raw external scheduling URL (Calendly, HubSpot meetings, etc.).
 * Set `VITE_DEMO_BOOKING_URL` in the environment.
 */

export function getDemoBookingUrlOrNull(): string | null {
  const env = readViteEnv() as ImportMetaEnv & { VITE_DEMO_BOOKING_URL?: string };
  const value = env.VITE_DEMO_BOOKING_URL?.trim();
  return value && value.length > 0 ? value : null;
}

export function isDemoBookingConfigured(): boolean {
  return getDemoBookingUrlOrNull() !== null;
}

/**
 * Destination for “Get a demo” when you need a single URL (e.g. legacy links).
 * Prefer routing to `/book-demo` in the app for embedded UX.
 */
export function getDemoBookingUrl(): string {
  return getDemoBookingUrlOrNull() ?? siteCanonical('/contact');
}

/**
 * Build an iframe-friendly scheduler URL. Calendly gets inline embed query params;
 * other providers use the original URL as-is.
 */
export function getSchedulerEmbedSrc(externalUrl: string, embedDomain: string): string {
  try {
    const u = new URL(externalUrl);
    const host = u.hostname.toLowerCase();
    if (host === 'calendly.com' || host.endsWith('.calendly.com')) {
      u.searchParams.set('embed_type', 'Inline');
      if (embedDomain) u.searchParams.set('embed_domain', embedDomain);
      u.searchParams.set('hide_gdpr_banner', '1');
    }
    return u.toString();
  } catch {
    return externalUrl;
  }
}
