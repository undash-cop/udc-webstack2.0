import type { BlogPost } from '../data/blogData';
import { SITE_ORIGIN, absolutizeOgImage, siteCanonical } from './seo';

/** Cap plain-text body in JSON-LD to keep HTML payload reasonable. */
const MAX_ARTICLE_BODY_CHARS = 100_000;

function toIsoDateTime(dateString: string): string {
  try {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return new Date().toISOString();
    return d.toISOString();
  } catch {
    return new Date().toISOString();
  }
}

/** Strip HTML for schema.org articleBody (Google accepts Text). */
function htmlToPlainText(html: string): string {
  const withoutTags = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return withoutTags.length > MAX_ARTICLE_BODY_CHARS
    ? `${withoutTags.slice(0, MAX_ARTICLE_BODY_CHARS)}…`
    : withoutTags;
}

function wordCountFromText(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Full BlogPosting + WebPage JSON-LD for a single article (Google Article/BlogPosting guidelines).
 * @see https://developers.google.com/search/docs/appearance/structured-data/article
 */
export function buildBlogPostArticleStructuredData(post: BlogPost): Record<string, unknown> {
  const pageUrl = siteCanonical(`/blog/${post.slug}`);
  const articleId = `${pageUrl}#article`;
  const imageUrl = absolutizeOgImage(post.image);
  const logoUrl = `${SITE_ORIGIN}/logo.png`;
  const authorImageUrl = post.authorImage?.trim() ? absolutizeOgImage(post.authorImage) : null;

  const articleBody = htmlToPlainText(post.content);
  const description =
    post.excerpt.length > 500 ? `${post.excerpt.slice(0, 497).trimEnd()}…` : post.excerpt;

  const author: Record<string, unknown> = {
    '@type': 'Person',
    name: post.author,
  };
  if (authorImageUrl) author.image = authorImageUrl;
  if (post.authorRole?.trim()) author.jobTitle = post.authorRole;

  const publisher = {
    '@type': 'Organization',
    name: 'Undash-cop Private Limited',
    url: SITE_ORIGIN,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
    },
  };

  const published = toIsoDateTime(post.publishedDate);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: post.title,
        description,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: SITE_ORIGIN,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Blog',
              item: siteCanonical('/blog'),
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: post.title,
              item: pageUrl,
            },
          ],
        },
      },
      {
        '@type': 'BlogPosting',
        '@id': articleId,
        headline: post.title,
        description,
        image: [imageUrl],
        datePublished: published,
        dateModified: published,
        author,
        publisher,
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
        url: pageUrl,
        articleSection: post.category,
        keywords: post.tags.length > 0 ? post.tags.join(', ') : post.category,
        inLanguage: 'en',
        isAccessibleForFree: true,
        articleBody,
        wordCount: wordCountFromText(articleBody),
      },
    ],
  };
}
