import { slugify } from '../utils/slug.js';

/** Low- and mid-level roles typical of early-stage teams (no senior/lead titles). */
const rawJobOpeningsData = [
  {
    id: 1,
    title: "Software Engineer I (Full Stack)",
    department: "Engineering",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "2 days ago",
    featured: true,
    urgent: false,
    description:
      "Join a small product team shipping web apps for startups and growing businesses. You will own end-to-end features—UI, APIs, and integrations—in a fast feedback loop with product and design.",
    skills: [
      "React",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "Git",
      "PostgreSQL",
      "CSS/Tailwind",
      "Vitest or Jest"
    ],
    responsibilities: [
      "Implement customer-facing flows and internal tools from sketches to production",
      "Integrate REST APIs and handle auth, validation, and error states",
      "Write tests for critical paths and fix bugs reported by QA or users",
      "Participate in standups and code review; pair with teammates on tricky tasks",
      "Improve performance and accessibility of existing screens",
      "Document setup steps and conventions for junior contributors",
      "Deploy via our CI/CD pipeline with guidance from senior engineers"
    ]
  },
  {
    id: 2,
    title: "Associate Product Manager",
    department: "Product",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "4 days ago",
    featured: true,
    urgent: true,
    description:
      "Support roadmap execution on B2B and internal products. Ideal if you’ve run sprints with engineers, interviewed users, or owned a small feature area—and want to grow in a startup-paced environment.",
    skills: [
      "User stories & acceptance criteria",
      "Light SQL / analytics",
      "Figma (read & comment)",
      "Jira or Linear",
      "User interviews",
      "Prioritization",
      "Stakeholder communication",
      "Competitive research"
    ],
    responsibilities: [
      "Break ideas into scoped tickets and clarify edge cases with engineering",
      "Run lightweight research: calls, surveys, session replays—with PM guidance",
      "Track rollout metrics (activation, funnel drop-offs) and suggest next iterations",
      "Coordinate UAT with design, CS, and sales",
      "Maintain release notes and in-app copy drafts",
      "Flag risks early (timeline, dependency, UX debt)",
      "Support beta programs and onboarding experiments"
    ]
  },
  {
    id: 3,
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    experience: "2-3 years",
    salary: "Competitive (discussed during hiring)",
    posted: "3 days ago",
    featured: false,
    urgent: false,
    description:
      "Design clear flows for dashboards, onboarding, and marketing surfaces. Mid-level contributor: autonomous on medium-complexity projects, aligns with engineers on responsive behavior and tokens.",
    skills: [
      "Figma",
      "Prototyping",
      "Design systems",
      "Responsive layout",
      "Accessibility basics",
      "User flows & IA",
      "Usability critique",
      "Handoff & specs"
    ],
    responsibilities: [
      "Produce flows, wireframes, and high-fidelity UI for web products",
      "Partner with PM to validate problems before solutioning",
      "Extend and document components for our design system",
      "Review builds in staging; log visual and interaction bugs",
      "Run occasional usability tests or hallway tests with real users",
      "Balance speed with consistency—ship weekly, refine later",
      "Present work in design reviews with concise rationale"
    ]
  },
  {
    id: 4,
    title: "Growth Marketing Associate",
    department: "Marketing",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "5 days ago",
    featured: false,
    urgent: false,
    description:
      "Own experiments across paid and organic channels to bring qualified leads to our site and demos. Strong fit if you like spreadsheets, ad platforms, and rapid creative iteration.",
    skills: [
      "Google Ads / Meta Ads",
      "GA4",
      "SEO basics",
      "Landing page testing",
      "Email campaigns",
      "Copywriting",
      "Notion or Sheets",
      "UTM hygiene"
    ],
    responsibilities: [
      "Launch and optimize paid campaigns with clear CPA or pipeline goals",
      "Publish blog and social content from outlines (with brand review)",
      "Build weekly performance reports; propose budget shifts",
      "Partner with design for ad creative and landing refreshes",
      "Support webinar and event promotion lists and follow-ups",
      "Track competitor messaging and share insights in growth sync",
      "Maintain campaign naming, tracking, and experiments log"
    ]
  },
  {
    id: 5,
    title: "Backend Developer I",
    department: "Engineering",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "1 week ago",
    featured: false,
    urgent: false,
    description:
      "Build and maintain APIs, workers, and data access layers that power customer features. Great if you enjoy clear contracts, logging, and making systems easy for frontends to consume.",
    skills: [
      "Node.js or similar",
      "REST / JSON",
      "PostgreSQL",
      "Git",
      "Cloud basics (e.g. Workers, serverless)",
      "API validation (Zod, etc.)",
      "Postman / OpenAPI",
      "Basic security awareness"
    ],
    responsibilities: [
      "Implement endpoints and background jobs from technical specs",
      "Write migrations and queries with performance in mind",
      "Add structured logging and metrics for operability",
      "Fix production issues with runbooks and post-incident notes",
      "Review API changes with frontend engineers",
      "Improve test coverage for services and integration paths",
      "Document environment variables and local dev steps"
    ]
  },
  {
    id: 6,
    title: "Data Analyst",
    department: "Data",
    location: "Remote",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "6 days ago",
    featured: false,
    urgent: false,
    description:
      "Turn product and GTM data into dashboards and recommendations. Focus on SQL, reporting, and experiment readouts—not heavy ML. Ideal for someone who likes clarity and stakeholder questions.",
    skills: [
      "SQL",
      "Spreadsheets",
      "BI tools (Metabase, Looker, or similar)",
      "Experiment design basics",
      "Python (optional)",
      "Data quality checks",
      "Visualization",
      "Stakeholder communication"
    ],
    responsibilities: [
      "Maintain core dashboards for product, marketing, and leadership",
      "Support A/B test analysis and post-launch metric reviews",
      "Reconcile metrics definitions across teams; document in a glossary",
      "Investigate anomalies (funnel drops, channel spikes)",
      "Export ad-hoc datasets for campaigns with privacy in mind",
      "Partner with engineering on event tracking gaps",
      "Present findings in short weekly or monthly reviews"
    ]
  },
  {
    id: 7,
    title: "Customer Success Associate",
    department: "Customer Success",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "1 day ago",
    featured: false,
    urgent: false,
    description:
      "First line for onboarding, questions, and renewals. Help customers get value quickly, surface product feedback, and keep CRM records accurate—perfect for empathetic communicators who like product detail.",
    skills: [
      "CRM (HubSpot, Salesforce, or similar)",
      "Email & chat support",
      "Ticketing",
      "Product walkthroughs",
      "Basic troubleshooting",
      "Documentation",
      "Time management",
      "Empathy & clarity"
    ],
    responsibilities: [
      "Run onboarding calls and checklists for new accounts",
      "Respond to support tickets within SLA; escalate bugs with repro steps",
      "Track health scores and flag churn risk to the team",
      "Update playbooks and help-center articles from repeat questions",
      "Coordinate with sales on upsell timing and references",
      "Collect structured feedback for product roadmap",
      "Participate in QBR prep for assigned accounts"
    ]
  },
  {
    id: 8,
    title: "Software Engineer Intern",
    department: "Engineering",
    location: "Remote",
    type: "Internship",
    experience: "0-1 years",
    salary: "Stipend (discussed during hiring)",
    posted: "Just posted",
    featured: false,
    urgent: false,
    description:
      "Hands-on internship on real codebase tasks mentored by full-time engineers—bug fixes, small features, docs, and tests. Computer science coursework or comparable bootcamp background welcome.",
    skills: [
      "HTML/CSS/JavaScript",
      "React basics",
      "Git",
      "REST concepts",
      "Problem solving",
      "Willingness to read docs",
      "English communication",
      "Time-boxing tasks"
    ],
    responsibilities: [
      "Pick up starter tickets with clear acceptance criteria",
      "Open draft PRs early; iterate from review feedback",
      "Learn our stack conventions and coding standards",
      "Write or extend unit tests alongside changes",
      "Attend sprint ceremonies and demos",
      "Pair with teammates when blocked",
      "Document what you learned in a short end-of-project note"
    ]
  },
  {
    id: 9,
    title: "AI Engineer I (Applied)",
    department: "AI",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "3 days ago",
    featured: true,
    urgent: false,
    description:
      "Ship production features that use LLMs and structured workflows—routing, grounding, tooling, guardrails—with strong typing, observability, and cost awareness. Collaborate closely with backend and product to keep AI-assisted flows reliable for real businesses.",
    skills: [
      "TypeScript",
      "Python basics",
      "REST APIs & JSON",
      "Prompt and tool-loop patterns",
      "Vector / embedding APIs (conceptual)",
      "Observability (logs, tracing)",
      "Unit and integration testing",
      "Security and privacy instincts"
    ],
    responsibilities: [
      "Implement and maintain AI-assisted user flows backed by APIs and retrieval where needed",
      "Structure prompts and outputs with validation, fallbacks, and clear error UX",
      "Instrument latency, token usage, and failure modes for iterative tuning",
      "Review model outputs for regressions alongside PM and QA",
      "Partner with engineers on schemas, queues, and idempotent pipelines",
      "Document runbooks for incident response around external model providers",
      "Participate in design reviews focused on feasibility and safety margins"
    ]
  },
  {
    id: 10,
    title: "AI Quality & Eval Specialist",
    department: "AI",
    location: "Remote",
    type: "Full-time",
    experience: "1-2 years",
    salary: "Competitive (discussed during hiring)",
    posted: "5 days ago",
    featured: false,
    urgent: false,
    description:
      "Own evaluation sets, regression checks, and rubrics so AI-assisted features ship with predictable quality. Blend manual review, scripted tests, and light automation—perfect if you like structured experimentation and clear acceptance criteria.",
    skills: [
      "Test planning & rubrics",
      "Spreadsheets / Notion docs",
      "Basic scripting or SQL (bonus)",
      "Attention to ambiguous edge cases",
      "Collaboration with PM and engineers",
      "Documentation",
      "Statistical intuition (lite)",
      "Clear written feedback"
    ],
    responsibilities: [
      "Define and maintain benchmark suites aligned with release milestones",
      "Run golden-path and adversarial probes before and after changes",
      "Track quality metrics over time; flag regressions early",
      "Coordinate with PD and CS on real-world failure motifs",
      "Lightweight tooling for repeatable eval workflows (scripts or vendor tests)",
      "Keep eval data and prompts organized with version notes",
      "Support incident triage when user-facing outputs miss the bar"
    ]
  }
];

const jobSlugUsed = new Set();
const jobOpeningsData = rawJobOpeningsData.map((job) => {
  const base = slugify(job.title) || `job-${job.id}`;
  let slug = base;
  let n = 2;
  while (jobSlugUsed.has(slug)) {
    slug = `${base}-${n}`;
    n += 1;
  }
  jobSlugUsed.add(slug);
  return { ...job, slug };
});

export default jobOpeningsData;

/** Resolve by numeric id (legacy URLs) or slug. */
export function getJobByParam(param) {
  if (param == null || param === '') return undefined;
  const s = String(param);
  if (/^\d+$/.test(s)) return jobOpeningsData.find((j) => j.id === Number(s));
  return jobOpeningsData.find((j) => j.slug === s);
}
