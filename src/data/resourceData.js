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
      { name: 'CISA Incident Response Resources', url: 'https://www.cisa.gov/resources-tools/services/incident-response' },
      { name: 'NIST Computer Security Incident Handling Guide', url: 'https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final' }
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
      { name: 'Cloudflare Postmortems', url: 'https://blog.cloudflare.com/tag/postmortem/' }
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
      { name: 'ENISA Threat Landscape', url: 'https://www.enisa.europa.eu/publications/enisa-threat-landscape' },
      { name: 'Verizon DBIR', url: 'https://www.verizon.com/business/resources/reports/dbir/' }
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
    'https://images.unsplash.com/photo-1554224155-3a589877462f?w=400&h=300&fit=crop&auto=format'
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
      tags: [...theme.tags, 'Industry Incidents']
    });

    cursor = addMonths(cursor, 3);
    id += 1;
  }

  return rows.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const resourceData = generateResources();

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
  return resourceData.filter(resource => resource.featured);
};

export const getResourcesByCategory = (category) => {
  if (category === 'All') return resourceData;
  return resourceData.filter(resource => resource.category === category);
};

export const getResourcesByType = (type) => {
  if (type === 'All') return resourceData;
  return resourceData.filter(resource => resource.type === type);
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
