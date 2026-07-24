/**
 * After Vite build, write route-specific HTML shells with unique title/description.
 * Netlify serves these files preferentially over the SPA fallback, so Googlebot
 * sees distinct meta per URL instead of the shared index.html defaults.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
      'Whitepapers, guides, templates, and tools for startups and growing businesses from Undash-cop.',
  },
  {
    path: '/ai',
    title: 'AI Capabilities | Undash-cop',
    description:
      'Undash-cop uses AI in production across recruitment, interviews, multilingual communication, and health tracking. Real AI, real outcomes.',
  },
  {
    path: '/products',
    title: 'Products | Undash-cop',
    description:
      '11 production-ready products across HR, finance, recruitment, marketing automation, field services, and open-source billing.',
  },
  {
    path: '/about',
    title: 'About Undash-cop',
    description:
      'Long-term technology partner for software, cloud, and AI. Official partners with NxtGen Partnerships and Anthropic Claude Networks.',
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
      'Portfolio of projects across industries. See how we help startups and businesses with software, cloud, and automation.',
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

function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .trim()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function injectMeta(html, { title, description, canonical, noIndex = false }) {
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(clamp(description));
  const safeCanonical = escapeAttr(canonical);
  const robots = noIndex ? 'noindex, nofollow' : 'index, follow';

  let out = html;

  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${safeTitle}</title>`);

  if (/<meta\s+name="description"/i.test(out)) {
    out = out.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`,
    );
  } else {
    out = out.replace(/<\/title>/i, `</title>\n    <meta name="description" content="${safeDesc}" />`);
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
      `<link rel="canonical" href="${safeCanonical}" />`,
    );
  } else {
    out = out.replace(
      /<meta\s+name="robots"[^>]*>/i,
      (m) => `${m}\n    <link rel="canonical" href="${safeCanonical}" />`,
    );
  }

  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:url" content="${safeCanonical}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:title" content="${safeTitle}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:description" content="${safeDesc}" />`,
  );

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
    canonical,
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

async function main() {
  if (!fs.existsSync(indexPath)) {
    console.error('prerender-meta-pages: dist/index.html missing — run vite build first');
    process.exit(1);
  }

  const shellHtml = fs.readFileSync(indexPath, 'utf8');
  let written = 0;

  for (const page of STATIC_PAGES) {
    writePage(page.path, page, shellHtml);
    written += 1;
  }

  const companyMod = await import(pathToFileURL(path.join(root, 'src/data/companyData.js')).href);
  const companyData = companyMod.default || companyMod;

  const products = companyData?.products || [];
  for (const product of products) {
    const slug = slugify(product.name);
    if (!slug) continue;
    writePage(`/products/${slug}`, {
      title: `${product.name} | Undash-cop`,
      description: product.description || product.tagline || `${product.name} by Undash-cop`,
    }, shellHtml);
    written += 1;
  }

  console.log(`Meta prerender: wrote ${written} HTML shells under dist/`);
}

main().catch((err) => {
  console.error('prerender-meta-pages failed:', err);
  process.exit(1);
});
