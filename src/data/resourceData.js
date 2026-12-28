import { CONTENT_AS_OF, addDays, addMonths, toISODate as toISO } from '../utils/contentClock.js';
import { slugify } from '../utils/slug.js';
import { EDITORIAL_AUTHOR } from './editorialAuthor.js';
import { resourceContent } from './resourceContent.js';

const LEGACY_RESOURCE_START_DATE = new Date('2020-07-01');
const LEGACY_RESOURCE_END_DATE = new Date('2026-12-28');
const PRODUCT_RESOURCE_ANCHOR_DATE = '2026-12-28';

const resourceThemes = [
  {
    title: 'Incident Response Playbook',
    type: 'Template',
    category: 'Security',
    description: 'Practical response workflow modeled on lessons from major public cyber and service incidents.',
    tags: ['Incident Response', 'Security', 'Operations'],
    sources: [
      { name: 'CISA US-CERT Resources', url: 'https://www.cisa.gov/uscert' },
      { name: 'NIST Computer Security Incident Handling Guide (SP 800-61)', url: 'https://nist.gov/publications/computer-security-incident-handling-guide' }
    ]
  },
  {
    title: 'Reliability Postmortem Workbook',
    type: 'Workbook',
    category: 'Reliability',
    description: 'A post-incident review template for engineering teams operating production systems with SLO commitments.',
    tags: ['Postmortem', 'SRE', 'Reliability'],
    sources: [
      { name: 'Google SRE Workbook', url: 'https://sre.google/workbook/table-of-contents/' },
      { name: 'Cloudflare Postmortems', url: 'https://blog.cloudflare.com/tag/post-mortem/' }
    ]
  },
  {
    title: 'Secure Dependency Management Guide',
    type: 'Technical Guide',
    category: 'Development',
    description: 'Guidance for reducing software supply-chain risk using SBOM, patch SLAs, and vulnerability workflows.',
    tags: ['Supply Chain Security', 'SBOM', 'Development'],
    sources: [
      { name: 'CISA SBOM Resources', url: 'https://www.cisa.gov/sbom' },
      { name: 'OWASP Dependency-Track', url: 'https://owasp.org/www-project-dependency-track/' }
    ]
  },
  {
    title: 'Quarterly Risk Review Deck',
    type: 'Template',
    category: 'Governance',
    description: 'Executive-ready template for quarterly technology risk review tied to real incident trends.',
    tags: ['Governance', 'Risk', 'Leadership'],
    sources: [
      { name: 'ENISA Threat Landscape', url: 'https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026' },
      { name: 'Verizon DBIR', url: 'https://www.verizon.com/business/resources/reports/dbir/' }
    ]
  },
  {
    title: 'EUP Suite 3.0 rollout kit',
    legacyTitle: 'EUP Suite 2.0 rollout kit',
    type: 'Playbook',
    category: 'Product',
    description:
      'A setup checklist for moving a small Indian Private Limited team onto EUP Suite: company profile, projects, GST invoicing, and a weekly routine.',
    tags: ['EUP Suite 3.0', 'GST', 'Startups', 'Undash-cop'],
    sources: [
      { name: 'EUP Suite 3.0 product', url: 'https://undash-cop.com/products/eup-suite-30' },
      { name: 'Live product', url: 'https://eup.undash-cop.com' }
    ]
  },
  {
    title: 'Futuro Expenses budgeting and tax reference',
    legacyTitle: 'Futuro Expenses GST & export reference',
    type: 'Technical Guide',
    category: 'Product',
    description:
      'A routine for tracking spending, setting budgets, and preparing tax reports in Futuro Expenses.',
    tags: ['Futuro Expenses', 'Budgeting', 'Tax', 'India'],
    sources: [
      { name: 'Futuro Expenses product', url: 'https://undash-cop.com/products/futuro-expenses' },
      { name: 'Futuro site', url: 'https://futuro.undash-cop.com' }
    ]
  },
  {
    title: 'RecruitAI workflow patterns for hiring teams',
    legacyTitle: 'RecruitAI workflow patterns for consultancies',
    type: 'Guide',
    category: 'Product',
    description:
      'Resume parsing, candidate ranking, and interview scheduling patterns for RecruitAI, with your hiring team in charge of every decision.',
    tags: ['RecruitAI', 'Hiring', 'Automation', 'ATS'],
    sources: [
      { name: 'RecruitAI product', url: 'https://undash-cop.com/products/recruitai' },
      { name: 'RecruitAI site', url: 'https://recruitai.undash-cop.com' }
    ]
  },
  {
    title: 'Serviso billing operations quickstart',
    type: 'Template',
    category: 'Product',
    description:
      'Invoice templates, acknowledgement flows, and reminder cadences tailored to service centers using Serviso day to day.',
    tags: ['Serviso', 'Invoicing', 'SMB', 'Operations'],
    sources: [
      { name: 'Serviso product', url: 'https://undash-cop.com/products/serviso' },
      { name: 'Serviso site', url: 'https://serviso.undash-cop.com' }
    ]
  },
  {
    title: 'Undash Studio prompt-to-publish field guide',
    type: 'Guide',
    category: 'Product',
    description:
      'Chat prompts, visual-edit workflows, credit usage rules, and deploy/export checklists for Undash Studio agency and founder teams.',
    tags: ['Undash Studio', 'AI Builder', 'Web', 'INR'],
    sources: [
      { name: 'Undash Studio product', url: 'https://undash-cop.com/products/undash-studio' },
      { name: 'Open builder', url: 'https://studio.undash-cop.com' }
    ]
  },
  {
    title: 'Fotralife ride and trek planning checklist',
    legacyTitle: 'Fotralife community moderation checklist',
    type: 'Template',
    category: 'Product',
    description:
      'Route, safety, gear, and communication checks for organizing a group bike ride or trek.',
    tags: ['Fotralife', 'Adventure', 'Safety', 'Events'],
    sources: [
      { name: 'Fotralife product', url: 'https://undash-cop.com/products/fotralife' },
      { name: 'Fotralife site', url: 'https://fotralife.com' },
    ]
  },
  {
    title: 'Game Of Coders interview assist runbook',
    type: 'Playbook',
    category: 'Product',
    description:
      'Consent copy, latency budgets, and failure modes for coaches piloting Game Of Coders beside live technical interviews.',
    tags: ['Game Of Coders', 'Interviews', 'Privacy', 'Desktop'],
    sources: [
      { name: 'Game Of Coders product', url: 'https://undash-cop.com/products/game-of-coders' },
      { name: 'Game Of Coders app', url: 'https://gameofcoders.app/' }
    ]
  },
  {
    title: 'Aurum Signal multilingual campaign kit',
    type: 'Template',
    category: 'Product',
    description:
      'Brand-voice templates, locale fallbacks, and regional kill-switch patterns for Aurum Signal WhatsApp and email campaigns.',
    tags: ['Aurum Signal', 'WhatsApp', 'Multilingual', 'Marketing'],
    sources: [
      { name: 'Aurum Signal product', url: 'https://undash-cop.com/products/aurum-signal' },
      { name: 'Aurum Signal site', url: 'https://aurumsignal.undash-cop.com' }
    ]
  },
  {
    title: 'YRB Services shop-floor operations pack',
    type: 'Workbook',
    category: 'Product',
    description:
      'Work-order intake, parts reservation, warranty history, and GST billing checklists for YRB Services repair centers.',
    tags: ['YRB Services', 'Field Service', 'Warranty', 'GST'],
    sources: [
      { name: 'YRB Services product', url: 'https://undash-cop.com/products/yrb-services' },
      { name: 'Undash-cop products', url: 'https://undash-cop.com/products' },
    ]
  },
  {
    title: 'Metrics Billing Platform fork & deploy guide',
    type: 'Technical Guide',
    category: 'Product',
    description:
      'Workers + D1 + RDS setup, Razorpay webhook reconciliation, and re-runnable invoice jobs for Metrics Billing Platform.',
    tags: ['Metrics Billing', 'Open Source', 'FinOps', 'Razorpay'],
    sources: [
      { name: 'Metrics Billing product', url: 'https://undash-cop.com/products/metrics-billing-platform' },
      { name: 'GitHub repository', url: 'https://github.com/undash-cop/metrics-billable-platform' }
    ]
  },
  {
    title: 'My Macros coach onboarding sheet',
    type: 'Template',
    category: 'Product',
    description:
      'Privacy posture, macro goal setup, and offline sync expectations for wellness coaches introducing My Macros to clients.',
    tags: ['My Macros', 'Nutrition', 'Health', 'Privacy'],
    sources: [
      { name: 'My Macros product', url: 'https://undash-cop.com/products/my-macros' },
      { name: 'Undash-cop products', url: 'https://undash-cop.com/products' },
    ]
  }
];

const resourceImagePools = {
  Security: [
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&h=300&fit=crop&auto=format'
  ],
  Reliability: [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1580894908361-967195033215?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=300&fit=crop&auto=format'
  ],
  Development: [
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop&auto=format'
  ],
  Governance: [
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop&auto=format'
  ],
  Product: [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format'
  ]
};
const resourceFallbackImages = [
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&auto=format'
];
const legacyResourceTitleFormats = [
  (theme, quarterLabel) => `${theme.title}: Quarterly Edition ${quarterLabel}`,
  (theme, quarterLabel) => `${theme.title} for Engineering Leaders (${quarterLabel})`,
  (theme, quarterLabel) => `${theme.title} — Applied Field Version (${quarterLabel})`,
  (theme, quarterLabel) => `Operational Toolkit: ${theme.title} (${quarterLabel})`
];

/** Markdown document offered as the download for a resource. */
export function buildResourceDocument(resource) {
  const lines = [
    `# ${resource.title}`,
    '',
    `${resource.type} · ${resource.category} · ${resource.publishedDate}`,
    '',
    resource.description,
    ''
  ];
  for (const section of resource.sections) {
    lines.push(`## ${section.heading}`, '', ...section.items.map((item) => `- [ ] ${item}`), '');
  }
  lines.push('## References', '', ...resource.sources.map((source) => `- [${source.name}](${source.url})`), '');
  lines.push(`Published by Undash-cop · https://undash-cop.com/resources/${resource.slug}`, '');
  return lines.join('\n');
}

const generateResources = () => {
  const ordered = [
    ...resourceThemes.filter((t) => t.category === 'Product'),
    ...resourceThemes.filter((t) => t.category !== 'Product')
  ];
  const categoryUsage = {};
  return ordered.map((theme, idx) => {
    const usage = categoryUsage[theme.category] || 0;
    categoryUsage[theme.category] = usage + 1;
    const imagePool = resourceImagePools[theme.category] || resourceFallbackImages;
    const resource = {
      id: 1001 + idx,
      slug: slugify(theme.title),
      title: theme.title,
      type: theme.type,
      category: theme.category,
      description: theme.description,
      sections: resourceContent[theme.title],
      sources: theme.sources,
      author: EDITORIAL_AUTHOR.name,
      authorRole: EDITORIAL_AUTHOR.role,
      publishedDate: toISO(addDays(PRODUCT_RESOURCE_ANCHOR_DATE, -idx * 14)),
      fileType: 'MD',
      image: imagePool[usage % imagePool.length],
      featured: idx % 4 === 0,
      tags: [...theme.tags, theme.category === 'Product' ? 'Undash-cop Products' : 'Industry Incidents']
    };
    const bytes = new TextEncoder().encode(buildResourceDocument(resource)).length;
    return { ...resource, fileSize: `${Math.max(1, Math.ceil(bytes / 1024))} KB` };
  }).filter((resource) => new Date(resource.publishedDate) <= CONTENT_AS_OF);
};

export const resourceData = generateResources();

/** Former URLs mapped to the resource that replaced them. */
export const legacyResourceSlugs = (() => {
  const map = {};
  for (const theme of resourceThemes) {
    if (theme.legacyTitle) map[slugify(theme.legacyTitle)] = slugify(theme.title);
  }
  let cursor = new Date(LEGACY_RESOURCE_START_DATE);
  let id = 1;
  while (cursor <= LEGACY_RESOURCE_END_DATE) {
    const theme = resourceThemes[(id - 1) % resourceThemes.length];
    const quarterLabel = `Q${Math.floor(cursor.getUTCMonth() / 3) + 1} ${cursor.getUTCFullYear()}`;
    const formatTitle = legacyResourceTitleFormats[(id - 1) % legacyResourceTitleFormats.length];
    const target = slugify(theme.title);
    const legacySlug = slugify(formatTitle({ title: theme.legacyTitle || theme.title }, quarterLabel));
    map[legacySlug] = target;
    if (legacySlug.includes('eup-suite-20')) map[legacySlug.replace('eup-suite-20', 'eup-dashboard')] = target;
    map[String(id)] = target;
    cursor = addMonths(cursor, 3);
    id += 1;
  }
  return map;
})();

export const getResourceById = (id) => {
  return resourceData.find(resource => resource.id === parseInt(id));
};

/** Resolve by numeric id (legacy URLs) or slug. */
export const resolveResource = (param) => {
  if (param == null || param === '') return undefined;
  const s = String(param);
  if (/^\d+$/.test(s) && !legacyResourceSlugs[s]) return resourceData.find((r) => r.id === parseInt(s, 10));
  const slug = legacyResourceSlugs[s] || s;
  return resourceData.find((r) => r.slug === slug);
};

export const getFeaturedResources = () => {
  return resourceData
    .filter(resource => resource.featured)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getResourcesByCategory = (category) => {
  if (category === 'All') return resourceData;
  return resourceData
    .filter(resource => resource.category === category)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getResourcesByType = (type) => {
  if (type === 'All') return resourceData;
  return resourceData
    .filter(resource => resource.type === type)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getResourceCategories = () => {
  const categories = [...new Set(resourceData.map(resource => resource.category))];
  return categories.map(category => ({
    id: category,
    name: category,
    count: resourceData.filter(resource => resource.category === category).length
  }));
};

export const getResourceTypes = () => {
  const types = [...new Set(resourceData.map(resource => resource.type))];
  return types.map(type => ({
    id: type,
    name: type,
    count: resourceData.filter(resource => resource.type === type).length
  }));
};
