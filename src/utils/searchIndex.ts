import companyData from '../data/companyData.js';
import { blogData } from '../data/blogData';
import { caseStudiesData } from '../data/caseStudiesData';
import { resourceData } from '../data/resourceData';
import { PRODUCT_CATEGORIES } from '../data/productMeta';
import { slugify } from './slug.js';

export type SearchResultType = 'page' | 'product' | 'blog' | 'case-study' | 'resource';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  url: string;
  type: SearchResultType;
  keywords?: string;
}

const page = (url: string, title: string, description: string, keywords = ''): SearchResult => ({
  id: `page:${url}`, title, description, url, type: 'page', keywords,
});

const pages: SearchResult[] = [
  page('/', 'Home', 'Company overview and services'),
  page('/products', 'Products', 'Software, cloud, and automation products'),
  page('/ai', 'AI Capabilities', 'How AI is built into our products', 'artificial intelligence machine learning'),
  page('/about', 'About', 'Company and team', 'team founders'),
  page('/blog', 'Blog', 'Engineering, security, and reliability articles'),
  page('/case-studies', 'Case Studies', 'Solution scenarios across industries'),
  page('/resources', 'Resource Center', 'Guides, templates, and playbooks'),
  page('/contact', 'Contact', 'Get in touch', 'email phone address'),
  page('/book-demo', 'Book a Demo', 'Schedule a product walkthrough', 'meeting schedule'),
  page('/careers', 'Careers', 'Join our team', 'jobs hiring openings'),
  page('/send-resume', 'Send Your Resume', 'Submit a general application', 'cv apply'),
  page('/support', 'Support', 'Help and support', 'faq'),
  page('/privacy-policy', 'Privacy Policy', 'How we handle personal data'),
  page('/terms-and-conditions', 'Terms & Conditions', 'Terms for using our website and services'),
  page('/refund-policy', 'Refund Policy', 'Refunds and cancellations'),
  page('/cookies', 'Cookie Policy', 'Cookies and similar technologies'),
];

export const searchIndex: SearchResult[] = [
  ...pages,
  ...companyData.products.map((p): SearchResult => {
    const slug = slugify(p.name);
    return {
      id: `product:${slug}`,
      title: p.name,
      description: p.tagline || p.description,
      url: `/products/${slug}`,
      type: 'product',
      keywords: [PRODUCT_CATEGORIES[p.name], p.description, ...(p.features ?? [])].join(' '),
    };
  }),
  ...blogData.map((post): SearchResult => ({
    id: `blog:${post.slug}`,
    title: post.title,
    description: post.excerpt,
    url: `/blog/${post.slug}`,
    type: 'blog',
    keywords: [post.category, ...post.tags].join(' '),
  })),
  ...caseStudiesData.map((study): SearchResult => ({
    id: `case:${study.slug}`,
    title: study.title,
    description: study.challenge,
    url: `/case-studies/${study.slug}`,
    type: 'case-study',
    keywords: [study.industry, study.client, ...study.technologies].join(' '),
  })),
  ...resourceData.map((r): SearchResult => ({
    id: `resource:${r.slug}`,
    title: r.title,
    description: r.description,
    url: `/resources/${r.slug}`,
    type: 'resource',
    keywords: [r.category, r.type, ...r.tags].join(' '),
  })),
];

const typeBoost: Record<SearchResultType, number> = { product: 3, page: 2, blog: 1, 'case-study': 0, resource: 0 };

export function searchSite(query: string, limit = 10): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const terms = q.split(/\s+/);
  return searchIndex
    .map((item) => {
      const title = item.title.toLowerCase();
      const description = item.description.toLowerCase();
      const all = `${title} ${description} ${(item.keywords ?? '').toLowerCase()}`;
      if (!terms.every((t) => all.includes(t))) return { item, score: 0 };
      let score = 1 + typeBoost[item.type];
      if (title === q) score += 20;
      else if (title.startsWith(q)) score += 12;
      else if (title.includes(q)) score += 8;
      else if (terms.every((t) => title.includes(t))) score += 5;
      if (description.includes(q)) score += 2;
      return { item, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}
