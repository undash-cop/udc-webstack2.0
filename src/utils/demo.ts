import { siteCanonical } from './seo';

/** @deprecated Calendly removed — use /book-demo queue picker + app redirect. */
export function getDemoBookingUrl(): string {
  return siteCanonical('/book-demo');
}
