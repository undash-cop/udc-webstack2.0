import { CONTENT_AS_OF, addDays, addMonths, toISODate as toISO } from '../utils/contentClock.js';
import { slugify } from '../utils/slug.js';

const LEGACY_CASE_START_DATE = new Date('2020-07-01');
const LEGACY_CASE_END_DATE = new Date('2026-12-28');
const PRODUCT_CASE_ANCHOR_DATE = '2026-12-28';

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
    title: 'EUP Suite for a three-person Indian Pvt Ltd',
    legacyTitle: 'EUP Suite 2.0 for a multi-branch services company',
    client: 'Early-stage services startup',
    industry: 'ERP & Operations',
    challenge:
      'Leads, project hours, and GST invoices were spread across spreadsheets and chat threads, so billing lagged and follow-ups were missed.',
    solution:
      'Bring tasks, timesheets, leads, GST invoicing, and hiring into one EUP Suite workspace, with a single company profile and accountant-ready exports.',
    technologies: ['EUP Suite 3.0', 'React', 'PostgreSQL', 'Keycloak'],
    productStory: true
  },
  {
    title: 'RecruitAI pipeline for a growing Indian hiring team',
    legacyTitle: 'RecruitAI pipeline for a hiring consultancy',
    client: 'Growing Bengaluru technology company',
    industry: 'SaaS',
    challenge:
      'A small HR team spent hours reading resumes from job boards and coordinating interviews by email, which slowed down hiring.',
    solution:
      'Adopt RecruitAI to parse resumes, rank candidates against each job description, and coordinate interviews, with the hiring team reviewing every shortlist.',
    technologies: ['React', 'Node.js', 'RecruitAI', 'REST APIs'],
    productStory: true
  },
  {
    title: 'Futuro Expenses adoption for a distributed team',
    client: 'Remote-first product team',
    industry: 'FinTech',
    challenge:
      'Team members tracked expenses in ad-hoc sheets, so month-end reports were inconsistent and late.',
    solution:
      'Move expense tracking to Futuro Expenses with consistent categories, budgets, and Excel and PDF exports.',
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
      'Adopted Undash Studio chat-to-build for first drafts, visual polish without burning credits, and same-day publishing or code export.',
    technologies: ['Undash Studio', 'HTML', 'GitHub', 'Razorpay'],
    productStory: true
  },
  {
    title: 'Fotralife events and community for outdoor enthusiasts',
    legacyTitle: 'Fotralife community launch for a travel network',
    client: 'Outdoor adventure community',
    industry: 'Travel & Hospitality',
    challenge:
      'Ride and trek announcements were scattered across chat groups, making it hard for newcomers to find events and know what to expect.',
    solution:
      'Bring events, member profiles, a blog, and a gear shop together on Fotralife, with planned itineraries and guides for each outing.',
    technologies: ['Fotralife', 'React', 'CDN'],
    productStory: true
  },
  {
    title: 'Game Of Coders interview assist for a hiring program',
    client: 'Engineering talent accelerator',
    industry: 'SaaS',
    challenge:
      'Candidates struggled with live technical interviews; tools either leaked presence on screen share or failed under latency.',
    solution:
      'Piloted Game Of Coders with dual-audio capture, stealth overlays, and real-time transcription on Mac, Windows, and Linux.',
    technologies: ['Game Of Coders', 'Desktop', 'Cloud AI'],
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
const legacyCaseTitleFormats = [
  (title, monthLabel) => `${title} — Implementation Review (${monthLabel})`,
  (title, monthLabel) => `How We Delivered ${title} in Production (${monthLabel})`,
  (title, monthLabel) => `${title}: Outcomes, Tradeoffs, and Lessons (${monthLabel})`,
  (title, monthLabel) => `${title} Playbook: Architecture to Operations (${monthLabel})`
];

const caseOutcomes = {
  'Zero-Trust Security Transformation': ['Access decisions based on identity and device posture', 'Centralized visibility into identity events', 'Staged migration with a rollback path'],
  'Global Service Resilience Program': ['Regional failover for critical customer flows', 'Progressive delivery gates that limit blast radius', 'Incident response tied to service-level objectives'],
  'Travel Marketplace & Booking Platform': ['One catalog and itinerary flow across partners', 'Supplier integrations that tolerate partner failures', 'Observability for peak-traffic periods'],
  'Finance Ops & Billing Automation': ['Automated invoice lifecycles across entities', 'Rule-based reconciliation', 'Shared dashboards for finance and leadership'],
  'ERP-Style HR & Operations Hub': ['A single layer for HR, finance, and approvals', 'Role-based access across locations', 'Audit-friendly exports'],
  'E-Commerce Catalog & Checkout Modernization': ['A modern catalog and checkout', 'Inventory sync between storefront and admin', 'Hardened payment handling'],
  'EUP Suite for a three-person Indian Pvt Ltd': ['Timesheets that flow into invoices', 'GST invoices with HSN/SAC and tax breakup', 'Leads and hiring tracked in the same workspace'],
  'RecruitAI pipeline for a growing Indian hiring team': ['Resumes parsed automatically on arrival', 'Shortlists ranked against role requirements', 'Coordinated interviews with calendar sync and reminders'],
  'Futuro Expenses adoption for a distributed team': ['Consistent expense capture and categories', 'Budgets tracked alongside spending', 'Excel and PDF exports for accountants'],
  'Serviso invoicing modernization for repair centers': ['Templated invoices and digital receipts', 'Automated payment reminders', 'Reporting across locations'],
  'Undash Studio AI builder rollout for an agency team': ['AI-generated first drafts from a brief', 'Visual polish without spending credits', 'Same-day publishing or code export'],
  'Fotralife events and community for outdoor enthusiasts': ['One place to browse rides and treks', 'Guided events with planned itineraries', 'Member profiles and a gear shop'],
  'Game Of Coders interview assist for a hiring program': ['Dual-audio capture with explicit consent', 'Real-time transcription', 'Predictable behavior under latency'],
  'Aurum Signal multilingual outreach for a D2C brand': ['Brand-constrained message templates', 'Locale-safe fallbacks', 'Per-region campaign kill switches'],
  'YRB Services ops stack for multi-bay repair shops': ['One flow from intake to invoice', 'Parts reservations and service history', 'Receivables aging reports'],
  'Metrics Billing Platform adoption for a SaaS finops team': ['Idempotent usage ingestion', 'Re-runnable invoice jobs', 'A full billing audit trail'],
  'My Macros nutrition tracking pilot for a wellness cohort': ['AI-assisted meal guidance', 'Clear macro dashboards', 'Private sync that works offline']
};

const generateCaseStudies = () => {
  const ordered = [...caseThemes.filter((t) => t.productStory), ...caseThemes.filter((t) => !t.productStory)];
  const industryUsage = {};
  return ordered.map((theme, idx) => {
    const usage = industryUsage[theme.industry] || 0;
    industryUsage[theme.industry] = usage + 1;
    const imagePool = caseImagePools[theme.industry] || caseFallbackImages;
    const publishedDate = toISO(addDays(PRODUCT_CASE_ANCHOR_DATE, -idx * 12));
    const productName = theme.productStory
      ? theme.technologies.find((t) => !['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Mobile', 'CDN'].includes(t))
      : undefined;
    return {
      id: 1001 + idx,
      slug: slugify(theme.title),
      title: theme.title,
      client: theme.client,
      industry: theme.industry,
      image: imagePool[usage % imagePool.length],
      challenge: theme.challenge,
      solution: theme.solution,
      results: caseOutcomes[theme.title],
      technologies: theme.technologies,
      productSlug: productName ? slugify(productName) : undefined,
      productName,
      featured: idx % 4 === 0,
      publishedDate,
      lastUpdated: publishedDate
    };
  }).filter((study) => new Date(study.publishedDate) <= CONTENT_AS_OF);
};

export const caseStudiesData = generateCaseStudies();

/** Former URLs mapped to the case study that replaced them. */
export const legacyCaseStudySlugs = (() => {
  const map = {};
  for (const theme of caseThemes) {
    if (theme.legacyTitle) map[slugify(theme.legacyTitle)] = slugify(theme.title);
  }
  let cursor = new Date(LEGACY_CASE_START_DATE);
  let id = 1;
  while (cursor <= LEGACY_CASE_END_DATE) {
    const theme = caseThemes[(id - 1) % caseThemes.length];
    const formatTitle = legacyCaseTitleFormats[(id - 1) % legacyCaseTitleFormats.length];
    const target = slugify(theme.title);
    const legacySlug = slugify(formatTitle(theme.legacyTitle || theme.title, toISO(cursor).slice(0, 7)));
    map[legacySlug] = target;
    if (theme.legacyTitle) map[legacySlug.replace('eup-suite-20', 'eup-dashboard')] = target;
    map[String(id)] = target;
    cursor = addMonths(cursor, 1);
    id += 1;
  }
  return map;
})();

export const getCaseStudyById = (id) => {
  return caseStudiesData.find(study => study.id === parseInt(id));
};

/** Resolve by numeric id (legacy URLs) or slug. */
export const resolveCaseStudy = (param) => {
  if (param == null || param === '') return undefined;
  const s = String(param);
  if (/^\d+$/.test(s) && !legacyCaseStudySlugs[s]) return caseStudiesData.find((study) => study.id === parseInt(s, 10));
  const slug = legacyCaseStudySlugs[s] || s;
  return caseStudiesData.find((study) => study.slug === slug);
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
