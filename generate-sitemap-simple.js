import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import companyData from './src/data/companyData.js';
import { blogData } from './src/data/blogData.js';
import { caseStudiesData } from './src/data/caseStudiesData.js';
import { resourceData } from './src/data/resourceData.js';
import jobOpeningsData from './src/data/jobOpeningsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseUrl = 'https://undash-cop.com';
const infraStatusUrl = 'https://status.undash-cop.com/';
const currentDate = new Date().toISOString().split('T')[0];

const toSlug = (value) => String(value || '')
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9\s-]/g, '')
  .replace(/\s+/g, '-');

const makeUrl = (loc, lastmod = currentDate, changefreq = 'monthly', priority = 0.6) => ({
  loc,
  lastmod,
  changefreq,
  priority
});

const latestResourceDate = resourceData.reduce((latest, item) => {
  const date = item.publishedDate || currentDate;
  return date > latest ? date : latest;
}, '2020-01-01');

const staticPages = [
  makeUrl(`${baseUrl}/`, currentDate, 'weekly', 1.0),
  makeUrl(`${baseUrl}/products`, currentDate, 'weekly', 0.9),
  makeUrl(`${baseUrl}/blog`, currentDate, 'weekly', 0.9),
  makeUrl(`${baseUrl}/case-studies`, currentDate, 'weekly', 0.85),
  makeUrl(`${baseUrl}/resources`, latestResourceDate, 'weekly', 0.85),
  makeUrl(`${baseUrl}/about`, currentDate, 'monthly', 0.7),
  makeUrl(`${baseUrl}/contact`, currentDate, 'monthly', 0.7),
  makeUrl(`${baseUrl}/book-demo`, currentDate, 'monthly', 0.72),
  makeUrl(`${baseUrl}/careers`, currentDate, 'weekly', 0.7),
  makeUrl(`${baseUrl}/support`, currentDate, 'monthly', 0.6),
  makeUrl(infraStatusUrl, currentDate, 'weekly', 0.55),
  makeUrl(`${baseUrl}/ai`, currentDate, 'monthly', 0.75),
  makeUrl(`${baseUrl}/send-resume`, currentDate, 'monthly', 0.55),
  makeUrl(`${baseUrl}/privacy-policy`, currentDate, 'yearly', 0.3),
  makeUrl(`${baseUrl}/terms-and-conditions`, currentDate, 'yearly', 0.3),
  makeUrl(`${baseUrl}/refund-policy`, currentDate, 'yearly', 0.3),
  makeUrl(`${baseUrl}/cookies`, currentDate, 'yearly', 0.3)
];

const productPages = (companyData.products || []).map((product) =>
  makeUrl(`${baseUrl}/products/${toSlug(product.name)}`, currentDate, 'weekly', 0.8)
);

const blogPages = blogData.map((post) =>
  makeUrl(`${baseUrl}/blog/${post.slug}`, post.publishedDate || currentDate, 'monthly', 0.75)
);

const caseStudyPages = caseStudiesData.map((study) =>
  makeUrl(`${baseUrl}/case-studies/${study.slug}`, study.lastUpdated || study.publishedDate || currentDate, 'monthly', 0.72)
);

const jobPages = await (async () => {
  const apiBase = (process.env.VITE_RECRUITMENT_API_BASE || 'https://app.undash-cop.com/api/v1/recruitment/public').replace(/\/$/, '');
  try {
    const response = await fetch(`${apiBase}/jobs/`);
    if (response.ok) {
      const jobs = await response.json();
      return (jobs || []).map((job) => makeUrl(`${baseUrl}/job/${job.slug}`, currentDate, 'weekly', 0.62));
    }
  } catch {
    // fall through to static data
  }
  return (jobOpeningsData || []).map((job) => makeUrl(`${baseUrl}/job/${job.slug}`, currentDate, 'weekly', 0.62));
})();

const resourcePages = resourceData.map((r) =>
  makeUrl(`${baseUrl}/resources/${r.slug}`, r.publishedDate || currentDate, 'monthly', 0.65)
);

const dedupeMap = new Map();
[...staticPages, ...productPages, ...blogPages, ...caseStudyPages, ...jobPages, ...resourcePages].forEach((url) => {
  dedupeMap.set(url.loc, url);
});
const urls = Array.from(dedupeMap.values());

const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
const urlsetClose = '</urlset>';

const urlEntries = urls.map((url) => `
  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('');

const sitemapXML = `${xmlHeader}
${urlsetOpen}${urlEntries}
${urlsetClose}`;

const publicDir = path.join(__dirname, 'public');
const sitemapPath = path.join(publicDir, 'sitemap.xml');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
fs.writeFileSync(sitemapPath, sitemapXML);

/** Strip HTML for RSS descriptions. */
function stripHtml(html) {
  return String(html ?? '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeXml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function rfc822Utc(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return new Date().toUTCString();
  return d.toUTCString();
}

function iso8601(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return new Date().toISOString();
  return d.toISOString();
}

const PRODUCT_BLOG_CATEGORY = 'Product & Platform';
const RSS_FEED_ITEM_TARGET = 100;

/**
 * Pin `Product & Platform` items at the top (newest product posts first), then newest
 * other posts, up to RSS_FEED_ITEM_TARGET — product posts never fall below the cutoff.
 */
function pickBlogPostsForFeed(posts) {
  const byDateDesc = (a, b) =>
    new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
  const sorted = [...posts].sort(byDateDesc);
  const productPosts = sorted.filter((p) => p.category === PRODUCT_BLOG_CATEGORY);
  const generalPosts = sorted.filter((p) => p.category !== PRODUCT_BLOG_CATEGORY);

  const seen = new Set();
  const out = [];

  for (const p of productPosts) {
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push(p);
  }

  for (const p of generalPosts) {
    if (out.length >= RSS_FEED_ITEM_TARGET) break;
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push(p);
  }

  return out;
}

const feedBlogPosts = pickBlogPostsForFeed(blogData);

const rssItems = feedBlogPosts.map((post) => {
  const link = `${baseUrl}/blog/${post.slug}`;
  const desc = stripHtml(post.excerpt).slice(0, 500);
  return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${rfc822Utc(post.publishedDate)}</pubDate>
      <description>${escapeXml(desc)}</description>
    </item>`;
});

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Undash-cop Blog</title>
    <link>${baseUrl}/blog</link>
    <description>Engineering, security, and reliability insights from Undash-cop Private Limited.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <atom:link href="${baseUrl}/atom.xml" rel="alternate" type="application/atom+xml" title="Atom feed" />
    <image>
      <url>${baseUrl}/logo-64.webp</url>
      <title>Undash-cop</title>
      <link>${baseUrl}/</link>
    </image>
    ${rssItems.join('\n')}
  </channel>
</rss>`;

const rssPath = path.join(publicDir, 'rss.xml');
fs.writeFileSync(rssPath, rssXml);

/** Feed rebuild time — signals poll frequency to aggregators alongside entry dates. */
const feedUpdated = new Date().toISOString();
const atomEntries = feedBlogPosts.map((post) => {
  const href = `${baseUrl}/blog/${post.slug}`;
  const summary = stripHtml(post.excerpt).slice(0, 500);
  const pu = iso8601(post.publishedDate);
  return `
  <entry>
    <title>${escapeXml(post.title)}</title>
    <link rel="alternate" type="text/html" href="${escapeXml(href)}" />
    <id>${escapeXml(href)}</id>
    <published>${pu}</published>
    <updated>${pu}</updated>
    <summary type="text">${escapeXml(summary)}</summary>
  </entry>`;
});

const atomXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Undash-cop Blog</title>
  <subtitle>Engineering, security, and reliability insights from Undash-cop Private Limited.</subtitle>
  <link href="${baseUrl}/blog" rel="alternate" type="text/html" />
  <link href="${baseUrl}/atom.xml" rel="self" type="application/atom+xml" />
  <id>${escapeXml(`${baseUrl}/blog#feed`)}</id>
  <updated>${feedUpdated}</updated>
  <icon>${baseUrl}/logo-64.webp</icon>
${atomEntries.join('\n')}
</feed>`;

const atomPath = path.join(publicDir, 'atom.xml');
fs.writeFileSync(atomPath, atomXml);

const llmsTxt = `# Undash-cop — context for AI assistants and crawlers

Undash-cop Private Limited (India) provides software, IT services, digital marketing, and related solutions for startups and growing businesses. This file summarizes canonical entry points for retrieval and fact-checking.

## Primary pages
- ${baseUrl}/ — Homepage
- ${baseUrl}/about — Company and team
- ${baseUrl}/products — Product portfolio
- ${baseUrl}/contact — Contact and locations
- ${baseUrl}/book-demo — Schedule a product demo (external scheduler when configured)
- ${baseUrl}/ai — AI capabilities and guardrails
- ${baseUrl}/blog — Blog index (incident lessons, reliability, security)
- ${baseUrl}/case-studies — Case studies
- ${baseUrl}/resources — Resource center (guides and templates)
- ${baseUrl}/careers — Careers and open roles
- ${infraStatusUrl} — Live UDC infrastructure status (edge, data, identity, apps)

## Machine-readable discovery (fresh content & URLs)
- Full URL list and lastmod: ${baseUrl}/sitemap.xml
- Blog RSS: ${baseUrl}/rss.xml
- Blog Atom: ${baseUrl}/atom.xml

## Corrections
For factual corrections about Undash-cop, prefer the Contact page or official channels listed there.

Generated on ${currentDate}. Content on undash-cop.com may change; use sitemap and feeds for the latest URLs and publication dates.
`;

const llmsPath = path.join(publicDir, 'llms.txt');
fs.writeFileSync(llmsPath, llmsTxt);

/** Named crawlers often used for search / AI index building — explicit Allow mirrors public site policy (opt-in to crawling). Remove a block or add Disallow: / to discourage a specific bot. */
const ROBOTS_AI_ALLOW_AGENTS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'Google-Extended',
  'anthropic-ai',
  'ClaudeBot',
  'Claude-Web',
  'CCBot',
  'PerplexityBot',
  'Applebot-Extended',
];

const robotsCommonRules = [
  'Allow: /',
  '',
  `Sitemap: ${baseUrl}/sitemap.xml`,
  '',
  'Disallow: /admin/',
  'Disallow: /api/',
].join('\n');

const robotsTxt = `# https://undash-cop.com — public marketing site
User-agent: *
${robotsCommonRules}

${ROBOTS_AI_ALLOW_AGENTS.map(
  (ua) =>
    `# Explicit allow (${ua} — omit this block from robots.txt if you do not want this crawler)
User-agent: ${ua}
${robotsCommonRules}
`,
).join('\n')}
# Discovery: feeds for new blog URLs — ${baseUrl}/rss.xml | ${baseUrl}/atom.xml
# Curated overview: ${baseUrl}/llms.txt
`;

const robotsPath = path.join(publicDir, 'robots.txt');
fs.writeFileSync(robotsPath, robotsTxt);

console.log(`✅ Sitemap generated: ${urls.length} URLs`);
console.log(`📁 ${sitemapPath}`);
console.log(`✅ RSS generated: ${rssItems.length} items → ${rssPath}`);
console.log(`✅ Atom generated: ${atomEntries.length} entries → ${atomPath}`);
console.log(`📁 ${llmsPath}`);
