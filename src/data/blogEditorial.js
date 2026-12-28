/**
 * Individually written posts that take over the fortnightly blog schedule after
 * the July 24, 2026 release. Each entry is published once, in order, every 14 days.
 * Append new entries to keep the schedule going.
 */
const SITE = 'https://undash-cop.com';

const img = (id) => `https://images.unsplash.com/${id}?w=800&h=400&fit=crop&auto=format`;

const incident = ({ title, category, excerpt, image, featured = false, intro, happened, lessons, guidance, sources }) => ({
  title,
  category,
  excerpt,
  image: img(image),
  featured,
  html: `
    <p>${intro}</p>
    <h2>What Happened</h2>
    <p>${happened}</p>
    <h2>Key Lessons</h2>
    <ul>${lessons.map((l) => `<li>${l}</li>`).join('')}</ul>
    <h2>Implementation Guidance</h2>
    <p>${guidance}</p>
  `,
  sources,
});

const product = ({ name, slug, title, legacyTitle, excerpt, image, featured = false, intro, sections, link }) => ({
  title,
  legacyTitle,
  category: 'Product & Platform',
  excerpt,
  image: img(image),
  featured,
  html: `
    <p>${intro}</p>
    ${sections
      .map(
        ({ heading, body, items }) => `
    <h2>${heading}</h2>
    ${body ? `<p>${body}</p>` : ''}
    ${items ? `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>` : ''}`,
      )
      .join('')}
    <p><a href="/products/${slug}">Explore ${name} →</a></p>
  `,
  sources: [
    { name: `${name} — Undash-cop`, url: `${SITE}/products/${slug}` },
    ...(link ? [link] : []),
  ],
});

export const editorialPosts = [
  incident({
    title: 'AWS US-EAST-1 in October 2025: when a DNS race condition takes down a region',
    category: 'Infrastructure',
    excerpt: 'A latent race condition in DynamoDB DNS automation cascaded across AWS services. Here is how to plan for regional dependencies you did not know you had.',
    image: 'photo-1451187580459-43490279c0fa',
    featured: true,
    intro: 'On October 19–20, 2025, a disruption in the AWS Northern Virginia region rippled through thousands of applications, including many that never called DynamoDB directly.',
    happened: 'A race condition in the automated DNS management for DynamoDB left its regional endpoint with an empty DNS record. Services that depended on DynamoDB, including EC2 instance launches and load balancer health checks, then struggled to recover even after DNS was restored.',
    lessons: [
      'Map the control-plane services your workloads rely on, including ones hidden behind managed products',
      'Treat automation that rewrites DNS as a high-risk change path with its own safeguards',
      'Expect recovery to be slow and throttle retries so backlogs drain instead of growing',
    ],
    guidance: 'Run a game day where a core regional dependency is unavailable. Confirm which customer journeys keep working, which ones fail closed, and how long your queues take to catch up once the dependency returns.',
    sources: [{ name: 'AWS summary of the DynamoDB service disruption', url: 'https://aws.amazon.com/message/101925/' }],
  }),
  product({
    name: 'EUP Suite 2.0',
    slug: 'eup-suite-20',
    title: 'EUP Suite: designing GST invoices your accountant can use',
    legacyTitle: 'EUP Suite 2.0: designing payroll runs that finance can audit',
    excerpt: 'Why consistent invoice series, clear tax breakdowns, and clean exports matter more to a small startup than another dashboard widget.',
    image: 'photo-1552664730-d307ca884978',
    intro: 'Invoicing is the workflow where a small inconsistency turns into a month-end cleanup. EUP Suite treats every invoice as a record your accountant should be able to follow later.',
    sections: [
      {
        heading: 'Principles behind the billing flow',
        items: [
          'Company identity, including GSTIN and CIN, is stored once in Settings',
          'Invoices carry HSN/SAC codes, a tax breakup, and payment status',
          'Exports are shaped for the accountant who reviews them',
        ],
      },
      {
        heading: 'Connecting work to money',
        body: 'Because timesheets and billing share one workspace, founders can turn logged work into invoices and follow up on unpaid ones without stitching spreadsheets together.',
      },
    ],
    link: { name: 'EUP product site', url: 'https://eup.undash-cop.com' },
  }),
  incident({
    title: 'Cloudflare’s November 2025 outage: configuration files are code too',
    category: 'Platform Operations',
    excerpt: 'An oversized Bot Management feature file propagated globally and broke Cloudflare’s proxy. The lesson is to validate and stage configuration like any release.',
    image: 'photo-1580894908361-967195033215',
    intro: 'On November 18, 2025, Cloudflare’s network failed to deliver core traffic for hours. The trigger was an internal configuration file that grew beyond what the software expected.',
    happened: 'A change to database permissions caused a query to return duplicate rows, doubling the size of a Bot Management feature file. That file was distributed across the network, exceeded a fixed limit in the proxy, and caused requests to fail.',
    lessons: [
      'Validate internally generated configuration with the same suspicion you apply to user input',
      'Roll out global configuration gradually instead of everywhere at once',
      'Fail open or fall back to the last known good file when new configuration is invalid',
    ],
    guidance: 'List every file or flag your services load at runtime. For each one, add schema and size checks, keep a last-known-good copy, and make sure a bad value cannot take down the whole fleet in a single step.',
    sources: [{ name: 'Cloudflare outage on November 18, 2025', url: 'https://blog.cloudflare.com/18-november-2025-outage/' }],
  }),
  product({
    name: 'Metrics Billing Platform',
    slug: 'metrics-billing-platform',
    title: 'Reconciling Razorpay webhooks in Metrics Billing Platform',
    excerpt: 'How an open-source usage billing stack handles duplicate webhooks, refunds, and the gap between event storage and the financial ledger.',
    image: 'photo-1551288049-bebda4e38f71',
    featured: true,
    intro: 'Payment webhooks arrive late, twice, or out of order. Metrics Billing Platform is built on the assumption that reconciliation is a normal part of billing rather than an exception.',
    sections: [
      {
        heading: 'Separating hot events from the ledger',
        body: 'Cloudflare D1 holds high-volume usage events, while Postgres on Amazon RDS remains the financial source of truth. Monthly invoice jobs read from that boundary so usage spikes do not destabilize accounting data.',
      },
      {
        heading: 'What to check before going live',
        items: [
          'Verify webhook signatures and record each event ID before acting on it',
          'Replay a month of events and confirm invoices come out identical',
          'Exercise refunds and usage alerts in a staging tenant',
        ],
      },
    ],
    link: { name: 'GitHub repository', url: 'https://github.com/undash-cop/metrics-billable-platform' },
  }),
  incident({
    title: 'React2Shell (CVE-2025-55182): patching a critical flaw in React Server Components',
    category: 'Application Security',
    excerpt: 'A critical remote code execution flaw in React Server Components showed how quickly framework-level bugs reach production. Here is a response plan.',
    image: 'photo-1516321318423-f06f85e504b3',
    intro: 'In December 2025, the React team disclosed CVE-2025-55182, a critical vulnerability in React Server Components that allowed unauthenticated remote code execution.',
    happened: 'The flaw was in how server-side React packages decoded payloads sent to Server Function endpoints. Frameworks that bundled those packages were affected, and exploitation attempts followed soon after disclosure.',
    lessons: [
      'Know which frameworks and bundled dependencies actually run on your servers',
      'Keep a fast path for emergency dependency upgrades that still runs your tests',
      'Use WAF rules as a temporary shield while the real patch rolls out',
    ],
    guidance: 'Inventory every application that renders React on the server, confirm it is on a patched release, and review logs for unusual requests around the disclosure window. Client-only React apps were not affected, but checking that distinction quickly depends on having an accurate inventory.',
    sources: [
      { name: 'React security advisory', url: 'https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components' },
      { name: 'NIST NVD (CVE-2025-55182)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2025-55182' },
    ],
  }),
  product({
    name: 'Aurum Signal',
    slug: 'aurum-signal',
    title: 'Aurum Signal: reviewing AI-written campaigns before they reach customers',
    excerpt: 'A practical review loop for multilingual WhatsApp, email, and social campaigns generated with AI.',
    image: 'photo-1460925895917-afdab827c52f',
    intro: 'Generating campaign copy in more than 20 Indian languages is fast. Making sure each version says what the brand intended is the harder part, and it is where Aurum Signal puts its controls.',
    sections: [
      {
        heading: 'A review loop that scales',
        items: [
          'Start from approved templates so tone and required disclosures carry across languages',
          'Spot-check each locale with a fluent reviewer before a large send',
          'Compare engagement by language and channel to catch weak adaptations early',
        ],
      },
      {
        heading: 'Keeping automation accountable',
        body: 'Automated workflows save time only when someone owns the outcome. Analytics and API integrations let teams tie each campaign back to the customers and results it produced.',
      },
    ],
    link: { name: 'Aurum Signal product site', url: 'https://aurumsignal.undash-cop.com' },
  }),
  incident({
    title: 'The 2025 npm supply chain compromises: protecting your JavaScript dependencies',
    category: 'Supply Chain Security',
    excerpt: 'Phished maintainer accounts and the self-spreading Shai-Hulud malware hit the npm ecosystem in 2025. These are the defenses that help.',
    image: 'photo-1550751827-4bd374c3f58b',
    featured: true,
    intro: 'In September 2025, attackers compromised widely used npm packages and later spread a worm known as Shai-Hulud that stole developer credentials and republished infected packages.',
    happened: 'Malicious package versions ran scripts during installation, searched developer machines and CI environments for tokens, and used those tokens to publish more compromised packages.',
    lessons: [
      'Pin dependencies with a lockfile and review updates before merging them',
      'Use short-lived, narrowly scoped tokens for publishing and CI',
      'Require phishing-resistant multi-factor authentication on package registry accounts',
    ],
    guidance: 'Audit which secrets are visible during dependency installation. If a compromised package was installed, rotate every credential that environment could reach and rebuild from a known clean state.',
    sources: [
      { name: 'CISA alert on the npm supply chain compromise', url: 'https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem' },
      { name: 'GitHub plan for a more secure npm supply chain', url: 'https://github.blog/security/supply-chain-security/our-plan-for-a-more-secure-npm-supply-chain/' },
    ],
  }),
  product({
    name: 'Undash Studio',
    slug: 'undash-studio',
    title: 'Undash Studio for agencies: a same-day workflow from brief to launch',
    excerpt: 'How agencies can split work between AI generation and free visual editing to deliver client sites faster.',
    image: 'photo-1498050108023-c5249f4df085',
    intro: 'Agencies rarely need a single perfect generation. They need a strong first draft and a cheap way to iterate with the client. Undash Studio separates those two phases.',
    sections: [
      {
        heading: 'Where to spend credits',
        items: [
          'Use chat generation for the initial structure and any major redesign',
          'Handle copy tweaks, colors, and section edits in the visual editor at no credit cost',
          'Save specs so a client’s approved direction can be reused',
        ],
      },
      {
        heading: 'Handing the site over',
        body: 'Teams can publish on Undash hosting in one click or export React and Tailwind to GitHub. That choice keeps the client in control of where the site lives after launch.',
      },
    ],
    link: { name: 'Open builder', url: 'https://studio.undash-cop.com' },
  }),
  incident({
    title: 'Google Cloud’s June 2025 outage: feature flags and global replication',
    category: 'Reliability Engineering',
    excerpt: 'A null pointer in Google Cloud’s Service Control spread worldwide through a policy update. What smaller teams can take from it.',
    image: 'photo-1527443224154-c4a3942d3acf',
    intro: 'On June 12, 2025, many Google Cloud products returned errors for hours after a failure in the service that checks API quotas and policies.',
    happened: 'New quota-check code in Service Control was not protected by a feature flag. A policy change containing blank fields triggered a crash, and because that policy data replicated globally within seconds, the failure reached every region almost at once.',
    lessons: [
      'Ship new code paths behind feature flags that start disabled',
      'Propagate global policy and metadata changes incrementally',
      'Add jitter and backoff so recovering services are not overwhelmed',
    ],
    guidance: 'Review your own configuration store. If one bad record can reach every instance immediately, add staged propagation and make consumers reject invalid records instead of crashing.',
    sources: [{ name: 'Google Cloud incident report', url: 'https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW' }],
  }),
  product({
    name: 'Futuro Expenses',
    slug: 'futuro-expenses',
    title: 'Futuro Expenses: getting your records ready before tax season',
    excerpt: 'A year-end routine for budgets, categories, and GST-ready exports in Futuro Expenses.',
    image: 'photo-1554224155-8d04cb21cd6c',
    intro: 'Tax season is easier when the cleanup happens a little at a time. December is a good moment to tidy a year of spending before filing deadlines arrive.',
    sections: [
      {
        heading: 'A year-end checklist',
        items: [
          'Review AI-suggested categories and correct any that drifted',
          'Check that UPI and other local payments are all captured',
          'Generate a trial GST-ready export and share it with your accountant early',
        ],
      },
      {
        heading: 'Privacy stays in place',
        body: 'Futuro Expenses stores data in India with encryption and does not share it with third parties, so organizing your finances does not mean giving them away.',
      },
    ],
    link: { name: 'Futuro product site', url: 'https://futuro.undash-cop.com' },
  }),
  incident({
    title: 'Cloudflare’s December 2025 outage: the risk inside emergency mitigations',
    category: 'Release Engineering',
    excerpt: 'A configuration change meant to mitigate the React Server Components vulnerability caused a 25-minute Cloudflare outage. Emergency changes need guardrails too.',
    image: 'photo-1516321497487-e288fb19713f',
    featured: true,
    intro: 'On December 5, 2025, Cloudflare had a second outage in less than three weeks. This one came from changes made while protecting customers from the React Server Components vulnerability.',
    happened: 'While increasing the request body size inspected by its WAF, Cloudflare disabled an internal testing tool through its global configuration system. That change exposed a long-standing bug in an older proxy version and caused a share of requests to fail.',
    lessons: [
      'Apply the same staged rollout to emergency mitigations as to planned releases',
      'Test kill switches against every version of the software still in production',
      'Retire legacy code paths that no longer get the same test coverage',
    ],
    guidance: 'Write an emergency-change checklist that fits on one screen: who approves, how to roll back, and which metrics to watch in the first minutes. Speed matters during an incident, but an untested fix can create a second one.',
    sources: [{ name: 'Cloudflare outage on December 5, 2025', url: 'https://blog.cloudflare.com/5-december-2025-outage/' }],
  }),

  // Scheduled for release after December 2026.
  product({
    name: 'RecruitAI',
    slug: 'recruitai',
    title: 'RecruitAI: measuring whether automated screening is actually fair',
    excerpt: 'The signals recruitment consultancies should track when AI helps source, screen, and rank candidates.',
    image: 'photo-1521737711867-e3b97375f902',
    intro: 'Automating most of a recruitment pipeline raises the stakes on measurement. RecruitAI gives consultancies the reporting to see how candidates move through each stage.',
    sections: [
      {
        heading: 'Signals worth reviewing every month',
        items: [
          'Pass-through rates at each stage, broken down by source and role',
          'How often recruiters override a ranking and why',
          'Time from application to first interview',
        ],
      },
      {
        heading: 'Keeping recruiters in charge',
        body: 'Scores are a starting point for a conversation. The final decision stays with the recruiter, and overrides become feedback for improving the matching criteria.',
      },
    ],
    link: { name: 'RecruitAI product site', url: 'https://recruitai.undash-cop.com' },
  }),
  incident({
    title: 'tj-actions/changed-files (CVE-2025-30066): why CI actions need pinning',
    category: 'Supply Chain Security',
    excerpt: 'A compromised GitHub Action leaked CI secrets into workflow logs. Pinning to commit SHAs and limiting token scope reduce the blast radius.',
    image: 'photo-1563986768609-322da13575f3',
    intro: 'In March 2025, attackers modified the popular tj-actions/changed-files GitHub Action so that it exposed secrets from the workflows that used it.',
    happened: 'Existing version tags were rewritten to point at malicious code, which dumped CI runner secrets into workflow logs. Repositories that referenced the action by tag picked up the change automatically.',
    lessons: [
      'Pin third-party actions to a full commit SHA',
      'Grant each workflow only the permissions and secrets it needs',
      'Rotate secrets promptly if a compromised action ran in your pipeline',
    ],
    guidance: 'Audit your workflows for third-party actions, pin them, and let a dependency bot propose reviewed updates. Keep workflow logs for private projects private.',
    sources: [
      { name: 'GitHub Advisory Database', url: 'https://github.com/advisories/GHSA-mrrh-fwg8-r2c3' },
      { name: 'NIST NVD (CVE-2025-30066)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2025-30066' },
    ],
  }),
  product({
    name: 'YRB Services',
    slug: 'yrb-services',
    title: 'YRB Services: using service history to settle warranty questions',
    excerpt: 'How a shared record of work orders, parts, and technician notes helps repair shops answer warranty claims with confidence.',
    image: 'photo-1576091160399-112ba8d25d1d',
    intro: 'Warranty disputes usually come down to what was done, when, and with which part. YRB Services keeps that history attached to the device and the customer.',
    sections: [
      {
        heading: 'What a useful service record contains',
        items: [
          'The original work order and the diagnosis',
          'Parts used, drawn from tracked inventory',
          'Technician notes captured from the mobile app on site',
        ],
      },
      {
        heading: 'Sharing the record with customers',
        body: 'The customer communication portal gives clients visibility into progress and past repairs, which cuts down on follow-up calls and disagreements.',
      },
    ],
  }),
  incident({
    title: 'SharePoint ToolShell (CVE-2025-53770): patching is only the first step',
    category: 'Vulnerability Management',
    excerpt: 'Attackers exploited on-premises SharePoint servers in July 2025 and stole machine keys. Recovery required more than installing the update.',
    image: 'photo-1573164713988-8665fc963095',
    intro: 'In July 2025, attackers actively exploited vulnerabilities in on-premises Microsoft SharePoint servers, a campaign widely referred to as ToolShell.',
    happened: 'The flaws allowed remote code execution on vulnerable servers. Attackers stole cryptographic machine keys, which could let them keep access even after the servers were patched.',
    lessons: [
      'Rotate secrets and keys after a suspected compromise, not only after patching',
      'Limit internet exposure of collaboration servers wherever possible',
      'Hunt for persistence before declaring an incident closed',
    ],
    guidance: 'For any internet-facing server that was vulnerable during active exploitation, assume it may have been touched. Follow the vendor’s full remediation guidance and review authentication logs.',
    sources: [
      { name: 'CISA guidance on SharePoint exploitation', url: 'https://www.cisa.gov/news-events/alerts/2025/07/20/update-microsoft-releases-guidance-exploitation-sharepoint-vulnerabilities' },
      { name: 'NIST NVD (CVE-2025-53770)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2025-53770' },
    ],
  }),
  product({
    name: 'Serviso',
    slug: 'serviso',
    title: 'Serviso: shortening the time between invoice and payment',
    excerpt: 'Using payment tracking, reminders, and outstanding-balance reports to improve cash flow at a service center.',
    image: 'photo-1556742049-0cfed4f6a45d',
    intro: 'Sending an invoice is only half of billing. Serviso follows each one through to payment so small service businesses know exactly what is still owed.',
    sections: [
      {
        heading: 'A simple collections routine',
        items: [
          'Send the invoice and digital receipt as soon as work is complete',
          'Let automatic reminders handle the first follow-ups',
          'Review the outstanding-balance report once a week',
        ],
      },
      {
        heading: 'Consistent documents',
        body: 'Branded templates with built-in tax and multi-currency support keep every invoice professional and reduce the manual errors that delay payment.',
      },
    ],
    link: { name: 'Serviso site', url: 'https://serviso.undash-cop.com' },
  }),
  incident({
    title: 'Oracle E-Business Suite (CVE-2025-61882): protecting internet-facing ERP systems',
    category: 'Vulnerability Management',
    excerpt: 'An unauthenticated remote code execution flaw in Oracle E-Business Suite put ERP data at risk. Exposure and monitoring are the key controls.',
    image: 'photo-1563013544-824ae1b704d3',
    intro: 'In October 2025, Oracle issued an emergency security alert for CVE-2025-61882, a flaw in Oracle E-Business Suite that could be exploited remotely without credentials.',
    happened: 'Successful exploitation could lead to remote code execution. Because ERP systems hold financial and operational records, attackers targeted them to steal sensitive business data.',
    lessons: [
      'Keep ERP and back-office systems off the public internet unless there is a clear need',
      'Stay on supported versions so emergency patches are available',
      'Monitor for unusual outbound data transfers from business-critical systems',
    ],
    guidance: 'Inventory every externally reachable business application, apply vendor alerts promptly, and check for indicators of compromise on systems that were exposed before patching.',
    sources: [
      { name: 'Oracle Security Alert CVE-2025-61882', url: 'https://www.oracle.com/security-alerts/alert-cve-2025-61882.html' },
      { name: 'NIST NVD (CVE-2025-61882)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2025-61882' },
    ],
  }),
  product({
    name: 'My Macros',
    slug: 'my-macros',
    title: 'My Macros beta: making food logging quick enough to stick',
    excerpt: 'How AI food recognition, offline support, and clear goals aim to reduce the friction of daily nutrition tracking.',
    image: 'photo-1576091160550-2173dba999ef',
    intro: 'Most people abandon nutrition tracking because logging every meal takes too long. The My Macros beta focuses on making that step faster.',
    sections: [
      {
        heading: 'Reducing the effort of logging',
        items: [
          'AI food recognition to speed up entry',
          'Offline logging that syncs when a connection returns',
          'Progress views tied to personalized goals',
        ],
      },
      {
        heading: 'Guidance with limits',
        body: 'Suggestions are meant to support everyday habits. They are not a substitute for advice from a doctor or dietitian.',
      },
    ],
  }),
  incident({
    title: 'The XZ Utils backdoor (CVE-2024-3094): lessons on open source trust',
    category: 'Supply Chain Security',
    excerpt: 'A patient attacker spent years gaining maintainer trust before planting a backdoor in XZ Utils. What that means for teams that depend on open source.',
    image: 'photo-1510511459019-5dda7724fd87',
    intro: 'In March 2024, a backdoor was discovered in XZ Utils, a compression library shipped with many Linux distributions. It was caught before reaching most stable releases.',
    happened: 'An attacker spent years contributing to the project and gaining maintainer access, then hid malicious code in release tarballs that targeted SSH authentication on affected systems.',
    lessons: [
      'Support the maintainers of critical dependencies instead of relying on a single volunteer',
      'Prefer reproducible builds and verify that releases match their source',
      'Investigate small, unexplained performance changes in core systems',
    ],
    guidance: 'Identify the handful of open source projects your stack cannot live without. Track their health, stage upgrades through a test environment, and keep a way to roll back quickly.',
    sources: [
      { name: 'CISA alert on XZ Utils', url: 'https://www.cisa.gov/news-events/alerts/2024/03/29/reported-supply-chain-compromise-affecting-xz-utils-data-compression-library-cve-2024-3094' },
      { name: 'NIST NVD (CVE-2024-3094)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2024-3094' },
    ],
  }),
  product({
    name: 'Fotralife',
    slug: 'fotralife',
    title: 'Fotralife: planning outdoor events that work for every experience level',
    excerpt: 'How clear event details, experienced guides, and planned itineraries help newcomers and seasoned adventurers share the same outing.',
    image: 'photo-1488646953014-85cb44e25828',
    intro: 'A group ride or trek brings together people with very different levels of experience. Fotralife plans each event so everyone knows what to expect before they sign up.',
    sections: [
      {
        heading: 'Before an event opens',
        items: [
          'Describe the route, duration, and difficulty in plain terms',
          'Confirm experienced guides and the safety equipment needed',
          'Share a planned itinerary and a list of gear to bring',
        ],
      },
      {
        heading: 'Keeping the community connected',
        body: 'Member profiles, the newsletter, and WhatsApp chat help participants meet each other and stay informed between events.',
      },
    ],
    link: { name: 'Fotralife site', url: 'https://fotralife.com' },
  }),
  product({
    name: 'Game Of Coders',
    slug: 'game-of-coders',
    title: 'Game Of Coders: keeping real-time transcription responsive on desktop',
    excerpt: 'The engineering choices behind low-latency audio capture and transcription across Mac, Windows, and Linux.',
    image: 'photo-1504639725590-34d0984388bd',
    intro: 'Real-time assistance only helps if it arrives while the conversation is still happening. Game Of Coders is designed around tight latency budgets on everyday laptops.',
    sections: [
      {
        heading: 'Where latency is won',
        items: [
          'Capture audio in small chunks and stream it rather than waiting for full recordings',
          'Detect questions early so analysis starts before the speaker finishes',
          'Keep the interface responsive while transcription runs in the background',
        ],
      },
      {
        heading: 'Cross-platform consistency',
        body: 'Audio and screen capture behave differently on each operating system, so each platform path is tested separately against the same latency and reliability targets.',
      },
    ],
    link: { name: 'Game Of Coders app', url: 'https://gameofcoders.app/' },
  }),
];

/** Product posts that fill the first half of 2026 alongside the existing archive. */
export const midYearProductPosts = [
  {
    ...product({
      name: 'EUP Suite 2.0',
      slug: 'eup-suite-20',
      title: 'EUP Suite: a lean hiring pipeline for a two or three person team',
      legacyTitle: 'EUP Suite 2.0: from job opening to first day without re-entering data',
      excerpt: 'How EUP Suite’s built-in applicant tracking keeps hiring organized without enterprise overhead.',
      image: 'photo-1522071820081-009f0129c71c',
      intro: 'Small teams still hire, but most recruiting tools are built for dedicated HR departments. EUP Suite includes a lean applicant tracking system alongside the rest of the company’s work.',
      sections: [
        {
          heading: 'From applied to hired',
          items: [
            'Track each applicant through the hiring stages',
            'Keep an activity history on stage changes',
            'Send WhatsApp-friendly interview reminders',
          ],
        },
      ],
      link: { name: 'EUP product site', url: 'https://eup.undash-cop.com' },
    }),
    publishedDate: '2026-03-12',
  },
  {
    ...product({
      name: 'RecruitAI',
      slug: 'recruitai',
      title: 'RecruitAI: cutting the back-and-forth out of interview scheduling',
      excerpt: 'Why scheduling automation is one of the quickest ways to shorten time-to-hire for busy consultancies.',
      image: 'photo-1517048676732-d65bc937f952',
      intro: 'Once a candidate is shortlisted, days can disappear into emails about availability. RecruitAI automates interview scheduling and coordination so momentum is not lost.',
      sections: [
        {
          heading: 'What automation handles',
          items: [
            'Matching candidate and interviewer availability',
            'Coordinating confirmations and changes',
            'Reporting where scheduling delays build up',
          ],
        },
      ],
      link: { name: 'RecruitAI product site', url: 'https://recruitai.undash-cop.com' },
    }),
    publishedDate: '2026-05-14',
  },
  {
    ...product({
      name: 'Undash Studio',
      slug: 'undash-studio',
      title: 'Why Undash Studio lets you export your React and Tailwind code',
      excerpt: 'Owning the generated code means a site built with AI can keep growing after it leaves the builder.',
      image: 'photo-1461749280684-dccba630e2f6',
      intro: 'Website builders often make it hard to leave. Undash Studio is built so the site you create can be exported as React and Tailwind and pushed to GitHub at any time.',
      sections: [
        {
          heading: 'What ownership gives you',
          items: [
            'Developers can extend the site in a familiar stack',
            'Clients keep their work if they change hosts',
            'Every generation is responsive by default',
          ],
        },
      ],
      link: { name: 'Open builder', url: 'https://studio.undash-cop.com' },
    }),
    publishedDate: '2026-07-02',
  },
];

/** Coverage of 2026 incidents, each dated after the incident and its source were published. */
export const incidentPosts2026 = [
  {
    ...incident({
      title: 'Cloudflare’s February 2026 BYOIP outage: when a cleanup job deletes too much',
      category: 'Platform Operations',
      excerpt: 'A missing query parameter made a cleanup task withdraw about 1,100 customer IP prefixes. Destructive automation needs hard limits.',
      image: 'photo-1580894908361-967195033215',
      intro: 'On February 20, 2026, some Cloudflare customers using Bring Your Own IP lost connectivity when their routes to the internet were withdrawn. The incident lasted about six hours.',
      happened: 'A new cleanup task queried an internal API with a filter flag that had no value. The API treated the empty flag as absent and returned every prefix, so the task began withdrawing active customer routes. Because the change rolled out gradually, engineers stopped it before all customers were affected.',
      lessons: [
        'Make destructive jobs fail closed when a filter is missing or ambiguous',
        'Cap how many records any single cleanup run can remove',
        'Keep rollout gradual so a bad change can be stopped partway',
      ],
      guidance: 'Review every scheduled job that deletes or disables resources. Add a dry-run mode, a maximum batch size, and an alert when the number of affected records jumps above normal.',
      sources: [{ name: 'Cloudflare outage on February 20, 2026', url: 'https://blog.cloudflare.com/cloudflare-outage-february-20-2026/' }],
    }),
    publishedDate: '2026-02-27',
  },
  {
    ...incident({
      title: 'The March 2026 Trivy compromise: when your security scanner steals secrets',
      category: 'Supply Chain Security',
      excerpt: 'Attackers used stolen credentials to publish a malicious Trivy release and rewrite its GitHub Action tags. Security tools in CI need the same scrutiny as any dependency.',
      image: 'photo-1563986768609-322da13575f3',
      intro: 'On March 19, 2026, attackers compromised Trivy, a widely used open source vulnerability scanner, and turned it into a tool for stealing CI/CD credentials.',
      happened: 'Using compromised credentials, the attackers published a malicious Trivy v0.69.4 release and force-pushed 76 of 77 version tags in trivy-action to credential-stealing code. Malicious container images followed a few days later.',
      lessons: [
        'Pin CI actions to commit SHAs and container images to digests',
        'Give scanners and other build tools only the secrets they need',
        'After a breach, rotate every credential at once so attackers cannot keep a foothold',
      ],
      guidance: 'Check your pipelines for tools pulled by a floating tag or the latest label. If an affected Trivy version ran in your environment, rotate all secrets that job could access and inspect caches for leftover copies.',
      sources: [
        { name: 'Trivy security advisory', url: 'https://github.com/advisories/GHSA-69fq-xp46-6x23' },
        { name: 'NIST NVD (CVE-2026-33634)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-33634' },
      ],
    }),
    publishedDate: '2026-03-27',
  },
  {
    ...incident({
      title: 'The Axios npm compromise of March 2026: one hidden dependency was enough',
      category: 'Supply Chain Security',
      excerpt: 'Two malicious Axios releases pulled in a remote access trojan through an added dependency. Lockfiles and install monitoring limit the damage.',
      image: 'photo-1550751827-4bd374c3f58b',
      intro: 'On March 31, 2026, two versions of Axios, one of the most widely used JavaScript HTTP clients, were published to npm with malicious code.',
      happened: 'Axios 1.14.1 and 0.30.4 added a malicious dependency, plain-crypto-js, that downloaded further payloads including a remote access trojan. CISA later issued guidance for finding and cleaning up affected environments.',
      lessons: [
        'Treat a new, unexpected dependency in a routine update as a warning sign',
        'Watch for unusual child processes and outbound connections during package installs',
        'Search artifact caches as well as source repositories for compromised versions',
      ],
      guidance: 'If an affected version was installed, return to a known safe release and rotate every credential that was reachable from that machine or pipeline, including tokens injected into short-lived CI jobs.',
      sources: [{ name: 'CISA alert on the Axios compromise', url: 'https://www.cisa.gov/news-events/alerts/2026/04/20/supply-chain-compromise-impacts-axios-node-package-manager' }],
    }),
    publishedDate: '2026-04-24',
  },
  {
    ...incident({
      title: 'TanStack’s May 2026 npm compromise: trusted publishing still needs a hardened pipeline',
      category: 'Release Engineering',
      excerpt: '84 malicious TanStack package versions were published through the project’s legitimate release pipeline. Trusted publishing moves the risk into CI.',
      image: 'photo-1516321497487-e288fb19713f',
      intro: 'On May 11, 2026, attackers published 84 malicious versions across 42 TanStack packages on npm in about six minutes.',
      happened: 'The releases went out through TanStack’s own trusted publishing setup. The attackers chained a misconfigured pull request workflow, cache poisoning, and theft of a short-lived token from the CI runner to publish credential-stealing malware under a trusted name.',
      lessons: [
        'Never run untrusted pull request code in a privileged workflow',
        'Keep release jobs from restoring caches that less-trusted workflows can write',
        'Require a protected environment or approval before a workflow can publish',
      ],
      guidance: 'Audit your release workflows for pull_request_target triggers and shared caches. Separate the job that builds code from the job that holds publishing rights.',
      sources: [
        { name: 'TanStack postmortem', url: 'https://tanstack.com/blog/npm-supply-chain-compromise-postmortem' },
        { name: 'GitHub Advisory Database', url: 'https://github.com/advisories/GHSA-g7cv-rxg3-hmpx' },
      ],
    }),
    publishedDate: '2026-05-22',
  },
  {
    ...incident({
      title: 'Nx Console in May 2026: editor extensions are part of your supply chain',
      category: 'Identity & Access',
      excerpt: 'A poisoned VS Code extension update compromised a GitHub employee’s device and exposed internal repositories. Developer workstations deserve tighter controls.',
      image: 'photo-1556155092-490a1ba16284',
      intro: 'In May 2026, a malicious version of the Nx Console extension for VS Code was used to compromise a GitHub employee’s device, leading to the theft of internal GitHub repositories.',
      happened: 'Attackers who had already compromised Nx developer systems published version 18.95.0 of the extension. VS Code’s automatic updates delivered it to developers, and the extension harvested credentials from disk and memory.',
      lessons: [
        'Maintain an allowlist of approved editor extensions',
        'Delay automatic updates for extensions that run with access to your code and credentials',
        'Keep long-lived tokens off developer laptops wherever possible',
      ],
      guidance: 'Inventory the extensions installed across your engineering team and remove any that are unused. Review workflow files for unexpected changes, especially commits from automated accounts.',
      sources: [
        { name: 'CISA alert on Nx Console and GitHub repositories', url: 'https://www.cisa.gov/news-events/alerts/2026/05/28/supply-chain-compromises-impact-nx-console-and-github-repositories' },
        { name: 'NIST NVD (CVE-2026-48027)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-48027' },
      ],
    }),
    publishedDate: '2026-06-05',
  },
  {
    ...incident({
      title: 'ChainDrop in August 2026: the keyv compromise that spread through npm',
      category: 'Supply Chain Security',
      excerpt: 'Malicious releases of keyv and related caching libraries carried a self-spreading credential stealer. Transitive dependencies can reach almost every JavaScript project.',
      image: 'photo-1510511459019-5dda7724fd87',
      featured: true,
      intro: 'On August 4, 2026, malicious versions of keyv and related npm caching libraries were published. The malware, known as ChainDrop, spread to more than a thousand package versions.',
      happened: 'The compromised releases ran a credential stealer during installation and used what they stole to publish more infected packages. Many teams were exposed indirectly, because these libraries sit deep inside common development tools.',
      lessons: [
        'Scan lockfiles for transitive dependencies, not only the packages you import directly',
        'Add a short waiting period before adopting brand-new package versions',
        'Rebuild affected machines and rotate credentials from a clean system',
      ],
      guidance: 'Search your repositories and CI caches for the affected versions. Where your package manager supports it, disable install scripts by default and allow them only for packages that need them.',
      sources: [
        { name: 'Cyber Security Agency of Singapore advisory', url: 'https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-009/' },
        { name: 'GitHub Advisory Database', url: 'https://github.com/advisories/GHSA-3p9h-f68w-m6fx' },
      ],
    }),
    publishedDate: '2026-08-14',
  },
  {
    ...incident({
      title: 'Google Cloud’s September 2026 Iowa outage: redundancy fails when maintenance skips steps',
      category: 'Reliability Engineering',
      excerpt: 'A router upgrade disconnected every redundant fiber path in a data center within 13 minutes. Procedures need enforced checkpoints.',
      image: 'photo-1527443224154-c4a3942d3acf',
      intro: 'On September 1, 2026, customers in Google Cloud’s us-central1 region lost network access to some virtual machines for about four hours.',
      happened: 'A scheduled router upgrade was meant to proceed one router at a time. A procedural error handed the technician the full list of work at once, and all fiber paths were unplugged within 13 minutes, isolating compute capacity in the zone.',
      lessons: [
        'Enforce one-at-a-time maintenance in tooling instead of relying on written steps',
        'Verify health between each step before the next one can start',
        'Spread critical workloads across zones so one zone’s failure is survivable',
      ],
      guidance: 'Look for maintenance tasks in your own systems where a single batch could touch every replica. Add a gate that blocks the next step until the previous one is confirmed healthy.',
      sources: [{ name: 'Google Cloud incident report', url: 'https://status.cloud.google.com/incidents/J5ia5t9p3g9Q5Wi7r8Ev' }],
    }),
    publishedDate: '2026-09-25',
  },
  {
    ...incident({
      title: 'Google Cloud London in October 2026: a failover that trusted the wrong signal',
      category: 'Infrastructure',
      excerpt: 'Backup generators never started because their controller read voltage from a disconnected feed. The same mistake shows up in software failover.',
      image: 'photo-1451187580459-43490279c0fa',
      featured: true,
      intro: 'On October 20, 2026, a power failure in one London zone of Google Cloud disrupted services for about six hours.',
      happened: 'The facility was running on a single utility feed during repairs. When that feed failed, a misconfigured controller still sensed voltage on the disconnected feed and did not start the generators. Workloads failing over to other zones then caused errors across the wider region.',
      lessons: [
        'Base failover decisions on signals that reflect the real state of the system',
        'Test failover while the system is in a degraded or maintenance state',
        'Keep spare capacity in other zones to absorb a sudden shift in traffic',
      ],
      guidance: 'Review your health checks. If a check can report healthy while the service behind it is unavailable, add a second, independent signal before deciding whether to fail over.',
      sources: [{ name: 'Google Cloud incident report', url: 'https://status.cloud.google.com/incidents/Xs2XTHzAVC9YnafnPyzj' }],
    }),
    publishedDate: '2026-11-06',
  },
  {
    ...incident({
      title: 'Java4Shell (CVE-2026-114938): finding every Java runtime you run',
      category: 'Vulnerability Management',
      excerpt: 'A critical flaw in the JVM’s Base64 decoder can allow remote code execution. The hardest part of patching is finding bundled Java runtimes.',
      image: 'photo-1573164713988-8665fc963095',
      featured: true,
      intro: 'In November 2026, CISA urged organizations to immediately patch CVE-2026-114938, a critical vulnerability in Oracle Java known as Java4Shell.',
      happened: 'The memory-corruption flaw affects the Base64 decoder in the x86-64 HotSpot Java Virtual Machine. Specially crafted input could crash the JVM and allow unauthenticated remote code execution.',
      lessons: [
        'Inventory Java runtimes bundled inside third-party apps, container images, and appliances',
        'Patch internet-facing Java services first',
        'Limit and validate untrusted input at the application boundary while patches roll out',
      ],
      guidance: 'Rebuild container images on patched base images and redeploy them. Watch for unexpected JVM crashes and unusual Java processes on systems that were exposed.',
      sources: [
        { name: 'CISA alert on the critical Java vulnerability', url: 'https://www.cisa.gov/news-events/alerts/2026/11/17/critical-java-vulnerability-requires-immediate-patching' },
        { name: 'NIST NVD (CVE-2026-114938)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-114938' },
      ],
    }),
    publishedDate: '2026-11-20',
  },
  {
    ...incident({
      title: 'NemesIIS (CVE-2026-142748): patching critical ASP.NET and IIS flaws',
      category: 'Application Security',
      excerpt: 'Two exploited flaws in ASP.NET and IIS allow unauthenticated remote code execution. Patching, restarting, and rotating machine keys all matter.',
      image: 'photo-1516321318423-f06f85e504b3',
      intro: 'In December 2026, CISA called for immediate patching of critical vulnerabilities affecting ASP.NET on .NET Framework hosted on IIS, including CVE-2026-142748, known as NemesIIS.',
      happened: 'NemesIIS is a code-injection flaw that can let an attacker run code through a crafted HTTP request. A second flaw, CVE-2026-105519 in IIS, can also lead to remote code execution. Both were added to CISA’s catalog of known exploited vulnerabilities.',
      lessons: [
        'Prioritize internet-facing IIS servers, including those with default configurations',
        'Restart after updating and confirm the patches are actually installed',
        'Rotate ASP.NET machine keys on exposed servers after patching',
      ],
      guidance: 'Identify third-party applications that depend on ASP.NET and apply their vendors’ updates. Review IIS and WAF logs for unusual requests, and treat WAF rules only as a stopgap.',
      sources: [
        { name: 'CISA alert on ASP.NET and .NET Framework vulnerabilities', url: 'https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching' },
        { name: 'NIST NVD (CVE-2026-142748)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-142748' },
      ],
    }),
    publishedDate: '2026-12-18',
  },
  {
    ...incident({
      title: 'ServiceNow sandbox escape (CVE-2026-138442): keeping self-hosted platforms patched',
      category: 'Vulnerability Management',
      excerpt: 'An exploited sandbox escape in the ServiceNow AI Platform allowed unauthenticated code execution. Self-hosted customers carry the patching responsibility.',
      image: 'photo-1563013544-824ae1b704d3',
      featured: true,
      intro: 'In December 2026, ServiceNow disclosed CVE-2026-138442, a sandbox escape in the ServiceNow AI Platform that had already been exploited on a limited scale.',
      happened: 'The flaw let an unauthenticated attacker bypass the platform’s script sandbox and run arbitrary code. ServiceNow updated hosted instances and provided fixes for self-hosted customers, and CISA added the issue to its known exploited vulnerabilities catalog on December 22.',
      lessons: [
        'Know which of your business platforms are vendor-patched and which you must patch yourself',
        'Treat platform scripting sandboxes as a security boundary and keep them current',
        'Investigate for compromise when a flaw was exploited before the fix was available',
      ],
      guidance: 'If you run a self-hosted instance, apply the vendor update promptly and review logs and integrations for unexpected activity. Rotate credentials stored in the platform if you find signs of access.',
      sources: [
        { name: 'GitHub Advisory Database', url: 'https://github.com/advisories/GHSA-26g2-vxj6-5fh6' },
        { name: 'NIST NVD (CVE-2026-138442)', url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-138442' },
      ],
    }),
    publishedDate: '2026-12-28',
  },
];
