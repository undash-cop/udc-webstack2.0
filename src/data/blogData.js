import { CONTENT_AS_OF, addDays, toISODate as toISO } from '../utils/contentClock.js';
import { slugify } from '../utils/slug.js';
import { EDITORIAL_AUTHOR } from './editorialAuthor.js';
import { editorialPosts, incidentPosts2026, midYearProductPosts } from './blogEditorial.js';

const LEGACY_BLOG_START_DATE = new Date('2020-07-03');
const BLOG_END_DATE = CONTENT_AS_OF;
/** Last date of the former rotating incident archive; later slots use `editorialPosts`. */
const BLOG_ARCHIVE_END_DATE = new Date('2026-07-24');
const BLOG_INTERVAL_DAYS = 14;

const incidents = [
  {
    name: 'SolarWinds Supply Chain Attack',
    publishedDate: '2020-12-21',
    category: 'Supply Chain Security',
    summary: 'A major software supply-chain compromise discovered in 2020, affecting public and private organizations globally.',
    lessons: ['Harden build pipelines and signing processes', 'Use software bills of materials (SBOM)', 'Segment privileged internal access'],
    sources: [
      { name: 'CISA Alert on SolarWinds', url: 'https://www.cisa.gov/uscert/ncas/alerts/aa20-352a' },
      { name: 'NIST NVD (CVE-2020-10148)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2020-10148' }
    ]
  },
  {
    name: 'Log4Shell (CVE-2021-44228)',
    publishedDate: '2021-12-20',
    category: 'Application Security',
    summary: 'A critical remote code execution vulnerability in Log4j disclosed in 2021 with broad industry impact.',
    lessons: ['Maintain dependency inventory and rapid patch playbooks', 'Deploy WAF and runtime mitigations quickly', 'Improve transitive dependency visibility'],
    sources: [
      { name: 'Apache Log4j Security Page', url: 'https://logging.apache.org/log4j/2.x/security.html' },
      { name: 'NIST NVD (CVE-2021-44228)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2021-44228' }
    ]
  },
  {
    name: 'Fastly Global CDN Outage (2021)',
    publishedDate: '2021-06-15',
    category: 'Infrastructure',
    summary: 'A configuration-triggered outage at Fastly caused widespread web disruptions across major sites.',
    lessons: ['Use staged rollouts for edge configs', 'Improve blast-radius isolation', 'Practice fast rollback procedures'],
    sources: [
      { name: 'Fastly Incident Summary', url: 'https://www.fastly.com/blog/summary-of-june-8-outage' },
      { name: 'Fastly Status', url: 'https://fastly.statuspage.io/' }
    ]
  },
  {
    name: 'Facebook/Meta Service Outage (2021)',
    publishedDate: '2021-10-11',
    category: 'Reliability Engineering',
    summary: 'Routing changes led to a major multi-hour outage impacting Facebook, Instagram, and WhatsApp.',
    lessons: ['Protect critical DNS/BGP workflows', 'Add independent recovery channels', 'Continuously test failover plans'],
    sources: [
      { name: 'Meta Engineering Postmortem', url: 'https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/' },
      { name: 'Cloudflare Analysis', url: 'https://blog.cloudflare.com/october-2021-facebook-outage/' }
    ]
  },
  {
    name: 'Okta Support System Breach (2022)',
    publishedDate: '2022-03-28',
    category: 'Identity & Access',
    summary: 'Okta reported a security incident affecting support systems and some customer data exposure.',
    lessons: ['Isolate support tooling from production identity data', 'Use strict least-privilege support access', 'Improve customer communication SLAs'],
    sources: [
      { name: 'Okta Security Incident Updates', url: 'https://sec.okta.com/' },
      { name: 'CISA Identity Security Guidance', url: 'https://www.cisa.gov/topics/cybersecurity-best-practices' }
    ]
  },
  {
    name: 'LastPass Security Incidents (2022)',
    publishedDate: '2023-01-09',
    category: 'Data Protection',
    summary: 'LastPass disclosed incidents involving unauthorized access and exposure of encrypted customer vault backups.',
    lessons: ['Enforce hardware-backed secrets for backups', 'Separate customer metadata from vault data', 'Raise KDF and MFA hardening standards'],
    sources: [
      { name: 'LastPass Incident Notices', url: 'https://en.wikipedia.org/wiki/LastPass' },
      { name: 'CISA Password Security Resources', url: 'https://www.cisa.gov/MFA' }
    ]
  },
  {
    name: 'MOVEit Transfer Exploitation (2023)',
    publishedDate: '2023-06-19',
    category: 'Vulnerability Management',
    summary: 'A mass exploitation campaign targeted a vulnerability in MOVEit Transfer used by many enterprises.',
    lessons: ['Patch internet-facing transfer tools immediately', 'Segment file transfer workloads', 'Deploy continuous external attack-surface monitoring'],
    sources: [
      { name: 'Progress MOVEit Advisory', url: 'https://www.progress.com/security/moveit-transfer-and-moveit-cloud-vulnerability' },
      { name: 'CISA Alert on MOVEit', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a' }
    ]
  },
  {
    name: 'Cloudflare 2024 Service Incident',
    publishedDate: '2024-07-08',
    category: 'Platform Operations',
    summary: 'Cloudflare documented production incidents highlighting dependency and control-plane resilience considerations.',
    lessons: ['Reduce single points of control-plane failure', 'Use dependency timeouts and circuit breakers', 'Strengthen status communication and client guidance'],
    sources: [
      { name: 'Cloudflare Postmortems', url: 'https://blog.cloudflare.com/tag/post-mortem/' },
      { name: 'Cloudflare Status', url: 'https://www.cloudflarestatus.com/' },
    ]
  },
  {
    name: 'CrowdStrike Falcon Update Incident (2024)',
    publishedDate: '2024-07-26',
    category: 'Release Engineering',
    summary: 'A faulty endpoint update triggered widespread Windows system crashes across organizations worldwide.',
    lessons: ['Use progressive deployment rings for endpoint updates', 'Add emergency kill-switches for bad releases', 'Coordinate with business continuity teams'],
    sources: [
      { name: 'CrowdStrike Incident Update', url: 'https://www.crowdstrike.com/blog/falcon-content-update-preliminary-post-incident-report/' },
      { name: 'CISA News & Alerts', url: 'https://www.cisa.gov/news-events/news' }
    ]
  },
  {
    name: 'Change Healthcare Ransomware Incident (2024)',
    publishedDate: '2024-03-11',
    category: 'Healthcare Technology',
    summary: 'A major healthcare clearinghouse outage significantly affected claims, pharmacies, and provider operations.',
    lessons: ['Isolate critical transaction pathways', 'Maintain offline recovery playbooks', 'Continuously exercise healthcare-sector incident response'],
    sources: [
      { name: 'HHS Statement and Updates', url: 'https://www.hhs.gov/about/news/' },
      { name: 'UnitedHealth Group Updates', url: 'https://www.unitedhealthgroup.com/ns/health-data-breach.html' }
    ]
  }
];

const categoryTags = {
  'Supply Chain Security': ['Security', 'Supply Chain', 'Resilience'],
  'Application Security': ['Security', 'Application Security', 'CVE'],
  Infrastructure: ['Infrastructure', 'Cloud', 'Operations'],
  'Reliability Engineering': ['SRE', 'Reliability', 'Incident Response'],
  'Identity & Access': ['IAM', 'Identity', 'Security'],
  'Data Protection': ['Data Security', 'Encryption', 'Privacy'],
  'Vulnerability Management': ['Vulnerability', 'Patch Management', 'Risk'],
  'Platform Operations': ['Platform', 'Operations', 'Resilience'],
  'Release Engineering': ['Release', 'Change Management', 'Stability'],
  'Healthcare Technology': ['Healthcare', 'Security', 'Business Continuity'],
  'Product & Platform': ['Undash-cop', 'Product engineering', 'Shipping software']
};

const incidentImagePools = {
  'SolarWinds Supply Chain Attack': [
    'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=400&fit=crop&auto=format'
  ],
  'Log4Shell (CVE-2021-44228)': [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop&auto=format'
  ],
  'Fastly Global CDN Outage (2021)': [
    'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop&auto=format'
  ],
  'Facebook/Meta Service Outage (2021)': [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&h=400&fit=crop&auto=format'
  ],
  'Okta Support System Breach (2022)': [
    'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1563986768711-b3bde3dc821e?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop&auto=format'
  ],
  'LastPass Security Incidents (2022)': [
    'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=800&h=400&fit=crop&auto=format'
  ],
  'MOVEit Transfer Exploitation (2023)': [
    'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&h=400&fit=crop&auto=format'
  ],
  'Cloudflare 2024 Service Incident': [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1580894908361-967195033215?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=400&fit=crop&auto=format'
  ],
  'CrowdStrike Falcon Update Incident (2024)': [
    'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?w=800&h=400&fit=crop&auto=format'
  ],
  'Change Healthcare Ransomware Incident (2024)': [
    'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&h=400&fit=crop&auto=format'
  ]
};
const fallbackImages = [
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop&auto=format'
];
const blogHeroPins = {
  'Fastly Global CDN Outage (2021)': 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop&auto=format',
  'CrowdStrike Falcon Update Incident (2024)': 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?w=800&h=400&fit=crop&auto=format',
  'Change Healthcare Ransomware Incident (2024)': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=400&fit=crop&auto=format',
  'Cloudflare 2024 Service Incident': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop&auto=format'
};

const legacyBlogTitleFormats = [
  (incident) => `${incident.name}: What Broke and What Strong Teams Fixed`,
  (incident) => `Inside ${incident.name}: A Practical Reliability Brief`,
  (incident) => `${incident.name} and the New Rules of Production Readiness`,
  (incident) => `Beyond Headlines: Engineering Lessons from ${incident.name}`,
  (incident) => `${incident.name} Revisited: Playbooks for Faster Recovery`,
  (incident) => `From ${incident.name} to Better Systems: A Field Guide`
];

const SITE = 'https://undash-cop.com';

/**
 * Hand-authored posts about our own products, merged into the feed with staggered dates
 * so they interleave with incident-driven articles after the global sort.
 */
function appendProductSpotlightPosts(rows, slugUsed) {
  let nextId = rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;
  const spotlightTemplates = [
    {
      title: 'Why EUP Suite brings work, sales, billing, and hiring into one workspace',
      legacyTitle: 'Why EUP Suite 2.0 pairs HR operations and finance signals in one place',
      publishedDate: '2025-03-22',
      excerpt:
        'How EUP Suite keeps tasks, leads, GST invoices, and hiring together for small Indian Private Limited teams.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop&auto=format',
      featured: true,
      html: `
        <p>Small companies rarely struggle because they lack tools. They struggle because work is split across too many of them. EUP Suite brings tasks, leads, GST invoices, and hiring into one workspace for Indian Private Limited teams.</p>
        <h2>What teams were missing</h2>
        <p>Leads lived in a spreadsheet, hours in a chat thread, and invoices in a separate billing tool. Every handoff meant re-entering the same details.</p>
        <h2>What we optimized for</h2>
        <ul>
          <li>Timesheets and project boards that feed directly into billing</li>
          <li>GST invoices with HSN/SAC codes and a clear tax breakup</li>
          <li>A light CRM and a lean hiring pipeline in the same place</li>
        </ul>
        <h2>How we ship it</h2>
        <p>We prioritize reliable records first: accurate totals, consistent invoice series, and exports an accountant can use. AI assists add a daily brief and help with follow-ups on top of that.</p>
        <p><a href="/products/eup-suite-30">Explore EUP Suite 3.0 on our products page →</a></p>
      `,
      sources: [
        { name: 'EUP Suite 3.0 — Undash-cop', url: `${SITE}/products/eup-suite-30` },
        { name: 'EUP product site', url: 'https://eup.undash-cop.com' }
      ]
    },
    {
      title: 'Futuro Expenses: INR-first personal finance for India',
      legacyTitle: 'Futuro Expenses: INR-first ledger design for India’s compliance reality',
      publishedDate: '2024-05-07',
      excerpt:
        'How we approached expense tracking, budgeting, and tax planning for people managing their money in rupees.',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>Futuro Expenses helps people capture spending, follow budgets and investments, and prepare for tax season from one dashboard.</p>
        <h2>Designed around Indian finances</h2>
        <p>INR-first tracking and Indian tax reports shape how transactions and exports behave, so the numbers match how users actually manage money.</p>
        <h2>What we focused on</h2>
        <ul>
          <li>Quick expense capture on web and mobile</li>
          <li>Bank statement import with AI-assisted categorization</li>
          <li>Excel and PDF exports that are easy to share with an accountant</li>
        </ul>
        <p><a href="/products/futuro-expenses">See Futuro Expenses positioning and features →</a></p>
      `,
      sources: [
        { name: 'Futuro Expenses — Undash-cop', url: `${SITE}/products/futuro-expenses` },
        { name: 'Futuro product site', url: 'https://futuro.undash-cop.com' }
      ]
    },
    {
      title: 'RecruitAI: from resume parsing to interview scheduling with recruiters in charge',
      legacyTitle: 'RecruitAI: automating sourcing to scheduling while keeping recruiter judgment central',
      publishedDate: '2024-10-15',
      excerpt:
        'Where we use ranked matching and workflow automation in production—and where we insist humans stay in the loop for hiring decisions.',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=400&fit=crop&auto=format',
      featured: true,
      html: `
        <p>RecruitAI helps Indian hiring teams handle a steady flow of applications. AI takes care of the repetitive steps, and recruiters and hiring managers make the hiring decisions.</p>
        <h2>What automation actually covers</h2>
        <ul>
          <li>Resume parsing that pulls contact details, skills, and experience from PDF, DOCX, and TXT files</li>
          <li>Candidate ranking against the requirements in your job description</li>
          <li>Interview coordination with calendar sync and reminders</li>
          <li>Analytics and reporting that show how the pipeline is moving</li>
        </ul>
        <h2>Built for hiring in India</h2>
        <p>RecruitAI connects with Indian job boards such as Naukri and Indeed, offers an AI hiring assistant with Hindi support, and bills in INR with GST invoices.</p>
        <h2>Keeping people in charge</h2>
        <p>Rankings give your team a strong starting point. Recruiters review each shortlist, and the final decision stays with them.</p>
        <p><a href="/products/recruitai">Read more about RecruitAI →</a></p>
      `,
      sources: [
        { name: 'RecruitAI — Undash-cop', url: `${SITE}/products/recruitai` },
        { name: 'RecruitAI product site', url: 'https://recruitai.undash-cop.com' }
      ]
    },
    {
      title: 'Game Of Coders: shipping real-time interview assistance with privacy and resilience tradeoffs',
      publishedDate: '2023-09-19',
      excerpt:
        'Why dual audio capture, overlay ergonomics, and defensive failure modes matter when AI sits beside a live technical interview.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>Interview tooling fails loudly: dropped audio, mis-timed hints, or unclear consent copy can derail a candidate’s day. We bias toward predictable behavior over flashy demos.</p>
        <h2>Engineering bets</h2>
        <ul>
          <li>Cross-platform capture paths with explicit user consent surfaces</li>
          <li>Latency budgets that assume mid-tier laptops, not lab hardware</li>
          <li>Clear fallbacks when the connection to cloud AI drops</li>
        </ul>
        <p><a href="/products/game-of-coders">Game Of Coders product overview →</a></p>
      `,
      sources: [
        { name: 'Game Of Coders — Undash-cop', url: `${SITE}/products/game-of-coders` },
        { name: 'Game Of Coders app', url: 'https://gameofcoders.app/' }
      ]
    },
    {
      title: 'Aurum Signal: multilingual outreach with AI content that still feels on-brand',
      publishedDate: '2025-08-30',
      excerpt:
        'Operating customer conversations across 20+ Indian languages means templates, tone control, and safety checks—not just translation toggles.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>Aurum Signal targets teams that need consistent answers on WhatsApp, email, and social without cloning headcount for every channel.</p>
        <h2>What “multilingual” requires in production</h2>
        <p>Locale-specific compliance copy, human-readable fallbacks when models hedge, and kill switches for campaigns that trend wrong in a single region.</p>
        <h2>Workflow shape</h2>
        <ul>
          <li>Template libraries with brand voice constraints</li>
          <li>Analytics that attribute outcomes to message families, not vanity opens</li>
          <li>Integration hooks for CRMs your sales team already tolerates</li>
        </ul>
        <p><a href="/products/aurum-signal">Aurum Signal on our products page →</a></p>
      `,
      sources: [
        { name: 'Aurum Signal — Undash-cop', url: `${SITE}/products/aurum-signal` },
        { name: 'Aurum Signal product site', url: 'https://aurumsignal.undash-cop.com' }
      ]
    },
    {
      title: 'Metrics Billing Platform: why we open-sourced usage-based billing on Workers and Postgres',
      publishedDate: '2026-01-18',
      excerpt:
        'FinOps teams need idempotent ingestion, reconciled invoices, and an audit trail—our template stack marries Cloudflare Workers, D1, and RDS.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>Usage-based billing sounds simple until payment webhooks, partial refunds, and multi-tenant isolation collide. Metrics Billing Platform is the stack we extracted so others can fork instead of rediscovering the sharp edges.</p>
        <h2>Non-negotiables</h2>
        <ul>
          <li>Idempotent event ingestion with explicit replay semantics</li>
          <li>Monthly invoice jobs that can be re-run without double-charging</li>
          <li>Razorpay reconciliation paths tuned for India-first flows</li>
        </ul>
        <p><a href="/products/metrics-billing-platform">Product page and repository links →</a></p>
      `,
      sources: [
        { name: 'Metrics Billing Platform — Undash-cop', url: `${SITE}/products/metrics-billing-platform` },
        { name: 'GitHub repository', url: 'https://github.com/undash-cop/metrics-billable-platform' }
      ]
    },
    {
      title: 'Undash Studio: from prompt to live site for Indian businesses',
      publishedDate: '2023-06-08',
      excerpt:
        'How Undash Studio combines chat-first AI generation, visual editing, and one-click deploy — built for agencies and founders who need premium sites without template-shop compromises.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop&auto=format',
      featured: true,
      html: `
        <p>Undash Studio is India's AI-first website builder: describe what you want in chat, preview in a live sandbox, refine visually without burning credits, then deploy on Undash hosting or export static HTML.</p>
        <h2>The workflow we ship</h2>
        <ul>
          <li><strong>Describe</strong> — tell the AI what you are building: portfolio, SaaS landing page, or storefront</li>
          <li><strong>Preview</strong> — full site in under 60 seconds inside a live sandbox</li>
          <li><strong>Refine</strong> — visual edit mode for copy, colors, and sections (no credits needed)</li>
          <li><strong>Ship</strong> — one-click deploy or export clean files to GitHub</li>
        </ul>
        <p>10 credits on signup, INR pricing, and Razorpay billing — built for Indian agencies who draft with AI, polish in Studio, and ship same-day.</p>
        <p><a href="/products/undash-studio">Undash Studio product overview →</a></p>
      `,
      sources: [
        { name: 'Undash Studio — product page', url: `${SITE}/products/undash-studio` },
        { name: 'Open builder', url: 'https://studio.undash-cop.com' }
      ]
    },
    {
      title: 'Fotralife: building a community around rides, treks, and outdoor events',
      legacyTitle: 'Fotralife: community trust, itineraries, and why travel UGC moderation is product work',
      publishedDate: '2025-09-03',
      excerpt:
        'Why Fotralife puts organized events, safety planning, and member profiles at the center of its adventure community.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>Fotralife brings riders, trekkers, and explorers together for bike rides, treks, and events across India. The product is organized around the moment someone decides to join an outing.</p>
        <h2>What the experience is built around</h2>
        <ul>
          <li>Events that state the route, itinerary, and experience level up front</li>
          <li>Safety planning with experienced guides and proper equipment</li>
          <li>Member profiles that show who has joined past events</li>
        </ul>
        <p>The blog, newsletter, and gear shop support that same journey, from first hearing about an event to showing up prepared.</p>
        <p><a href="/products/fotralife">Explore Fotralife on our products page →</a></p>
      `,
      sources: [
        { name: 'Fotralife — Undash-cop', url: `${SITE}/products/fotralife` },
        { name: 'Fotralife site', url: 'https://fotralife.com' },
      ]
    },
    {
      title: 'YRB Services: work orders, parts rooms, and the billing edge cases hardware shops actually hit',
      publishedDate: '2024-02-11',
      excerpt:
        'Dispatch, warranty paperwork, serialized inventory, and reconciled invoices on one surface—patterns from service centers tired of juggling spreadsheets.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>YRB Services targets brick-and-mortar hardware repair pipelines where technician minutes, parts swaps, and customer expectations collide daily. Lightweight CRMs crumble once warranty clauses and GST line items collide.</p>
        <h2>Where data models matter</h2>
        <ul>
          <li>Immutable service histories customers can cite during disputes months later</li>
          <li>Parts reservations that survive partial cancellations without silent stock drift</li>
          <li>Mobile workflows that tolerate intermittent shop Wi‑Fi—not lab-grade connectivity assumptions</li>
        </ul>
        <p>Reporting stays boring on purpose: receivables aging, SLA breaches, and parts velocity beat vanity dashboards technicians never open mid-repair.</p>
        <p><a href="/products/yrb-services">YRB Services product page →</a></p>
      `,
      sources: [
        { name: 'YRB Services — Undash-cop', url: `${SITE}/products/yrb-services` },
      ]
    },
    {
      title: 'Serviso: turning closed jobs into invoices without the end-of-day scramble',
      publishedDate: '2024-07-21',
      excerpt:
        'How service centers use Serviso for templated invoices, payment reminders, and customer histories that survive multi-bay chaos.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>Serviso exists for shops where a finished repair must become a professional invoice before the next ticket hits the counter. Spreadsheet billing fails the moment technicians rotate bays mid-shift.</p>
        <h2>What we automated first</h2>
        <ul>
          <li>Invoice generation tied to closed work orders—not a separate finance ritual</li>
          <li>Digital receipts and reminders that reduce chase-up calls</li>
          <li>Shared branding and tax lines across multi-location networks</li>
        </ul>
        <p>Reporting stays operational: outstanding balances, acknowledgement rates, and technician throughput beat vanity dashboards nobody opens during peak hours.</p>
        <p><a href="/products/serviso">Serviso product overview →</a></p>
      `,
      sources: [
        { name: 'Serviso — Undash-cop', url: `${SITE}/products/serviso` },
        { name: 'Serviso site', url: 'https://serviso.undash-cop.com' }
      ]
    },
    {
      title: 'My Macros: privacy-first nutrition tracking that coaches can actually recommend',
      publishedDate: '2025-11-12',
      excerpt:
        'Why offline sync, encrypted health data, and AI meal guidance matter when wellness clients abandon half-finished food logs.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=400&fit=crop&auto=format',
      featured: false,
      html: `
        <p>My Macros is nutrition tracking for people who travel, skip Wi‑Fi, and refuse ads against their health history. Coaches need progress views without building a custom app for every cohort.</p>
        <h2>Product bets</h2>
        <ul>
          <li>Macro and micronutrient dashboards that stay readable on busy weeks</li>
          <li>Offline capture with sync when the client reconnects</li>
          <li>Privacy-first storage—no ad networks on health events</li>
        </ul>
        <p>AI suggestions stay advisory: the coach owns the plan; the app removes friction from logging and reviewing.</p>
        <p><a href="/products/my-macros">My Macros on our products page →</a></p>
      `,
      sources: [
        { name: 'My Macros — Undash-cop', url: `${SITE}/products/my-macros` }
      ]
    }
  ];

  const tags = categoryTags['Product & Platform'];

  for (const s of [...spotlightTemplates, ...midYearProductPosts, ...incidentPosts2026]) {
    if (new Date(s.publishedDate) > BLOG_END_DATE) continue;
    const slug = uniqueSlug(s.title, slugUsed, `product-${nextId}`);
    if (s.legacyTitle) legacyBlogSlugs[slugify(s.legacyTitle)] = slug;
    rows.push(buildPost({
      id: nextId,
      slug,
      title: s.title,
      excerpt: s.excerpt,
      content: s.html.trim(),
      publishedDate: s.publishedDate,
      tags: s.category ? categoryTags[s.category] || tags : tags,
      category: s.category || 'Product & Platform',
      featured: s.featured,
      image: s.image,
      sources: s.sources
    }));
    nextId += 1;
  }
}

/** Former URLs mapped to the article that replaced them. */
export const legacyBlogSlugs = {};

function uniqueSlug(title, slugUsed, fallback) {
  const baseSlug = slugify(title) || fallback;
  let slug = baseSlug;
  let slugN = 2;
  while (slugUsed.has(slug)) {
    slug = `${baseSlug}-${slugN}`;
    slugN += 1;
  }
  slugUsed.add(slug);
  return slug;
}

function estimateReadTime(html) {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(2, Math.ceil(words / 200))} min read`;
}

function buildPost(post) {
  return {
    ...post,
    author: EDITORIAL_AUTHOR.name,
    authorRole: EDITORIAL_AUTHOR.role,
    authorImage: EDITORIAL_AUTHOR.image,
    readTime: estimateReadTime(post.content)
  };
}

const generateBlogData = () => {
  const rows = [];
  const slugUsed = new Set();
  // Start above the former archive's numeric IDs so old ID links can be remapped.
  let id = 1001;

  for (const incident of incidents) {
    const title = `${incident.name}: Engineering Lessons`;
    const slug = uniqueSlug(title, slugUsed, `post-${id}`);
    const imagePool = incidentImagePools[incident.name] || fallbackImages;
    rows.push(buildPost({
      id,
      slug,
      title,
      excerpt: incident.summary,
      content: `
        <p>${incident.summary}</p>

        <h2>Why It Matters</h2>
        <p>${incident.name} affected critical business and customer workflows. It shows why dependency awareness, strong release controls, and tested runbooks are essential.</p>

        <h2>Key Lessons</h2>
        <ul>
          ${incident.lessons.map((lesson) => `<li>${lesson}</li>`).join('\n          ')}
        </ul>

        <h2>Implementation Guidance</h2>
        <p>Teams should translate these lessons into engineering standards: staged rollouts, stronger observability, clear ownership, and periodic resilience drills.</p>
      `.trim(),
      publishedDate: incident.publishedDate,
      tags: categoryTags[incident.category] || ['Technology', 'Operations', 'Resilience'],
      category: incident.category,
      featured: false,
      image: blogHeroPins[incident.name] || imagePool[0],
      sources: incident.sources
    }));
    id += 1;
  }

  // Map every URL from the former rotating archive onto the consolidated article.
  const legacyUsed = new Set();
  let date = new Date(LEGACY_BLOG_START_DATE);
  let legacyId = 1;
  while (date <= BLOG_ARCHIVE_END_DATE) {
    const index = (legacyId - 1) % incidents.length;
    const formatTitle = legacyBlogTitleFormats[(legacyId - 1) % legacyBlogTitleFormats.length];
    legacyBlogSlugs[uniqueSlug(formatTitle(incidents[index]), legacyUsed, `post-${legacyId}`)] = rows[index].slug;
    legacyBlogSlugs[String(legacyId)] = rows[index].slug;
    date = addDays(date, BLOG_INTERVAL_DAYS);
    legacyId += 1;
  }

  for (const post of editorialPosts) {
    if (date > BLOG_END_DATE) break;
    const slug = uniqueSlug(post.title, slugUsed, `post-${id}`);
    if (post.legacyTitle) legacyBlogSlugs[slugify(post.legacyTitle)] = slug;
    rows.push(buildPost({
      id,
      slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.html.trim(),
      publishedDate: toISO(date),
      tags: categoryTags[post.category] || ['Technology', 'Operations', 'Resilience'],
      category: post.category,
      featured: post.featured,
      image: post.image,
      sources: post.sources
    }));
    date = addDays(date, BLOG_INTERVAL_DAYS);
    id += 1;
  }

  appendProductSpotlightPosts(rows, slugUsed);

  return rows.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const blogData = generateBlogData();

export const getBlogPostById = (id) => {
  return blogData.find(post => post.id === parseInt(id));
};

/** Resolve by numeric id (legacy URLs) or slug. */
export const resolveBlogPost = (param) => {
  if (param == null || param === '') return undefined;
  const s = String(param);
  if (/^\d+$/.test(s) && !legacyBlogSlugs[s]) return blogData.find((post) => post.id === parseInt(s, 10));
  const slug = legacyBlogSlugs[s] || s;
  return blogData.find((post) => post.slug === slug);
};

export const getFeaturedBlogPosts = () => {
  return blogData
    .filter(post => post.featured)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getBlogPostsByCategory = (category) => {
  if (category === 'All') return blogData;
  return blogData
    .filter(post => post.category === category)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getBlogPostsByTag = (tag) => {
  return blogData
    .filter(post => post.tags.includes(tag))
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getRelatedPosts = (currentPostId, limit = 3) => {
  const currentPost = getBlogPostById(currentPostId);
  if (!currentPost) return [];
  
  const others = blogData.filter(post => post.id !== currentPost.id);
  const sameCategory = others.filter(post => post.category === currentPost.category);
  const sharedTags = others.filter(post => post.category !== currentPost.category && post.tags.some(t => currentPost.tags.includes(t)));
  const rest = others.filter(post => !sameCategory.includes(post) && !sharedTags.includes(post));
  return [...sameCategory, ...sharedTags, ...rest].slice(0, limit);
};
