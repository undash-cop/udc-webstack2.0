/**
 * After Vite build, write route-specific HTML shells with unique title/description.
 * Netlify serves these files preferentially over the SPA fallback, so Googlebot
 * sees distinct meta per URL instead of the shared index.html defaults.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { legacyProductSlugs, products } from '../src/data/products.js';
import { blogData, legacyBlogSlugs } from '../src/data/blogData.js';
import { caseStudiesData, legacyCaseStudySlugs } from '../src/data/caseStudiesData.js';
import { resourceData, legacyResourceSlugs } from '../src/data/resourceData.js';
import jobOpeningsData from '../src/data/jobOpeningsData.js';
import { fetchJobsForBuild } from './fetch-jobs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const indexPath = path.join(distDir, 'index.html');

const SITE = 'https://undash-cop.com';

/** @type {Array<{ path: string; title: string; description: string }>} */
const STATIC_PAGES = [
  {
    path: '/',
    title: 'Undash-cop - Proven Delivery. AI Built In.',
    description:
      'Undash-cop delivers proven results. AI is built into our products to improve reliability, speed, and outcomes. Established. Reliable.',
  },
  {
    path: '/book-demo',
    title: 'Book a Demo | Undash-cop',
    description:
      'Schedule a live walkthrough with Undash-cop. Choose a product or team — we match you with an available specialist.',
  },
  {
    path: '/resources',
    title: 'Resource Center | Undash-cop',
    description:
      'Guides, templates, and playbooks for startups and growing businesses from Undash-cop.',
  },
  {
    path: '/ai',
    title: 'AI Capabilities | Undash-cop',
    description:
      'Undash-cop builds AI into products for company operations, recruitment, website building, interviews, and multilingual communication.',
  },
  {
    path: '/products',
    title: 'Products | Undash-cop',
    description:
      `${products.length} products across company operations, finance, recruitment, marketing automation, field services, and open-source billing.`,
  },
  {
    path: '/about',
    title: 'About Undash-cop',
    description:
      'Enterprise software, cloud, and AI partner. Official partner of NxtGen Speedcloud and the Anthropic Claude Partner Network, trusted by growing businesses.',
  },
  {
    path: '/contact',
    title: 'Contact Undash-cop',
    description:
      'Work with our experts — get in touch to discuss software, cloud, automation, and AI-driven products. Hoskote & Bengaluru, India.',
  },
  {
    path: '/careers',
    title: 'Careers | Undash-cop',
    description:
      'Explore open roles across engineering, AI, product, design, data, and customer teams at Undash-cop. Hoskote & Bengaluru.',
  },
  {
    path: '/support',
    title: 'Support | Undash-cop',
    description:
      'Get help with Undash-cop products and services. Find answers to frequently asked questions or contact our support team.',
  },
  {
    path: '/blog',
    title: 'Blog | Undash-cop',
    description:
      'Incident analysis, reliability playbooks, and security lessons from production—for teams building serious systems.',
  },
  {
    path: '/case-studies',
    title: 'Case Studies | Undash-cop',
    description:
      'Illustrative scenarios showing how Undash-cop products and engineering services address common challenges across industries.',
  },
  {
    path: '/send-resume',
    title: 'Send Your Resume | Undash-cop',
    description: 'Open application — submit your resume to Undash-cop for future openings in engineering, product, and operations.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Undash-cop',
    description: 'How Undash-cop collects, uses, stores, and protects personal data across our website and services (GDPR, CCPA, and DPDPA-aligned).',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | Undash-cop',
    description: 'Terms and conditions for using Undash-cop websites, products, and services.',
  },
  {
    path: '/refund-policy',
    title: 'Refund Policy | Undash-cop',
    description: 'Refund and cancellation policy for Undash-cop products and subscriptions.',
  },
  {
    path: '/cookies',
    title: 'Cookie Policy | Undash-cop',
    description: 'Cookie and similar technologies used on undash-cop.com, including analytics cookies and essential browser storage.',
  },
];

function clamp(text, max = 155) {
  const t = String(text || '').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trimEnd()}…`;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectMeta(html, { title, description, canonical, image, noIndex = false }) {
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(clamp(description));
  const safeCanonical = escapeAttr(canonical);
  const robots = noIndex ? 'noindex, nofollow' : 'index, follow';

  let out = html;

  out = out.replace(/<title>[^<]*<\/title>/i, () => `<title>${safeTitle}</title>`);

  if (/<meta\s+name="description"/i.test(out)) {
    out = out.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta name="description" content="${safeDesc}" />`,
    );
  } else {
    out = out.replace(/<\/title>/i, () => `</title>\n    <meta name="description" content="${safeDesc}" />`);
  }

  if (/<meta\s+name="robots"/i.test(out)) {
    out = out.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robots}" />`,
    );
  } else {
    out = out.replace(
      /<meta\s+name="description"[^>]*>/i,
      (m) => `${m}\n    <meta name="robots" content="${robots}" />`,
    );
  }

  if (/rel="canonical"/i.test(out)) {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      () => `<link rel="canonical" href="${safeCanonical}" />`,
    );
  } else {
    out = out.replace(
      /<meta\s+name="robots"[^>]*>/i,
      (m) => `${m}\n    <link rel="canonical" href="${safeCanonical}" />`,
    );
  }

  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:url" content="${safeCanonical}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:title" content="${safeTitle}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:description" content="${safeDesc}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="twitter:url" content="${safeCanonical}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="twitter:title" content="${safeTitle}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="twitter:description" content="${safeDesc}" />`,
  );

  if (image) {
    const safeImage = escapeAttr(image.startsWith('/') ? `${SITE}${image}` : image);
    out = out.replace(/(<meta\s+property="(?:og|twitter):image"\s+content=")[^"]*"/gi, (_, prefix) => `${prefix}${safeImage}"`);
  }

  return out;
}

function writePage(routePath, meta, shellHtml) {
  const canonical =
    routePath === '/'
      ? `${SITE}/`
      : `${SITE}${routePath.endsWith('/') ? routePath.slice(0, -1) : routePath}`;

  const html = injectMeta(shellHtml, {
    title: meta.title,
    description: meta.description,
    canonical: meta.canonical || canonical,
    image: meta.image,
    noIndex: Boolean(meta.noIndex),
  });

  if (routePath === '/') {
    fs.writeFileSync(indexPath, html);
    return indexPath;
  }

  const dir = path.join(distDir, routePath.replace(/^\//, ''));
  fs.mkdirSync(dir, { recursive: true });
  const outPath = path.join(dir, 'index.html');
  fs.writeFileSync(outPath, html);
  return outPath;
}

/** Adds legacy URL redirects ahead of the catch-all 404 rule in dist/_redirects. */
function writeRedirects() {
  const redirectsPath = path.join(distDir, '_redirects');
  const base = fs.readFileSync(redirectsPath, 'utf8');
  const marker = '# Legacy content URLs (generated at build)';
  if (!base.includes(marker)) throw new Error('dist/_redirects is missing the legacy redirect marker');

  const rules = [];
  const add = (prefix, map, items) => {
    const live = new Set(items.map((item) => item.slug));
    for (const [from, to] of Object.entries(map)) {
      if (!live.has(from) && live.has(to)) rules.push(`${prefix}/${from}    ${prefix}/${to}    301`);
    }
    for (const item of items) rules.push(`${prefix}/${item.id}    ${prefix}/${item.slug}    301`);
  };
  for (const [from, to] of Object.entries(legacyProductSlugs)) rules.push(`/products/${from}    /products/${to}    301`);
  add('/blog', legacyBlogSlugs, blogData);
  add('/case-studies', legacyCaseStudySlugs, caseStudiesData);
  add('/resources', legacyResourceSlugs, resourceData);
  for (const job of jobOpeningsData) {
    if (job.slug.endsWith('-2')) rules.push(`/job/${job.slug.slice(0, -2)}    /job/${job.slug}    301`);
    rules.push(`/job/${job.id}    /job/${job.slug}    301`);
  }
  fs.writeFileSync(redirectsPath, base.replace(marker, `${marker}\n${rules.join('\n')}`));
  return rules.length;
}

async function main() {
  if (!fs.existsSync(indexPath)) {
    console.error('prerender-meta-pages: dist/index.html missing — run vite build first');
    process.exit(1);
  }

  const shellHtml = fs.readFileSync(indexPath, 'utf8');
  const pages = [...STATIC_PAGES];

  for (const product of products) {
    pages.push({
      path: `/products/${product.slug}`,
      title: `${product.name} | Undash-cop`,
      description: product.description || product.tagline || `${product.name} by Undash-cop`,
      image: product.photo?.endsWith('.png') ? product.photo : undefined,
    });
  }

  for (const study of caseStudiesData) {
    pages.push({ path: `/case-studies/${study.slug}`, title: `${study.title} - Case Study | Undash-cop`, description: study.challenge, image: study.image });
  }

  for (const resource of resourceData) {
    pages.push({ path: `/resources/${resource.slug}`, title: `${resource.title} — Resource | Undash-cop`, description: resource.description, image: resource.image });
  }

  for (const job of await fetchJobsForBuild()) {
    pages.push({ path: `/job/${job.slug}`, title: `${job.title} — Careers at Undash-cop`, description: job.description });
    pages.push({
      path: `/apply/${job.slug}`,
      title: `Apply for ${job.title} | Undash-cop`,
      description: `Submit your application for ${job.title} — ${job.department}, ${job.location}. Undash-cop careers.`,
      noIndex: true,
    });
  }

  for (const page of pages) writePage(page.path, page, shellHtml);

  const notFound = injectMeta(shellHtml, {
    title: 'Page Not Found | Undash-cop',
    description: 'The page you are looking for could not be found.',
    canonical: `${SITE}/`,
    noIndex: true,
  });
  fs.writeFileSync(path.join(distDir, '404.html'), notFound);

  // Client-only shell for jobs published after this build.
  fs.writeFileSync(path.join(distDir, 'app-shell.html'), injectMeta(shellHtml, {
    title: 'Careers | Undash-cop',
    description: 'Explore open roles at Undash-cop.',
    canonical: `${SITE}/careers`,
  }));

  const redirectCount = writeRedirects();
  console.log(`Meta prerender: wrote ${pages.length} HTML shells, 404.html, and ${redirectCount} legacy redirects under dist/`);
}

main().catch((err) => {
  console.error('prerender-meta-pages failed:', err);
  process.exit(1);
});
