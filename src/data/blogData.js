const BLOG_START_DATE = new Date('2020-07-03');
const BLOG_END_DATE = new Date();
const BLOG_INTERVAL_DAYS = 14;

const incidents = [
  {
    name: 'SolarWinds Supply Chain Attack',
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
    category: 'Healthcare Technology',
    summary: 'A major healthcare clearinghouse outage significantly affected claims, pharmacies, and provider operations.',
    lessons: ['Isolate critical transaction pathways', 'Maintain offline recovery playbooks', 'Continuously exercise healthcare-sector incident response'],
    sources: [
      { name: 'HHS Statement and Updates', url: 'https://www.hhs.gov/about/news/' },
      { name: 'UnitedHealth Group Updates', url: 'https://www.unitedhealthgroup.com/ns/health-data-breach.html' }
    ]
  }
];

const authors = [
  { name: 'Sarah Johnson', role: 'Senior Developer', image: 'https://i.pravatar.cc/100?img=1' },
  { name: 'Michael Chen', role: 'Lead Architect', image: 'https://i.pravatar.cc/100?img=2' },
  { name: 'Emily Rodriguez', role: 'Engineering Manager', image: 'https://i.pravatar.cc/100?img=3' },
  { name: 'David Kim', role: 'Frontend Engineer', image: 'https://i.pravatar.cc/100?img=4' },
  { name: 'Alex Thompson', role: 'Security Engineer', image: 'https://i.pravatar.cc/100?img=5' }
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

import { slugify } from '../utils/slug.js';

const toISO = (date) => date.toISOString().split('T')[0];
const blogTitleFormats = [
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
      title: 'Why EUP Suite 2.0 pairs HR operations and finance signals in one place',
      publishedDate: '2025-03-22',
      excerpt:
        'Lessons from rolling out our own HR, payroll, and ATS surface for teams that outgrow spreadsheets but still need audit-friendly controls.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop&auto=format',
      featured: true,
      authorIdx: 2,
      html: `
        <p>Early-stage companies rarely fail because they lack tools—they fail because workflows split across too many surfaces. EUP Suite 2.0 exists to keep people, payroll, and basic financial signals aligned without bolting on fragile glue code.</p>
        <h2>What teams were missing</h2>
        <p>Hiring data lived in one ATS export, attendance in another spreadsheet, and payout assumptions in finance’s model. When headcount plans changed weekly, reconciliation became a meeting instead of a query.</p>
        <h2>What we optimized for</h2>
        <ul>
          <li>Single employee record with history that finance and HR both trust</li>
          <li>Recruiting funnel connected to real headcount and onboarding tasks</li>
          <li>Dashboards that executives can read without operational ceremony</li>
        </ul>
        <h2>How we ship it</h2>
        <p>We prioritize boring reliability first—accurate totals, reproducible payroll runs, and clear permission boundaries—before expanding automation. Features earn their way in with rollback stories and observable batch jobs.</p>
        <p><a href="/products/eup-suite-20">Explore EUP Suite 2.0 on our products page →</a></p>
      `,
      sources: [
        { name: 'EUP Suite 2.0 — Undash-cop', url: `${SITE}/products/eup-suite-20` },
        { name: 'EUP product site', url: 'https://eup.undash-cop.com' }
      ]
    },
    {
      title: 'Futuro Expenses: INR-first ledger design for India’s compliance reality',
      publishedDate: '2024-05-07',
      excerpt:
        'How we scoped GST-ready exports, data residency posture, and day-to-day budgeting flows for tens of thousands of active users.',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=400&fit=crop&auto=format',
      featured: false,
      authorIdx: 1,
      html: `
        <p>Futuro Expenses is deliberately narrow: help people capture spend, reconcile categories, and export what accountants need—without pretending to replace your bank.</p>
        <h2>Design constraints that matter here</h2>
        <p>GST wording, INR rounding, UPI quirks, and DPDPA expectations change how CSVs and reports must behave. Export formats are contracts; we treat breaking changes like API migrations.</p>
        <h2>What shipped first</h2>
        <ul>
          <li>Fast capture flows with offline-tolerant syncing</li>
          <li>Category hygiene that survives real-world receipts</li>
          <li>Reports finance teams could drop into audits without rewriting</li>
        </ul>
        <p><a href="/products/futuro-expenses">See Futuro Expenses positioning and features →</a></p>
      `,
      sources: [
        { name: 'Futuro Expenses — Undash-cop', url: `${SITE}/products/futuro-expenses` },
        { name: 'Futuro product site', url: 'https://futuro.undash-cop.com' }
      ]
    },
    {
      title: 'RecruitAI: automating sourcing to scheduling while keeping recruiter judgment central',
      publishedDate: '2024-10-15',
      excerpt:
        'Where we use ranked matching and workflow automation in production—and where we insist humans stay in the loop for hiring decisions.',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=400&fit=crop&auto=format',
      featured: true,
      authorIdx: 4,
      html: `
        <p>RecruitAI targets consultancies drowning in repeatable hiring volume. Automation handles the mechanical steps; recruiters keep ownership of fit calls and escalation paths.</p>
        <h2>What automation actually covers</h2>
        <ul>
          <li>Pooling, deduplication, and lightweight screening rationales candidates can inspect</li>
          <li>Scheduling coordination with calendar-aware fallbacks</li>
          <li>Dashboards hiring managers glance at weekly instead of living inside email</li>
        </ul>
        <h2>Guardrails we refuse to shortcut</h2>
        <p>Explainable ranking outputs, immutable audit snippets for disputed decisions, and feature flags tied to staffing—not marketing launches.</p>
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
      authorIdx: 3,
      html: `
        <p>Interview tooling fails loudly: dropped audio, mis-timed hints, or unclear consent copy can derail a candidate’s day. We bias toward predictable behavior over flashy demos.</p>
        <h2>Engineering bets</h2>
        <ul>
          <li>Cross-platform capture paths with explicit user consent surfaces</li>
          <li>Latency budgets that assume mid-tier laptops, not lab hardware</li>
          <li>Offline-first degradation where cloud assist is unavailable</li>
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
      authorIdx: 0,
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
      authorIdx: 1,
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
      authorIdx: 5,
      html: `
        <p>Undash Studio is India's AI-first website builder: describe what you want in chat, preview in a live sandbox, refine visually without burning credits, then deploy on Undash hosting or export React + Tailwind.</p>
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
      title: 'Fotralife: community trust, itineraries, and why travel UGC moderation is product work',
      publishedDate: '2025-09-03',
      excerpt:
        'Building destination hubs, itineraries, and real-time messaging when photo feeds outpace moderator headcount—and how we prioritize safety tooling alongside growth features.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop&auto=format',
      featured: false,
      authorIdx: 0,
      html: `
        <p>Fotralife stitches photo storytelling, itineraries, forums, and light social tooling for travel enthusiasts who expect Instagram polish with forum depth. Velocity without guardrails destroys communities faster than it grows them.</p>
        <h2>Operational bets</h2>
        <ul>
          <li>Reputation-weighted uploads and repeatable abuse escalation paths—not “report and pray” queues</li>
          <li>Searchable itineraries that degrade gracefully offline for emerging-market connectivity</li>
          <li>Notification budgets so trip hype doesn’t turn into unreadable notification debt</li>
        </ul>
        <p>We refuse to prioritize vanity engagement metrics ahead of moderator tooling; both ship in the same release train when risky surfaces launch.</p>
        <p><a href="/products/fotralife">Explore Fotralife on our products page →</a></p>
      `,
      sources: [
        { name: 'Fotralife — Undash-cop', url: `${SITE}/products/fotralife` },
      ]
    },
    {
      title: 'YRB Services: work orders, parts rooms, and the billing edge cases hardware shops actually hit',
      publishedDate: '2024-02-11',
      excerpt:
        'Dispatch, warranty paperwork, serialized inventory, and reconciled invoices on one surface—patterns from service centers tired of juggling spreadsheets.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop&auto=format',
      featured: false,
      authorIdx: 4,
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
        { name: 'YRB product site', url: 'https://yrb-services.undash-cop.com' }
      ]
    },
    {
      title: 'Serviso: turning closed jobs into invoices without the end-of-day scramble',
      publishedDate: '2024-07-21',
      excerpt:
        'How service centers use Serviso for templated invoices, payment reminders, and customer histories that survive multi-bay chaos.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop&auto=format',
      featured: false,
      authorIdx: 2,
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
      authorIdx: 1,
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

  for (const s of spotlightTemplates) {
    const author = authors[s.authorIdx % authors.length];
    const baseSlug = slugify(s.title) || `product-${nextId}`;
    let slug = baseSlug;
    let slugN = 2;
    while (slugUsed.has(slug)) {
      slug = `${baseSlug}-${slugN}`;
      slugN += 1;
    }
    slugUsed.add(slug);

    rows.push({
      id: nextId,
      slug,
      title: s.title,
      excerpt: s.excerpt,
      content: s.html.trim(),
      author: author.name,
      authorRole: author.role,
      authorImage: author.image,
      publishedDate: s.publishedDate,
      readTime: '9 min read',
      views: 820 + nextId * 11,
      likes: 55 + (nextId % 120),
      comments: 4 + (nextId % 24),
      tags,
      category: 'Product & Platform',
      featured: s.featured,
      image: s.image,
      sources: s.sources
    });
    nextId += 1;
  }
}

const generateBlogData = () => {
  const rows = [];
  let date = new Date(BLOG_START_DATE);
  let id = 1;
  const incidentUsageCount = {};
  const slugUsed = new Set();

  while (date <= BLOG_END_DATE) {
    const incident = incidents[(id - 1) % incidents.length];
    const author = authors[(id - 1) % authors.length];
    const tags = categoryTags[incident.category] || ['Technology', 'Operations', 'Resilience'];
    const readTime = `${8 + ((id - 1) % 6)} min read`;
    const incidentCount = (incidentUsageCount[incident.name] || 0) + 1;
    incidentUsageCount[incident.name] = incidentCount;
    const imagePool = incidentImagePools[incident.name] || fallbackImages;
    const incidentImage = blogHeroPins[incident.name] || imagePool[(incidentCount - 1) % imagePool.length];

    const formatTitle = blogTitleFormats[(id - 1) % blogTitleFormats.length];
    const titleStr = formatTitle(incident);
    const baseSlug = slugify(titleStr) || `post-${id}`;
    let slug = baseSlug;
    let slugN = 2;
    while (slugUsed.has(slug)) {
      slug = `${baseSlug}-${slugN}`;
      slugN += 1;
    }
    slugUsed.add(slug);

    rows.push({
      id,
      slug,
      title: titleStr,
      excerpt: `What teams can learn from ${incident.name} to improve reliability, security posture, and operational readiness.`,
      content: `
        <p>${incident.summary}</p>

        <h2>What Happened</h2>
        <p>${incident.name} became a widely discussed incident because its impact reached critical business and customer workflows across industries.</p>

        <h2>Operational Impact</h2>
        <p>From service disruption to response overhead, this event highlights why dependency awareness, strong release controls, and tested runbooks are essential.</p>

        <h2>Key Lessons</h2>
        <ul>
          <li>${incident.lessons[0]}</li>
          <li>${incident.lessons[1]}</li>
          <li>${incident.lessons[2]}</li>
        </ul>

        <h2>Implementation Guidance</h2>
        <p>Teams should translate these lessons into engineering standards: staged rollouts, stronger observability, clear ownership, and periodic resilience drills.</p>
      `,
      author: author.name,
      authorRole: author.role,
      authorImage: author.image,
      publishedDate: toISO(date),
      readTime,
      views: 900 + id * 13,
      likes: 60 + (id % 140),
      comments: 5 + (id % 28),
      tags,
      category: incident.category,
      // Use a cycle that does not align with incident rotation
      // so featured cards remain visually and topically diverse.
      featured: id % 12 === 0,
      image: incidentImage,
      sources: incident.sources
    });

    date.setDate(date.getDate() + BLOG_INTERVAL_DAYS);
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
  if (/^\d+$/.test(s)) return blogData.find((post) => post.id === parseInt(s, 10));
  return blogData.find((post) => post.slug === s);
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
  
  return blogData
    .filter(post => post.id !== currentPostId && post.category === currentPost.category)
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate))
    .slice(0, limit);
};
