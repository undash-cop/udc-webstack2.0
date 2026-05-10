import type { BlogPost } from '../data/blogData';
import { SITE_ORIGIN, siteCanonical } from './seo';

function toIsoDate(publishedDate: string): string {
  try {
    const d = new Date(publishedDate);
    if (Number.isNaN(d.getTime())) return publishedDate;
    return d.toISOString().slice(0, 10);
  } catch {
    return publishedDate;
  }
}

/**
 * Compact JSON-LD for /blog: avoids embedding 100+ full BlogPosting blobs in HTML (perf),
 * while still exposing crawlable article URLs via ItemList + optional Blog summary.
 */
export function buildBlogListingStructuredData(posts: readonly BlogPost[]): Record<string, unknown> {
  const blogUrl = siteCanonical('/blog');
  const listId = `${blogUrl}#articlelist`;

  const itemListElement = posts.map((post, index) => {
    const postUrl = siteCanonical(`/blog/${post.slug}`);
    return {
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#article`,
        headline: post.title,
        url: postUrl,
        datePublished: toIsoDate(post.publishedDate),
      },
    };
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${blogUrl}#webpage`,
        url: blogUrl,
        name: 'Undash-cop Blog',
        description:
          'Engineering, security, and reliability insights—incident lessons, playbooks, and practical guides for production teams.',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        mainEntity: { '@id': listId },
      },
      {
        '@type': 'Blog',
        '@id': `${blogUrl}#blog`,
        name: 'Undash-cop Blog',
        url: blogUrl,
        publisher: {
          '@type': 'Organization',
          name: 'Undash-cop Private Limited',
          url: SITE_ORIGIN,
          logo: `${SITE_ORIGIN}/logo.png`,
        },
        blogPost: posts.map((p) => ({ '@id': `${siteCanonical(`/blog/${p.slug}`)}#article` })),
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        name: 'Blog articles',
        numberOfItems: posts.length,
        itemListElement,
      },
    ],
  };
}
