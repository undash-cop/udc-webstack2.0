const CASE_START_DATE = new Date('2020-07-01');
const CASE_END_DATE = new Date();

const caseThemes = [
  {
    title: 'Zero-Trust Security Transformation',
    client: 'Enterprise Identity Group',
    industry: 'Cybersecurity',
    challenge: 'After high-profile identity and supply-chain incidents, the organization needed stronger access boundaries and visibility.',
    solution: 'Implemented zero-trust access controls, endpoint posture checks, and centralized identity telemetry with staged migration.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Cloudflare', 'Okta']
  },
  {
    title: 'Global Service Resilience Program',
    client: 'Digital Platform Co.',
    industry: 'SaaS',
    challenge: 'Major ecosystem outages exposed control-plane and dependency risks across mission-critical customer flows.',
    solution: 'Built multi-region failover, progressive delivery gates, and SLO-based incident response with trace-driven diagnostics.',
    technologies: ['React', 'TypeScript', 'Kafka', 'Redis', 'Prometheus']
  },
  {
    title: 'Travel Marketplace & Booking Platform',
    client: 'Regional Travel Network',
    industry: 'Travel & Hospitality',
    challenge: 'Fragmented partner APIs, seasonal demand spikes, and multilingual content made it hard to scale search and booking without errors.',
    solution: 'Unified catalog and itinerary flows, resilient integrations with suppliers, and observability for peak-traffic weekends.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'CDN']
  },
  {
    title: 'Finance Ops & Billing Automation',
    client: 'Growth Finance Corp.',
    industry: 'FinTech',
    challenge: 'Manual reconciliation, multi-entity invoicing, and GST-ready reporting slowed month-end close and cash visibility.',
    solution: 'Automated invoice lifecycles, rule-based reconciliation, and dashboards for finance and leadership.',
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'Razorpay', 'Cloudflare Workers']
  },
  {
    title: 'ERP-Style HR & Operations Hub',
    client: 'Multi-Entity Services Group',
    industry: 'ERP & Operations',
    challenge: 'Spreadsheets and disconnected tools for payroll, ATS, and approvals could not scale across locations.',
    solution: 'Delivered a unified HR, finance, and workflow layer with role-based access and audit-friendly exports.',
    technologies: ['React', 'Python', 'PostgreSQL', 'Docker', 'REST APIs']
  },
  {
    title: 'E-Commerce Catalog & Checkout Modernization',
    client: 'Omni-Channel Retail Partner',
    industry: 'E-Commerce',
    challenge: 'Legacy storefront, inventory drift, and payment edge cases hurt conversion and support load.',
    solution: 'Rebuilt product catalog, checkout, and admin workflows with inventory sync and payment hardening.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Payment APIs', 'Caching']
  },
  {
    title: 'EUP Suite 2.0 for a multi-branch services company',
    client: 'India-based professional services partner',
    industry: 'ERP & Operations',
    challenge:
      'Leadership lacked a trustworthy headcount-to-cash snapshot. HR records, recruiter exports, and finance models diverged every planning cycle.',
    solution:
      'Consolidated employee lifecycle, recruitment, and financial dashboards on EUP Suite 2.0 with role-based access and reconciled payroll batches.',
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'EUP Suite 2.0'],
    productStory: true
  },
  {
    title: 'RecruitAI pipeline for a hiring consultancy',
    client: 'Boutique recruitment firm (APAC)',
    industry: 'SaaS',
    challenge:
      'Consultants spent cycles on duplicate sourcing, manual screening packets, and calendar ping-pong instead of closing roles.',
    solution:
      'Deployed RecruitAI for pooled sourcing, ranked shortlists with explainable notes, and automated scheduling handoffs while keeping human sign-off on offers.',
    technologies: ['React', 'Node.js', 'RecruitAI', 'REST APIs'],
    productStory: true
  },
  {
    title: 'Futuro Expenses adoption for a distributed team',
    client: 'Remote-first product team',
    industry: 'FinTech',
    challenge:
      'Employees filed expenses in ad-hoc sheets; finance could not produce consistent GST-ready exports at month end.',
    solution:
      'Standardized capture on Futuro Expenses with shared categories, approvals, and export packs matched to accountant expectations.',
    technologies: ['React', 'Futuro Expenses', 'Mobile', 'Exports'],
    productStory: true
  },
  {
    title: 'Serviso invoicing modernization for repair centers',
    client: 'Multi-site hardware service network',
    industry: 'E-Commerce',
    challenge:
      'Manual invoices, fragmented customer histories, and late payments strained technicians and billing staff.',
    solution:
      'Rolled out Serviso for templated invoicing, digital receipts, reminders, and reporting across locations with shared branding.',
    technologies: ['React', 'Serviso', 'Cloud storage', 'PDF generation'],
    productStory: true
  },
  {
    title: 'Undash Studio AI builder rollout for an agency team',
    client: 'Mumbai digital agency',
    industry: 'SaaS',
    challenge:
      'Client landing pages took a week of design and handoff; briefs arrived over WhatsApp and stalled in review cycles.',
    solution:
      'Adopted Undash Studio chat-to-build for first drafts, visual polish without burning credits, and same-day deploy or React export.',
    technologies: ['Undash Studio', 'React', 'Tailwind', 'Razorpay'],
    productStory: true
  },
  {
    title: 'Fotralife community launch for a travel network',
    client: 'Regional travel community partner',
    industry: 'Travel & Hospitality',
    challenge:
      'UGC photos and itineraries outpaced moderation; destination hubs lacked trustworthy discovery and abuse escalation.',
    solution:
      'Launched Fotralife with reputation-weighted uploads, searchable itineraries, and moderator tooling shipped alongside growth features.',
    technologies: ['Fotralife', 'React', 'CDN', 'Moderation APIs'],
    productStory: true
  },
  {
    title: 'Game Of Coders interview assist for a hiring program',
    client: 'Engineering talent accelerator',
    industry: 'SaaS',
    challenge:
      'Candidates struggled with live technical interviews; tools either leaked presence on screen share or failed under latency.',
    solution:
      'Piloted Game Of Coders with dual-audio capture, stealth overlays, and offline-tolerant assist paths that keep consent explicit.',
    technologies: ['Game Of Coders', 'Desktop', 'Local AI', 'WebRTC'],
    productStory: true
  },
  {
    title: 'Aurum Signal multilingual outreach for a D2C brand',
    client: 'Bengaluru D2C retailer',
    industry: 'E-Commerce',
    challenge:
      'Customer messaging across WhatsApp, email, and social needed 6+ Indian languages without cloning content teams.',
    solution:
      'Deployed Aurum Signal with brand-constrained templates, locale-safe fallbacks, and campaign kill switches by region.',
    technologies: ['Aurum Signal', 'WhatsApp Business API', 'CRM hooks'],
    productStory: true
  },
  {
    title: 'YRB Services ops stack for multi-bay repair shops',
    client: 'Hardware service franchise group',
    industry: 'ERP & Operations',
    challenge:
      'Work orders, warranty claims, serialized parts, and GST billing lived in separate sheets—disputes months later had no audit trail.',
    solution:
      'Standardized YRB Services for intake-to-invoice, parts reservations, technician mobile flows, and receivables aging reports.',
    technologies: ['YRB Services', 'Mobile', 'PostgreSQL', 'GST exports'],
    productStory: true
  },
  {
    title: 'Metrics Billing Platform adoption for a SaaS finops team',
    client: 'India-first B2B SaaS',
    industry: 'FinTech',
    challenge:
      'Usage events, Razorpay webhooks, and multi-tenant invoices lacked idempotent replay—month-end reconciliation was manual.',
    solution:
      'Forked Metrics Billing Platform on Workers + Postgres with D1 ingestion, re-runnable invoice jobs, and full audit trails.',
    technologies: ['Metrics Billing Platform', 'Cloudflare Workers', 'RDS', 'Razorpay'],
    productStory: true
  },
  {
    title: 'My Macros nutrition tracking pilot for a wellness cohort',
    client: 'Digital wellness coaching practice',
    industry: 'Health & Fitness',
    challenge:
      'Clients abandoned food logs mid-week; coaches lacked privacy-safe progress views without building custom apps.',
    solution:
      'Rolled out My Macros with AI meal guidance, macro dashboards, and encrypted sync that works offline between sessions.',
    technologies: ['My Macros', 'React', 'Encryption', 'Health data APIs'],
    productStory: true
  }
];

const caseSources = [
  { name: 'CISA Cybersecurity Advisories', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
  { name: 'NIST National Vulnerability Database', url: 'https://nvd.nist.gov/' },
  { name: 'Cloudflare Postmortems', url: 'https://blog.cloudflare.com/tag/post-mortem/' },
  { name: 'Google Cloud Status Dashboard', url: 'https://status.cloud.google.com/summary' },
  { name: 'Microsoft Azure Status History', url: 'https://azure.status.microsoft/status/history/' }
];

const caseImagePools = {
  Cybersecurity: [
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=800&h=400&fit=crop&auto=format'
  ],
  SaaS: [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1580894908361-967195033215?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop&auto=format'
  ],
  'Travel & Hospitality': [
    'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=400&fit=crop&auto=format'
  ],
  FinTech: [
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&auto=format'
  ],
  'ERP & Operations': [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop&auto=format'
  ],
  'E-Commerce': [
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop&auto=format'
  ],
  'Health & Fitness': [
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&h=400&fit=crop&auto=format'
  ]
};
const caseFallbackImages = [
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=400&fit=crop&auto=format'
];
const caseHeroPins = {
  '2026-03': 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop&auto=format',
  '2026-04': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop&auto=format',
  '2026-05': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop&auto=format'
};
const toISO = (date) => date.toISOString().split('T')[0];
import { slugify } from '../utils/slug.js';

const caseTitleFormats = [
  (theme, monthLabel) => `${theme.title} — Implementation Review (${monthLabel})`,
  (theme, monthLabel) => `How We Delivered ${theme.title} in Production (${monthLabel})`,
  (theme, monthLabel) => `${theme.title}: Outcomes, Tradeoffs, and Lessons (${monthLabel})`,
  (theme, monthLabel) => `${theme.title} Playbook: Architecture to Operations (${monthLabel})`
];

const addMonths = (date, count) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + count);
  return d;
};

const generateCaseStudies = () => {
  const items = [];
  let cursor = new Date(CASE_START_DATE);
  let id = 1;
  const industryUsage = {};
  const slugUsed = new Set();

  while (cursor <= CASE_END_DATE) {
    const theme = caseThemes[(id - 1) % caseThemes.length];
    const sourceA = caseSources[(id - 1) % caseSources.length];
    const sourceB = caseSources[id % caseSources.length];
    const monthLabel = toISO(cursor).slice(0, 7);
    const formatTitle = caseTitleFormats[(id - 1) % caseTitleFormats.length];
    const usageCount = (industryUsage[theme.industry] || 0) + 1;
    industryUsage[theme.industry] = usageCount;
    const imagePool = caseImagePools[theme.industry] || caseFallbackImages;
    const caseImage = caseHeroPins[monthLabel] || imagePool[(usageCount - 1) % imagePool.length];

    const titleStr = formatTitle(theme, monthLabel);
    const baseSlug = slugify(titleStr) || `case-${id}`;
    let slug = baseSlug;
    let slugN = 2;
    while (slugUsed.has(slug)) {
      slug = `${baseSlug}-${slugN}`;
      slugN += 1;
    }
    slugUsed.add(slug);

    items.push({
      id,
      slug,
      title: titleStr,
      client: theme.client,
      industry: theme.industry,
      duration: `${4 + (id % 5)} months`,
      teamSize: `${6 + (id % 9)} developers`,
      budget: `$${(90 + id * 3) * 1000}`,
      image: caseImage,
      challenge: theme.challenge,
      solution: `${theme.solution}${
        theme.productStory
          ? ' Success was measured on adoption, reconciliation accuracy, and hours returned to operators each week.'
          : ' This case study maps implementation choices to lessons from widely documented real-world incidents.'
      }`,
      results: theme.productStory
        ? [
            `${22 + (id % 28)}% faster month-end operational reviews`,
            `${18 + (id % 24)}% reduction in manual data re-entry`,
            `${35 + (id % 30)}% more consistent reporting across teams`,
            `${12 + (id % 18)}% improvement in on-time billing or reimbursements`
          ]
        : [
            `${20 + (id % 35)}% faster incident triage`,
            `${15 + (id % 30)}% lower recovery time`,
            `${98 + ((id % 20) / 100)}% critical workflow availability`,
            `${10 + (id % 25)}% reduction in repeat production defects`
          ],
      technologies: theme.technologies,
      testimonial: {
        quote: 'This program improved resilience and gave leadership confidence during high-risk release windows.',
        author: 'Program Sponsor',
        role: 'Technology Leader',
        company: theme.client
      },
      featured: id % 6 === 0,
      views: 700 + id * 17,
      likes: 40 + (id % 130),
      shares: 10 + (id % 40),
      comments: 4 + (id % 22),
      publishedDate: toISO(cursor),
      lastUpdated: toISO(addMonths(cursor, 0)),
      status: 'completed',
      projectPhase: 'Live & Maintained',
      documents: [
        { name: 'Implementation Summary', type: 'PDF', size: '2.0 MB' },
        { name: 'Risk & Controls Matrix', type: 'PDF', size: '1.3 MB' },
        { name: `Reference Sources: ${sourceA.name} / ${sourceB.name}`, type: 'LINKS', size: 'N/A' }
      ]
    });

    cursor = addMonths(cursor, 1);
    id += 1;
  }

  return items.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

/** Dedicated product case studies appended on top of the monthly catalog (keeps all generated rows). */
function appendProductCaseStudies(items) {
  const slugUsed = new Set(items.map((i) => i.slug));
  let nextId = items.reduce((m, r) => Math.max(m, r.id), 0) + 1;

  const spotlights = caseThemes.filter((t) => t.productStory);
  // Most recent → oldest publish dates for product spotlights
  const dates = spotlights.map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - idx * 12);
    return toISO(d);
  });

  spotlights.forEach((theme, idx) => {
    const titleStr = theme.title;
    const baseSlug = slugify(titleStr) || `product-case-${nextId}`;
    let slug = baseSlug;
    let slugN = 2;
    while (slugUsed.has(slug)) {
      slug = `${baseSlug}-${slugN}`;
      slugN += 1;
    }
    slugUsed.add(slug);

    const imagePool = caseImagePools[theme.industry] || caseFallbackImages;
    const publishedDate = dates[idx % dates.length];

    items.push({
      id: nextId,
      slug,
      title: titleStr,
      client: theme.client,
      industry: theme.industry,
      duration: `${4 + (idx % 5)} months`,
      teamSize: `${6 + (idx % 9)} developers`,
      budget: `$${(120 + idx * 8) * 1000}`,
      image: imagePool[idx % imagePool.length],
      challenge: theme.challenge,
      solution: `${theme.solution} Success was measured on adoption, reconciliation accuracy, and hours returned to operators each week.`,
      results: [
        `${22 + (idx % 28)}% faster operational reviews`,
        `${18 + (idx % 24)}% reduction in manual re-entry`,
        `${35 + (idx % 30)}% more consistent reporting`,
        `${12 + (idx % 18)}% improvement in on-time outcomes`,
      ],
      technologies: theme.technologies,
      testimonial: {
        quote: 'This program improved day-to-day operations and gave leadership clearer signals without adding headcount.',
        author: 'Program Sponsor',
        role: 'Technology Leader',
        company: theme.client,
      },
      featured: idx % 3 === 0,
      views: 1200 + nextId * 19,
      likes: 60 + (nextId % 90),
      shares: 14 + (nextId % 30),
      comments: 6 + (nextId % 18),
      publishedDate,
      lastUpdated: publishedDate,
      status: 'completed',
      projectPhase: 'Live & Maintained',
      documents: [
        { name: 'Implementation Summary', type: 'PDF', size: '2.0 MB' },
        { name: 'Product Outcomes Brief', type: 'PDF', size: '1.1 MB' },
        { name: `Product: ${theme.technologies.find((t) => !['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Mobile', 'CDN'].includes(t)) || theme.title}`, type: 'LINKS', size: 'N/A' },
      ],
    });
    nextId += 1;
  });

  return items.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
}

export const caseStudiesData = appendProductCaseStudies(generateCaseStudies());

export const getCaseStudyById = (id) => {
  return caseStudiesData.find(study => study.id === parseInt(id));
};

/** Resolve by numeric id (legacy URLs) or slug. */
export const resolveCaseStudy = (param) => {
  if (param == null || param === '') return undefined;
  const s = String(param);
  if (/^\d+$/.test(s)) return caseStudiesData.find((study) => study.id === parseInt(s, 10));
  return caseStudiesData.find((study) => study.slug === s);
};

export const getFeaturedCaseStudies = () => {
  return caseStudiesData
    .filter(study => study.featured)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getCaseStudiesByIndustry = (industry) => {
  if (industry === 'All') return caseStudiesData;
  return caseStudiesData
    .filter(study => study.industry === industry)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};
