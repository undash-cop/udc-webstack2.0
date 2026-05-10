import { createContext, useContext } from 'react';

/**
 * When true (StaticRouter blog prerender only), `BlogPost` skips `SEOHead` so title/meta/OG
 * are not duplicated in `#root` — they are injected into real `<head>` in `prerenderBlogRun.tsx`.
 */
export const BlogPrerenderOmitBodySEOContext = createContext(false);

export function useBlogPrerenderOmitBodySEO(): boolean {
  return useContext(BlogPrerenderOmitBodySEOContext);
}
