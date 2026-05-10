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
  makeUrl(`${baseUrl}/status`, currentDate, 'weekly', 0.55),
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

const jobPages = (jobOpeningsData || []).map((job) =>
  makeUrl(`${baseUrl}/job/${job.slug}`, currentDate, 'weekly', 0.62)
);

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

const robotsTxt = `User-agent: *
Allow: /
Sitemap: https://undash-cop.com/sitemap.xml
Disallow: /admin/
Disallow: /api/
`;
const robotsPath = path.join(publicDir, 'robots.txt');
fs.writeFileSync(robotsPath, robotsTxt);

console.log(`✅ Sitemap generated: ${urls.length} URLs`);
console.log(`📁 ${sitemapPath}`);
