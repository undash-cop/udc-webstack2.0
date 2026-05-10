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
      { name: 'CISA Alert on SolarWinds', url: 'https://www.cisa.gov/news-events/alerts/aa20-352a' },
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
      { name: 'Fastly Status', url: 'https://status.fastly.com/' }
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
      { name: 'CISA Identity Security Guidance', url: 'https://www.cisa.gov/resources-tools/services/identity-and-access-management' }
    ]
  },
  {
    name: 'LastPass Security Incidents (2022)',
    category: 'Data Protection',
    summary: 'LastPass disclosed incidents involving unauthorized access and exposure of encrypted customer vault backups.',
    lessons: ['Enforce hardware-backed secrets for backups', 'Separate customer metadata from vault data', 'Raise KDF and MFA hardening standards'],
    sources: [
      { name: 'LastPass Incident Notices', url: 'https://support.lastpass.com/help/incident-overview' },
      { name: 'CISA Password Security Resources', url: 'https://www.cisa.gov/resources-tools/resources/password-security' }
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
      { name: 'Cloudflare Postmortems', url: 'https://blog.cloudflare.com/tag/postmortem/' },
      { name: 'Cloudflare Status', url: 'https://www.cloudflarestatus.com/' }
    ]
  },
  {
    name: 'CrowdStrike Falcon Update Incident (2024)',
    category: 'Release Engineering',
    summary: 'A faulty endpoint update triggered widespread Windows system crashes across organizations worldwide.',
    lessons: ['Use progressive deployment rings for endpoint updates', 'Add emergency kill-switches for bad releases', 'Coordinate with business continuity teams'],
    sources: [
      { name: 'CrowdStrike Incident Update', url: 'https://www.crowdstrike.com/blog/falcon-content-update-preliminary-post-incident-report/' },
      { name: 'CISA Statement on Global IT Outage', url: 'https://www.cisa.gov/news-events/alerts/2024/07/19/global-it-outage' }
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
  'Healthcare Technology': ['Healthcare', 'Security', 'Business Continuity']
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
    'https://images.unsplash.com/photo-1563770660941-10a63607607d?w=800&h=400&fit=crop&auto=format',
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
  return blogData.filter(post => post.featured);
};

export const getBlogPostsByCategory = (category) => {
  if (category === 'All') return blogData;
  return blogData.filter(post => post.category === category);
};

export const getBlogPostsByTag = (tag) => {
  return blogData.filter(post => post.tags.includes(tag));
};

export const getRelatedPosts = (currentPostId, limit = 3) => {
  const currentPost = getBlogPostById(currentPostId);
  if (!currentPost) return [];
  
  return blogData
    .filter(post => post.id !== currentPostId && post.category === currentPost.category)
    .slice(0, limit);
};
