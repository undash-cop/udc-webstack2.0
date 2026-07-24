const RESOURCE_START_DATE = new Date('2020-07-01');
const RESOURCE_END_DATE = new Date();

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
      { name: 'ENISA Threat Landscape', url: 'https://www.enisa.europa.eu/publications/enisa-threat-landscape-2023' },
      { name: 'Verizon DBIR', url: 'https://www.verizon.com/business/resources/reports/dbir/' }
    ]
  },
  {
    title: 'EUP Suite 2.0 rollout kit',
    type: 'Playbook',
    category: 'Product',
    description:
      'Deployment notes for our unified HR, payroll, and ATS platform—data migration, permissions, and finance sign-off checkpoints used on real customer launches.',
    tags: ['EUP Suite 2.0', 'HR', 'Payroll', 'Undash-cop'],
    sources: [
      { name: 'EUP Suite 2.0 product', url: 'https://undash-cop.com/products/eup-suite-20' },
      { name: 'Live product', url: 'https://eup.undash-cop.com' }
    ]
  },
  {
    title: 'Futuro Expenses GST & export reference',
    type: 'Technical Guide',
    category: 'Product',
    description:
      'Field guide to INR ledgers, GST-ready exports, and privacy posture for our India-first personal finance app—aligned with how Futuro ships reports.',
    tags: ['Futuro Expenses', 'GST', 'India', 'Compliance'],
    sources: [
      { name: 'Futuro Expenses product', url: 'https://undash-cop.com/products/futuro-expenses' },
      { name: 'Futuro site', url: 'https://futuro.undash-cop.com' }
    ]
  },
  {
    title: 'RecruitAI workflow patterns for consultancies',
    type: 'Guide',
    category: 'Product',
    description:
      'Sourcing, screening, and scheduling patterns we implement in RecruitAI—with emphasis on auditable automation and consultant ownership.',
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
    title: 'Fotralife community moderation checklist',
    type: 'Template',
    category: 'Product',
    description:
      'Escalation paths, reputation thresholds, and itinerary QA steps used when Fotralife destination hubs go live.',
    tags: ['Fotralife', 'Travel', 'UGC', 'Moderation'],
    sources: [
      { name: 'Fotralife product', url: 'https://undash-cop.com/products/fotralife' },
      { name: 'Undash-cop products', url: 'https://undash-cop.com/products' },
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
      { name: 'YRB site', url: 'https://yrb-services.undash-cop.com' }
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

const resourceAuthors = [
  { name: 'Alex Thompson', role: 'Security Engineer' },
  { name: 'Priyanka Rao', role: 'Site Reliability Engineer' },
  { name: 'Michael Chen', role: 'Lead Architect' },
  { name: 'Liam Carter', role: 'VP Engineering' }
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
const resourceHeroPins = {
  'Q4 2025': 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=400&h=300&fit=crop&auto=format',
  'Q1 2026': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop&auto=format',
  'Q2 2026': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop&auto=format'
};
const toISO = (date) => date.toISOString().split('T')[0];
import { slugify } from '../utils/slug.js';

const resourceTitleFormats = [
  (theme, quarterLabel) => `${theme.title}: Quarterly Edition ${quarterLabel}`,
  (theme, quarterLabel) => `${theme.title} for Engineering Leaders (${quarterLabel})`,
  (theme, quarterLabel) => `${theme.title} — Applied Field Version (${quarterLabel})`,
  (theme, quarterLabel) => `Operational Toolkit: ${theme.title} (${quarterLabel})`
];

const addMonths = (date, count) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + count);
  return d;
};

const generateResources = () => {
  const rows = [];
  let cursor = new Date(RESOURCE_START_DATE);
  let id = 1;
  const categoryUsage = {};
  const slugUsed = new Set();

  while (cursor <= RESOURCE_END_DATE) {
    const theme = resourceThemes[(id - 1) % resourceThemes.length];
    const author = resourceAuthors[(id - 1) % resourceAuthors.length];
    const year = cursor.getFullYear();
    const quarter = Math.floor(cursor.getMonth() / 3) + 1;
    const quarterLabel = `Q${quarter} ${year}`;
    const formatTitle = resourceTitleFormats[(id - 1) % resourceTitleFormats.length];
    const resourceTitle = formatTitle(theme, quarterLabel);
    const usageCount = (categoryUsage[theme.category] || 0) + 1;
    categoryUsage[theme.category] = usageCount;
    const imagePool = resourceImagePools[theme.category] || resourceFallbackImages;
    const resourceImage = resourceHeroPins[quarterLabel] || imagePool[(usageCount - 1) % imagePool.length];

    const baseSlug = slugify(resourceTitle) || `resource-${id}`;
    let resSlug = baseSlug;
    let slugN = 2;
    while (slugUsed.has(resSlug)) {
      resSlug = `${baseSlug}-${slugN}`;
      slugN += 1;
    }
    slugUsed.add(resSlug);

    rows.push({
      id,
      slug: resSlug,
      title: resourceTitle,
      type: theme.type,
      category: theme.category,
      description: `${theme.description} Includes reference links for verification and industry alignment.`,
      author: author.name,
      authorRole: author.role,
      publishedDate: toISO(cursor),
      downloads: 600 + id * 37,
      fileSize: `${(0.7 + (id % 5) * 0.4).toFixed(1)} MB`,
      fileType: 'PDF',
      image: resourceImage,
      downloadUrl: theme.sources[0].url,
      featured: id % 4 === 0,
      tags: [...theme.tags, theme.category === 'Product' ? 'Undash-cop Products' : 'Industry Incidents']
    });

    cursor = addMonths(cursor, 3);
    id += 1;
  }

  return rows.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

/** Dedicated product resources appended on top of the quarterly catalog (keeps all generated rows). */
function appendProductResources(rows) {
  const slugUsed = new Set(rows.map((r) => r.slug));
  let nextId = rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;
  const productThemes = resourceThemes.filter((t) => t.category === 'Product');
  // Most recent → oldest publish dates for product resources
  const dates = productThemes.map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - idx * 14);
    return toISO(d);
  });

  productThemes.forEach((theme, idx) => {
    const resourceTitle = theme.title;
    const baseSlug = slugify(resourceTitle) || `product-resource-${nextId}`;
    let resSlug = baseSlug;
    let slugN = 2;
    while (slugUsed.has(resSlug)) {
      resSlug = `${baseSlug}-${slugN}`;
      slugN += 1;
    }
    slugUsed.add(resSlug);

    const author = resourceAuthors[idx % resourceAuthors.length];
    const imagePool = resourceImagePools.Product || resourceFallbackImages;
    const publishedDate = dates[idx % dates.length];
    const primarySource = theme.sources[0]?.url || 'https://undash-cop.com/products';

    rows.push({
      id: nextId,
      slug: resSlug,
      title: resourceTitle,
      type: theme.type,
      category: theme.category,
      description: `${theme.description} Includes reference links for verification and product alignment.`,
      author: author.name,
      authorRole: author.role,
      publishedDate,
      downloads: 900 + nextId * 41,
      fileSize: `${(0.9 + (idx % 5) * 0.3).toFixed(1)} MB`,
      fileType: 'PDF',
      image: imagePool[idx % imagePool.length],
      downloadUrl: primarySource,
      featured: idx % 3 === 0,
      tags: [...theme.tags, 'Undash-cop Products'],
    });
    nextId += 1;
  });

  return rows.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
}

export const resourceData = appendProductResources(generateResources());

export const getResourceById = (id) => {
  return resourceData.find(resource => resource.id === parseInt(id));
};

/** Resolve by numeric id (legacy URLs) or slug. */
export const resolveResource = (param) => {
  if (param == null || param === '') return undefined;
  const s = String(param);
  if (/^\d+$/.test(s)) return resourceData.find((r) => r.id === parseInt(s, 10));
  return resourceData.find((r) => r.slug === s);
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
