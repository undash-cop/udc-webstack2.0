import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { StrictMode, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import BlogPrerenderApp from './BlogPrerenderApp';
import type { BlogPost } from '../data/blogData';
import { blogData } from '../data/blogData';
import { absolutizeOgImage, siteCanonical } from '../utils/seo';
import { buildBlogPostArticleStructuredData } from '../utils/blogPostArticleSchema';

function escapeClosingScript(json: string): string {
  return json.replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function escapeXmlText(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function clampText(value: string, maxLength: number): string {
  return value.length > maxLength ? `${value.slice(0, maxLength - 1).trimEnd()}…` : value;
}

function applyBlogArticleHead(html: string, post: BlogPost): string {
  const excerpt =
    post.excerpt.length > 160 ? `${post.excerpt.slice(0, 157)}…` : post.excerpt;
  const fullTitle = post.title.includes('Undash-cop') ? post.title : `${post.title} | Undash-cop`;
  const optimizedTitle = clampText(fullTitle, 60);
  const optimizedDescription = clampText(excerpt, 155);
  const canonical = siteCanonical(`/blog/${post.slug}`);
  const absoluteOg = absolutizeOgImage(post.image);

  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${escapeXmlText(optimizedTitle)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(optimizedDescription)}" />`,
  );
  const keywords = [post.category, ...post.tags].join(', ');
  out = out.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeAttr(keywords)}" />`,
  );

  const headClose = out.indexOf('</head>');
  const headSlice = headClose >= 0 ? out.slice(0, headClose) : out;
  const canonicalTag = `<link rel="canonical" href="${escapeAttr(canonical)}" />`;
  const existingCanonical = /<link\b[^>]*\brel=["']canonical["'][^>]*>/i;
  if (existingCanonical.test(headSlice)) {
    out = out.replace(existingCanonical, () => canonicalTag);
  } else {
    out = out.replace(/<meta\s+charset="UTF-8"\s*\/?>/i, (m) => `${m}\n    ${canonicalTag}`);
  }

  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="article" />`,
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(optimizedTitle)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(optimizedDescription)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(absoluteOg)}" />`,
  );

  out = out.replace(
    /<meta\s+property="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:url" content="${escapeAttr(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:title" content="${escapeAttr(optimizedTitle)}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:description" content="${escapeAttr(optimizedDescription)}" />`,
  );
  out = out.replace(
    /<meta\s+property="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:image" content="${escapeAttr(absoluteOg)}" />`,
  );

  const ld = buildBlogPostArticleStructuredData(post);
  const ldJson = escapeClosingScript(JSON.stringify(ld));
  const headEnd = out.lastIndexOf('</head>');
  if (headEnd !== -1) {
    const block = `\n    <script type="application/ld+json">${ldJson}</script>\n  `;
    out = `${out.slice(0, headEnd)}${block}${out.slice(headEnd)}`;
  }

  return out;
}

function injectBody(html: string, bodyHtml: string): string {
  const marker = /<div id="root">\s*<\/div>/;
  if (!marker.test(html)) throw new Error('dist/index.html missing empty <div id="root"></div>');
  return html.replace(marker, `<div id="root">${bodyHtml}</div>`);
}

const distRoot = path.join(__dirname, '..', '..', 'dist');
const templatePath = path.join(distRoot, 'index.html');
const shell = readFileSync(templatePath, 'utf8');

for (const post of blogData) {
  const location = `/blog/${post.slug}`;
  const bodyHtml = renderToString(
    createElement(StrictMode, null, createElement(BlogPrerenderApp, { location })),
  );
  let pageHtml = injectBody(shell, bodyHtml);
  pageHtml = applyBlogArticleHead(pageHtml, post);
  const outDir = path.join(distRoot, 'blog', post.slug);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf8');
}

console.log(`Blog prerender: wrote ${String(blogData.length)} pages under dist/blog/<slug>/index.html`);
