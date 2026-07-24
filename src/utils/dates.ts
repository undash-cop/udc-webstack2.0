/** Compare helpers and display formatting for content publishedDate fields. */

/** Sort comparator: most recent → oldest */
export function byPublishedDateDesc(
  a: { publishedDate?: string; lastUpdated?: string },
  b: { publishedDate?: string; lastUpdated?: string },
): number {
  const aTime = new Date(a.publishedDate || a.lastUpdated || 0).getTime();
  const bTime = new Date(b.publishedDate || b.lastUpdated || 0).getTime();
  return bTime - aTime;
}

/**
 * Display published dates consistently across listing and detail pages.
 * short → "Jul 24, 2026" | long → "July 24, 2026"
 */
export function formatContentDate(dateString: string, style: 'short' | 'long' = 'short'): string {
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
  });
}
