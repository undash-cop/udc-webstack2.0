import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle, ArrowRight, Shield, Settings, Cloud,
  Globe, Lock, Users, Clock, BarChart3, Star,
  ExternalLink, ChevronRight, ChevronDown, ChevronUp,
  Sparkles, Building2, Briefcase, Zap,
} from 'lucide-react';
import ProductSEO from '../components/ProductSEO';
import SEOHead from '../components/SEOHead';
import companyData from '../data/companyData.js';
import { slugify } from '../utils/slug.js';
import { siteCanonical } from '../utils/seo';
import ProductionStatus from '../components/ProductionStatus';
import { trackContentView } from '../hooks/useAnalytics';
import { Reveal } from '../components/ui/Reveal';

// ─── Types ────────────────────────────────────────────────────────────────────
interface ProductSpec {
  platform: string; deployment: string; users: string;
  support: string; security: string; integration: string;
}

interface Product {
  id: string; name: string; tagline?: string; description: string;
  logo: string; logoFrame?: 'square' | 'wide'; logoTransparent?: boolean;
  features: string[]; benefits: string[];
  pricing: string; category: string; link: string;
  isAIPowered?: boolean; isOpenSource?: boolean;
  productionStatus?: 'production' | 'stable' | 'evolving';
  launchYear?: number;
  longDescription?: string;
  capabilities?: Array<{ icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; title: string; description: string }>;
  whoItFor?: Array<{ persona: string; description: string }>;
  specifications?: ProductSpec;
  testimonials?: Array<{ name: string; company: string; role: string; content: string; rating: number }>;
  faq?: Array<{ question: string; answer: string }>;
}

// ─── Static enrichment data (per-product) ────────────────────────────────────
const AI_PRODUCTS = ['RecruitAI', 'Game Of Coders', 'My Macros', 'Aurum Signal', 'Undash Studio'];

const CATEGORY_MAP: Record<string, string> = {
  'EUP Suite 2.0': 'HR & Finance', 'Undash Studio': 'AI · Website Builder',
  'Serviso': 'Business Operations', 'Futuro Expenses': 'Personal Finance',
  'YRB Services': 'Field Service Management', 'Fotralife': 'Travel & Community',
  'Aurum Signal': 'Marketing Automation', 'RecruitAI': 'Recruitment & ATS',
  'Game Of Coders': 'Interview Tooling', 'My Macros': 'Health & Fitness',
  'Metrics Billing Platform': 'Open Source · FinOps',
};

const CAPABILITIES: Record<string, Array<{ icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; title: string; description: string }>> = {
  'EUP Suite 2.0': [
    { icon: Users, title: 'Complete HR Management', description: 'Manage the full employee lifecycle — from onboarding and payroll to performance and offboarding — in one unified platform.' },
    { icon: BarChart3, title: 'Real-time Financial Analytics', description: 'Track expenses, budgets, and financial health with live dashboards and exportable reports built for decision-makers.' },
    { icon: Briefcase, title: 'Applicant Tracking System', description: 'A built-in ATS to post roles, screen candidates, and coordinate interviews — no third-party tool needed.' },
    { icon: Shield, title: 'Multi-role Access Control', description: 'Granular role-based permissions ensure sensitive HR and financial data stays visible only to the right people.' },
  ],
  'RecruitAI': [
    { icon: Zap, title: '87% Automated Pipeline', description: 'From sourcing to scheduling, AI handles the repetitive work — your team focuses on final decisions and candidate relationships.' },
    { icon: BarChart3, title: 'ML-based Candidate Matching', description: 'Machine learning trained on your historical hiring data ranks and scores applicants by fit — improving quality with every cycle.' },
    { icon: Users, title: 'Auto-Sourced Talent Pool', description: 'RecruitAI pulls candidates from major job boards and networks automatically, expanding your reach without extra effort.' },
    { icon: Clock, title: 'Reduced Time-to-Hire', description: 'Automated screening and scheduling eliminates the weeks of back-and-forth that delay most hiring processes.' },
  ],
  'Serviso': [
    { icon: Zap, title: 'Automated Invoice Generation', description: 'Create professional invoices instantly from job records. No manual data entry — billing happens as part of the workflow.' },
    { icon: BarChart3, title: 'Payment Tracking & Reminders', description: 'Monitor outstanding balances and trigger automated payment reminders so your cash flow stays healthy.' },
    { icon: Shield, title: 'Multi-currency & Tax Compliance', description: 'Handle GST, multi-currency billing, and tax calculations correctly — built for Indian service businesses.' },
    { icon: Users, title: 'Customer Management', description: 'Maintain a complete record of every customer, invoice, and interaction — searchable, exportable, and always accessible.' },
  ],
  'Futuro Expenses': [
    { icon: BarChart3, title: 'INR-first Expense Tracking', description: 'Track every rupee in real time with smart AI categorization built for Indian spending patterns and UPI transactions.' },
    { icon: Shield, title: 'GST-Ready & Tax Compliant', description: 'Export GST-ready reports and Indian tax documents directly — no reformatting required. Compliant with RBI & DPDPA 2023.' },
    { icon: Lock, title: 'Privacy-first & India-stored', description: 'Bank-grade 256-bit encryption. Your financial data is stored in India and never shared with third parties.' },
    { icon: Globe, title: '50K+ Active Users', description: 'Trusted by freelancers, consultants, and small business owners across India. Start free — no credit card required.' },
  ],
  'Aurum Signal': [
    { icon: Globe, title: '20+ Indian Languages', description: 'Reach customers in Hindi, Kannada, Tamil, Telugu, Bengali, and 15+ more languages. AI adapts tone and content per channel.' },
    { icon: Zap, title: 'WhatsApp & Social Automation', description: 'Automate customer messaging across WhatsApp Business, email, and social platforms with AI-generated, brand-consistent content.' },
    { icon: BarChart3, title: 'Campaign Analytics', description: 'Track open rates, response rates, and conversion metrics across all channels in one dashboard.' },
    { icon: Settings, title: 'Workflow Automation', description: 'Build multi-step communication sequences triggered by customer events — no code required.' },
  ],
  'Game Of Coders': [
    { icon: Zap, title: 'Real-time AI Interview Assistant', description: 'Transcribes questions in real time and delivers AI-powered responses — reducing latency and keeping quality consistent under pressure.' },
    { icon: Shield, title: 'Stealth Overlay — Undetectable', description: 'The transparent overlay is invisible during screen sharing. Works alongside all major video interview platforms.' },
    { icon: Settings, title: 'Screenshot + AI Analysis', description: 'Capture code or diagrams during the interview. AI analyzes and explains them — improving accuracy and speed.' },
    { icon: Globe, title: 'Cross-Platform', description: 'Available natively on Mac, Windows, and Linux. Local processing — no cloud, no data stored.' },
  ],
  'YRB Services': [
    { icon: Settings, title: 'Work Order Management', description: 'Track every job from customer intake to completion — with status updates, technician assignments, and full history.' },
    { icon: Users, title: 'Technician Scheduling & Dispatch', description: 'Assign technicians by skills and availability. Mobile app keeps field teams in sync with the service center.' },
    { icon: BarChart3, title: 'Parts & Inventory Tracking', description: 'Real-time inventory visibility across locations. Automatic reorder alerts prevent job delays from missing parts.' },
    { icon: Shield, title: 'Customer Portal & Feedback', description: 'Customers track their service status, access invoices, and leave feedback — improving transparency and satisfaction.' },
  ],
  'Fotralife': [
    { icon: Globe, title: 'Travel Community Platform', description: 'Connect with fellow travelers, join forums by destination, and discover hidden gems through authentic community experiences.' },
    { icon: Users, title: 'Photo & Story Sharing', description: 'Upload travel photos, write experience stories, and build your travel portfolio — all in one place.' },
    { icon: Settings, title: 'Trip Itinerary Planning', description: 'Create and share detailed trip itineraries. Members can follow, fork, and adapt them for their own journeys.' },
    { icon: BarChart3, title: 'Destination Discovery', description: 'AI-powered destination recommendations based on your travel history, preferences, and community ratings.' },
  ],
  'My Macros': [
    { icon: Zap, title: 'AI Nutrition Guidance', description: 'Meal suggestions and health answers driven by models trained on nutritional data — improving consistency and outcomes.' },
    { icon: BarChart3, title: 'Macro & Micronutrient Tracking', description: 'Track macros, vitamins, and minerals with precision. Visual dashboards show progress toward your daily and weekly goals.' },
    { icon: Shield, title: 'Privacy-first Design', description: 'Your health data stays yours. End-to-end encryption, no ads, no third-party data sharing.' },
    { icon: Globe, title: 'Offline Support & Sync', description: 'Works without an internet connection. Data syncs automatically when you reconnect.' },
  ],
  'Metrics Billing Platform': [
    { icon: BarChart3, title: 'Usage-Based Billing Engine', description: 'Meter any event in real time. Aggregate, invoice monthly, and reconcile with Razorpay — fully automated.' },
    { icon: Settings, title: 'Multi-Tenant Architecture', description: 'Designed for SaaS companies with multiple clients. Isolated billing, usage dashboards, and invoices per tenant.' },
    { icon: Shield, title: 'Enterprise-Grade Security', description: 'API key hashing, RBAC, rate limiting, IP whitelisting, and full audit logging — production-ready from day one.' },
    { icon: Globe, title: 'Open Source & Self-Hosted', description: 'Clone the repo, run the migrations, deploy to Cloudflare Workers + RDS — customized to your business in hours.' },
  ],
  'Undash Studio': [
    { icon: Sparkles, title: 'Chat to Build', description: 'Natural language in, structured site out. Describe a portfolio, landing page, or storefront — no drag-and-drop from a blank canvas.' },
    { icon: Settings, title: 'Visual Editor', description: 'Switch to click-to-edit mode after the AI draft. Tweak copy, colors, and sections without spending credits.' },
    { icon: Globe, title: 'Live Preview', description: 'Watch a full site appear in a live sandbox. Sandboxed iframe updates as you iterate — see changes instantly.' },
    { icon: Zap, title: 'Fair Credits', description: 'Pay for AI generations only. Visual edits and spec saves are free — INR pricing with Razorpay credits.' },
    { icon: Cloud, title: 'You Own the Code', description: 'Export React + Tailwind or deploy to a live URL. No lock-in, no proprietary format.' },
    { icon: Shield, title: 'Mobile Ready', description: 'Every generation is responsive by default. One-click deploy to Undash hosting when you are ready to ship.' },
  ],
};

const WHO_IT_FOR: Record<string, Array<{ persona: string; description: string }>> = {
  'EUP Suite 2.0': [
    { persona: 'Startup Founders', description: 'Replace spreadsheets with a unified HR + finance platform as you scale from 10 to 200 people.' },
    { persona: 'HR Managers', description: 'Automate payroll, manage leaves, and run hiring pipelines without juggling multiple tools.' },
    { persona: 'Finance Teams', description: 'Real-time budget tracking and financial reporting without waiting for month-end exports.' },
  ],
  'RecruitAI': [
    { persona: 'Staffing Consultancies', description: 'Handle high-volume recruitment at scale — source, screen, and schedule hundreds of candidates per month without growing headcount.' },
    { persona: 'In-house Talent Teams', description: 'Cut time-to-hire by automating sourcing and screening while your team focuses on final decisions.' },
    { persona: 'Hiring Managers', description: 'Get ranked, pre-screened candidates with confidence scores — no more sifting through unqualified applications.' },
  ],
  'Serviso': [
    { persona: 'Service Center Owners', description: 'Eliminate paper invoices and manual billing. Serviso turns every completed job into a professional invoice automatically.' },
    { persona: 'Billing Managers', description: 'Track every payment, outstanding balance, and customer account from one dashboard.' },
    { persona: 'Micro-Sales Companies', description: 'Multi-currency support and tax compliance built for businesses operating across Indian states or internationally.' },
  ],
  'Futuro Expenses': [
    { persona: 'Freelancers & Consultants', description: 'Track billable hours, project expenses, and generate GST-ready invoices for your clients — all in ₹.' },
    { persona: 'Small Business Owners', description: 'Monitor cash flow, categorize expenses, and stay compliant with Indian tax requirements without an accountant.' },
    { persona: 'Individuals', description: 'Budget smarter, understand your spending patterns, and hit your savings goals with AI-driven insights.' },
  ],
  'Aurum Signal': [
    { persona: 'Local Businesses', description: 'Communicate with customers in their language — Hindi, Kannada, Tamil, and 17+ more — via WhatsApp and email.' },
    { persona: 'E-commerce Brands', description: 'Automate order confirmations, delivery updates, and reactivation campaigns across all channels.' },
    { persona: 'Marketing Teams', description: 'Run multi-language campaigns with AI content generation — 10x output without proportional headcount.' },
  ],
  'Game Of Coders': [
    { persona: 'Software Engineers', description: 'Prepare for FAANG and enterprise technical interviews with real-time AI assistance during mock and live sessions.' },
    { persona: 'Career Changers', description: 'Bridge the gap between your current skills and interview expectations with contextual, real-time guidance.' },
    { persona: 'Developers Abroad', description: 'Navigate unfamiliar interview styles and coding environments with instant AI analysis of questions and screenshots.' },
  ],
  'YRB Services': [
    { persona: 'IT Service Centers', description: 'Track every device repair from intake to delivery with full job history, parts used, and customer communication.' },
    { persona: 'Hardware Repair Shops', description: 'Manage technicians, schedules, and inventory from one place — whether you have 2 or 20 service bays.' },
    { persona: 'Multi-location Businesses', description: 'Centralize operations across branches with consolidated reporting and real-time technician visibility.' },
  ],
  'Fotralife': [
    { persona: 'Travel Enthusiasts', description: 'Find like-minded travelers, share your experiences, and discover destinations through authentic community stories.' },
    { persona: 'Solo Travelers', description: 'Connect with people at your destination before you arrive. Get real recommendations from people who\'ve been there.' },
    { persona: 'Travel Creators', description: 'Build your travel portfolio, grow a following, and earn credibility through detailed trip stories and photo albums.' },
  ],
  'My Macros': [
    { persona: 'Fitness Beginners', description: 'Start tracking your nutrition without feeling overwhelmed. AI guides you toward sustainable habits, not crash diets.' },
    { persona: 'Health-Conscious Professionals', description: 'Get the data and insights you need to stay on track with your fitness goals — even on busy, unpredictable days.' },
    { persona: 'Health Coaches (Beta)', description: 'Track client progress, set personalized goals, and review nutrition data — all with privacy-first architecture.' },
  ],
  'Metrics Billing Platform': [
    { persona: 'SaaS Founders', description: 'Stop building billing from scratch. Clone, configure, and deploy a production-ready usage-based billing engine in hours.' },
    { persona: 'Platform Engineers', description: 'Cloudflare Workers + D1 + RDS architecture gives you a battle-tested, cost-effective, globally distributed billing stack.' },
    { persona: 'Indian SaaS Companies', description: 'Razorpay-native integration with webhook reconciliation, GST support, and INR billing — built for the Indian market.' },
  ],
  'Undash Studio': [
    { persona: 'D2C Founders', description: 'Go from WhatsApp brief to a live storefront in one evening — AI draft, visual polish, same-day deploy on Undash hosting.' },
    { persona: 'Agency Leads', description: 'Draft client landing pages with AI, refine in Studio, and ship same-day with INR billing instead of a week-long retainer.' },
    { persona: 'Consultants & Freelancers', description: 'Ship premium client sites without a template shop feel — export React + Tailwind or host on Undash when the client is ready.' },
  ],
};

const SPECS: Record<string, ProductSpec> = {
  'EUP Suite 2.0': { platform: 'Web (responsive), Mobile-ready', deployment: 'Cloud SaaS', users: 'Unlimited with RBAC', support: 'Email + priority support', security: 'SOC 2, encrypted at rest', integration: 'REST APIs, SSO, 50+ integrations' },
  'RecruitAI': { platform: 'Web (responsive)', deployment: 'Cloud SaaS', users: 'Unlimited, role-based', support: '24/7 + dedicated account manager', security: 'GDPR compliant, end-to-end encryption', integration: 'Job boards, ATS, HRIS, calendar systems' },
  'Serviso': { platform: 'Web + Mobile app', deployment: 'Cloud SaaS', users: 'Scalable 1–1,000+', support: 'Business hours + priority tier', security: 'Data encryption, daily backups', integration: 'Accounting software, ERP, CRM' },
  'Futuro Expenses': { platform: 'iOS, Android, Web', deployment: 'Cloud, data in India', users: 'Personal & business accounts', support: 'In-app help + support portal', security: '256-bit AES, RBI/DPDPA/IT Act compliant', integration: 'UPI, GST export, bank sync' },
  'Aurum Signal': { platform: 'Web (responsive)', deployment: 'Cloud SaaS', users: 'Scalable — individual to enterprise', support: 'Email + priority available', security: 'API key auth, encrypted data transit', integration: 'WhatsApp Business API, CRM, social platforms' },
  'Game Of Coders': { platform: 'Mac, Windows, Linux desktop', deployment: 'Local install — no cloud', users: 'Single user per license', support: 'Email + community forum', security: 'Local processing only — no data collected', integration: 'Screen sharing platforms, custom AI API keys' },
  'YRB Services': { platform: 'Web + Mobile technician app', deployment: 'Cloud SaaS', users: 'Multi-location enterprise', support: '24/7 monitoring + emergency response', security: 'Role-based access, audit trails', integration: 'Existing IT infrastructure, third-party tools' },
  'Fotralife': { platform: 'iOS, Android, Web', deployment: 'Cloud + global CDN', users: 'Community platform', support: 'Community + premium support', security: 'User data protection, secure payments', integration: 'Social media, travel booking, maps' },
  'My Macros': { platform: 'Web (responsive), Mobile-ready', deployment: 'Cloud SaaS (Beta)', users: 'Personal & family plans', support: 'Community support + beta feedback', security: 'End-to-end encryption, privacy-first', integration: 'Health devices, nutrition databases' },
  'Metrics Billing Platform': { platform: 'Cloudflare Workers + Admin API', deployment: 'Self-hosted (cloud-native)', users: 'Multi-tenant — unlimited orgs', support: 'Open source community + docs', security: 'API key hashing, RBAC, rate limiting, audit log', integration: 'Razorpay, Cloudflare D1, Amazon RDS (Postgres)' },
  'Undash Studio': { platform: 'Web builder (chat + visual editor)', deployment: 'Undash hosting or export to GitHub', users: 'Individual builders, agencies, and teams', support: 'Dashboard, docs, and in-app help', security: 'SSL/TLS on hosted sites, secure builder sandbox', integration: 'Razorpay credits, one-click deploy, React + Tailwind export' },
};

const TESTIMONIALS: Record<string, Array<{ name: string; company: string; role: string; content: string; rating: number }>> = {
  'EUP Suite 2.0': [
    { name: 'Sarah Johnson', company: 'TechCorp Solutions', role: 'HR Director', content: 'EUP Suite 2.0 eliminated 4 separate tools we were using for HR, payroll, and finance. The time savings are significant — our HR team now runs lean.', rating: 5 },
    { name: 'Michael Chen', company: 'FinanceFlow Inc', role: 'CFO', content: 'Real-time financial dashboards changed how we make decisions. We now catch budget overruns in the same week instead of the same quarter.', rating: 5 },
  ],
  'RecruitAI': [
    { name: 'Michael Chen', company: 'TechConsult Solutions', role: 'Head of Talent Acquisition', content: 'RecruitAI reduced our time-to-hire by over 40%. The ML matching surfaces candidates we\'d have missed manually — and the quality of shortlists has meaningfully improved.', rating: 5 },
    { name: 'Sarah Johnson', company: 'Global Consulting Group', role: 'Recruitment Director', content: 'We process 3x more roles with the same team. Automated sourcing and screening handles the volume while our consultants focus on placement and relationships.', rating: 5 },
  ],
  'Futuro Expenses': [
    { name: 'Priya M.', company: 'Independent Consultant', role: 'Bangalore', content: 'Finally an expense tracker built for India. INR-first, GST exports that actually work, and data stored in India. I recommend it to every freelancer I know.', rating: 5 },
    { name: 'Rahul K.', company: 'Small Business Owner', role: 'Pune', content: 'Serviso replaced three tools I was using for invoicing, customer management, and payment tracking. My billing process is now fully automatic.', rating: 5 },
  ],
  'Aurum Signal': [
    { name: 'Rajesh Kumar', company: 'Retail Chain Owner', role: 'Bengaluru', content: 'We communicate with customers in 6 different languages now. Engagement rates went up significantly within the first month of using Aurum Signal.', rating: 5 },
    { name: 'Priya Sharma', company: 'D2C Brand', role: 'Marketing Lead', content: 'AI content generation saves my team hours every week. Consistent messaging across WhatsApp, email, and social — without consistent manual effort.', rating: 5 },
  ],
  'Serviso': [
    { name: 'Lisa Wang', company: 'AutoServe Centers', role: 'Operations Manager', content: 'Billing used to take half a day. Serviso automated it completely — invoices go out the moment a job closes, payments tracked automatically.', rating: 5 },
  ],
  'Metrics Billing Platform': [
    { name: 'Engineering Lead', company: 'SaaS Startup', role: 'Bengaluru', content: 'We needed usage-based billing with Razorpay in two weeks. Metrics Billing Platform got us there — deployed, tested, and running in production on day 8.', rating: 5 },
    { name: 'Platform Engineer', company: 'Enterprise SaaS', role: 'India', content: 'The D1-as-queue + RDS as source of truth architecture is elegant and cost-effective. Full audit trail and idempotent ingestion out of the box — saved months of build time.', rating: 5 },
  ],
  'Undash Studio': [
    { name: 'Priya Sharma', company: 'Bengaluru D2C', role: 'Founder', content: 'We went from WhatsApp brief to a live storefront in one evening. The visual editor saved us an agency retainer.', rating: 5 },
    { name: 'Arjun Mehta', company: 'Mumbai Agency', role: 'Agency Lead', content: 'Client landing pages used to take a week. Now we draft with AI, polish in Studio, and ship same-day with INR billing.', rating: 5 },
    { name: 'Ananya Reddy', company: 'Hyderabad', role: 'Consultant', content: 'Finally an AI builder that feels premium — not a toy template shop. Razorpay credits and deploy just work.', rating: 5 },
  ],
};

const FAQ: Record<string, Array<{ question: string; answer: string }>> = {
  'EUP Suite 2.0': [
    { question: 'How quickly can we get started?', answer: 'Most organizations are up and running within 2–4 weeks, depending on data migration complexity and any customization needed. We provide onboarding support throughout.' },
    { question: 'Does it integrate with our existing systems?', answer: 'Yes. EUP Suite 2.0 connects via REST APIs with most payroll providers, accounting software, and job boards. SSO and HRMS integrations are also available.' },
    { question: 'Is our employee data secure?', answer: 'Data is encrypted at rest and in transit. Role-based access control ensures that sensitive information is visible only to authorized personnel.' },
    { question: 'Can it scale as we grow?', answer: 'Yes. EUP Suite 2.0 is designed to grow with you — from 10 to 1,000+ employees without architecture changes or data migrations.' },
  ],
  'RecruitAI': [
    { question: 'What does "87% automated" actually mean?', answer: 'It means sourcing, initial screening, candidate ranking, and interview scheduling all happen automatically. Your team handles final interviews and offer decisions — that\'s it.' },
    { question: 'How accurate is the AI matching?', answer: 'The system learns from your hiring data. Matching accuracy improves over time as more decisions feed back into the model. Clients typically see measurable improvement within 3–4 hiring cycles.' },
    { question: 'Which job boards does it integrate with?', answer: 'RecruitAI connects with major Indian and global job portals, LinkedIn, and internal referral pools. Custom integrations are available.' },
    { question: 'Is it compliant with Indian data protection requirements?', answer: 'Yes. Candidate data handling follows DPDPA 2023 and GDPR guidelines. Data retention policies are configurable.' },
  ],
  'Futuro Expenses': [
    { question: 'Is my financial data safe?', answer: 'Yes. 256-bit AES encryption, data stored in India, compliant with RBI guidelines, DPDPA 2023, and the IT Act. We never share your data with third parties for advertising.' },
    { question: 'Does it support GST and Indian tax reporting?', answer: 'Yes. GST-ready exports, Indian tax reports, and UPI transaction categorization are built in — not add-ons.' },
    { question: 'Can I use it for my business expenses?', answer: 'Absolutely. Futuro Expenses supports both personal and business tracking, with separate accounts, team access, and business-specific reporting.' },
    { question: 'Is there a free plan?', answer: 'Yes — start free with no credit card required. Paid plans are priced in ₹ with no hidden fees. Cancel anytime.' },
  ],
  'Metrics Billing Platform': [
    { question: 'Is it really fully open source?', answer: 'Yes. The complete source code is on GitHub at github.com/undash-cop/metrics-billable-platform. MIT licensed — fork, modify, and deploy commercially.' },
    { question: 'What does the architecture look like?', answer: 'Clients send events to Cloudflare Workers. Events land in Cloudflare D1 (hot storage). A cron runs every 5 minutes, aggregating to Amazon RDS (Postgres) — your financial source of truth. Invoices and Razorpay webhooks are processed via the Admin API.' },
    { question: 'How do I get started?', answer: 'Clone the repo, run the D1 and RDS migrations, configure your Razorpay keys and environment variables, then deploy with wrangler deploy. The README has a step-by-step quickstart.' },
    { question: 'Can I use a different payment provider?', answer: 'The platform is Razorpay-native. Community contributions for Stripe and other providers are welcome — the billing engine is payment-provider-agnostic at the core.' },
  ],
  'Undash Studio': [
    { question: 'How does the chat-to-build workflow work?', answer: 'Describe what you are building in natural language — a portfolio, SaaS landing page, or restaurant site. Undash Studio generates a full preview in under 60 seconds, then you refine with follow-up prompts or the visual editor.' },
    { question: 'Do visual edits use credits?', answer: 'No. You pay for AI generations only. Visual edits, copy tweaks, and spec saves are free so teams can polish without watching the meter.' },
    { question: 'Can I export or self-host?', answer: 'Yes. Export clean React + Tailwind files to GitHub anytime, or one-click deploy to a live URL on Undash hosting. There is no proprietary lock-in.' },
    { question: 'What do I get on signup?', answer: '10 credits on signup with INR pricing via Razorpay — no card required. Open the builder at studio.undash-cop.com to start from a prompt.' },
  ],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getProductData(name: string) {
  return {
    capabilities: CAPABILITIES[name] || [],
    whoItFor: WHO_IT_FOR[name] || [],
    specifications: SPECS[name],
    testimonials: TESTIMONIALS[name] || [],
    faq: FAQ[name] || [],
  };
}

function getLongDesc(name: string, shortDesc: string): string {
  const overrides: Record<string, string> = {
    'EUP Suite 2.0': 'EUP Suite 2.0 is the operating platform for growing businesses that have outgrown spreadsheets but don\'t need the complexity of enterprise ERP. It centralizes your entire HR and finance operation — employee records, payroll, ATS, and financial analytics — into one unified interface. Built for startups and SMBs that need precision without overhead.',
    'RecruitAI': 'RecruitAI transforms recruitment from a manual, reactive process into an automated, data-driven one. AI handles sourcing, screening, and scheduling — your team focuses on building relationships and making final decisions. Built specifically for consultancies that manage high volumes of roles without proportional headcount growth.',
    'Serviso': 'Serviso eliminates the billing chaos that plagues service businesses. The moment a job closes, an invoice is generated, payment is tracked, and the customer is notified — automatically. Built for service centers and micro-sales companies that waste hours on manual billing every week.',
    'Futuro Expenses': 'Futuro Expenses is personal finance built for India — not adapted from a Western product. INR-first tracking, GST-ready exports, RBI-compliant data storage, and UPI integration make it the only expense tracker Indian professionals actually need. Trusted by 50,000+ users.',
    'Aurum Signal': 'Aurum Signal gives Indian businesses the communication infrastructure to reach customers in their language — across every channel. AI generates and adapts content in 20+ Indian languages, automated workflows handle routine communication, and analytics track what\'s working. Built for the scale and diversity of the Indian market.',
    'Metrics Billing Platform': 'Metrics Billing Platform is the open-source billing engine for Indian SaaS companies that need usage-based pricing without building billing infrastructure from scratch. Cloudflare Workers handle ingestion at scale. RDS is the financial source of truth. Razorpay handles payments with full webhook reconciliation. Production-ready from the first deploy.',
    'Undash Studio': 'Undash Studio is India\'s AI-first website builder — from prompt to live site on Undash hosting. Describe what you want in chat, preview in a live sandbox, refine visually without burning credits, then deploy or export React + Tailwind. Built for Indian agencies, founders, and consultants who need premium output at AI speed.',
  };
  return overrides[name] || shortDesc;
}

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
function FAQAccordion({ items }: { items: Array<{ question: string; answer: string }> }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden"
          style={{ border: '1px solid var(--c-border)' }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full px-6 py-4 flex items-center justify-between text-left"
            style={{ background: open === i ? 'var(--c-navy-light)' : 'var(--c-surface)' }}
          >
            <span className="font-display font-semibold text-sm pr-4" style={{ color: 'var(--c-text-1)' }}>
              {item.question}
            </span>
            {open === i
              ? <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-blue)' }} />
              : <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-text-3)' }} />
            }
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 pt-2" style={{ borderTop: '1px solid var(--c-border)', background: 'var(--c-surface)' }}>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{item.answer}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────
const ProductDetail = () => {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = companyData.products.find(
      (p: { name: string }) => slugify(p.name) === productId
    );
    if (found) {
      const p = found as {
        name: string; tagline?: string; description: string; photo: string;
        logoFrame?: 'square' | 'wide'; logoTransparent?: boolean;
        features?: string[]; benefits?: string[]; link: string; launchDate?: string;
      };
      const enriched = getProductData(p.name);
      setProduct({
        id: slugify(p.name),
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        logo: p.photo,
        logoFrame: p.logoFrame,
        logoTransparent: p.logoTransparent,
        features: p.features || [],
        benefits: p.benefits || [],
        pricing: CATEGORY_MAP[p.name] === 'Open Source · FinOps' ? 'Free / Open Source' : 'Contact for pricing',
        category: CATEGORY_MAP[p.name] || 'Software',
        link: p.link,
        isAIPowered: AI_PRODUCTS.includes(p.name),
        isOpenSource: p.name === 'Metrics Billing Platform',
        productionStatus: p.name === 'My Macros' ? 'evolving' : 'production',
        launchYear: p.launchDate ? new Date(p.launchDate).getFullYear() : undefined,
        longDescription: getLongDesc(p.name, p.description),
        ...enriched,
      });
      trackContentView('product', slugify(p.name));
    }
    setLoading(false);
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ background: 'var(--c-bg)' }}>
        <div className="w-10 h-10 rounded-full loading-spinner" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ background: 'var(--c-bg)' }}>
        <SEOHead
          title="Product Not Found"
          description="This product page is unavailable. Browse Undash-cop products for HR, finance, AI, and field service software."
          noIndex
          canonicalUrl={siteCanonical('/products')}
        />
        <div className="text-center">
          <h1 className="font-display font-bold text-xl mb-3" style={{ color: 'var(--c-text-1)' }}>Product Not Found</h1>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            <ChevronRight className="w-4 h-4 rotate-180" /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <ProductSEO product={product} />

      {/* ── Breadcrumb ─────────────────────────────────────────── */}
      <div className="bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom py-3">
          <nav className="flex items-center gap-2 font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
            <Link to="/" className="transition-colors hover:text-[var(--c-navy)]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/products" className="transition-colors hover:text-[var(--c-navy)]">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span style={{ color: 'var(--c-text-2)', fontWeight: 500 }}>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="pt-12 pb-16 bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Category + status row */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="tag">{product.category}</span>
                <ProductionStatus status={product.productionStatus} />
                {product.isAIPowered && (
                  <span className="tag flex items-center gap-1" style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}>
                    <Sparkles className="w-2.5 h-2.5" /> AI-powered
                  </span>
                )}
                {product.isOpenSource && (
                  <span className="tag" style={{ background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' }}>
                    Open Source
                  </span>
                )}
                {product.launchYear && (
                  <span className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                    Since {product.launchYear}
                  </span>
                )}
              </div>

              <h1
                className="font-display font-bold tracking-[-0.02em] leading-[1.15] mb-4"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', color: 'var(--c-text-1)' }}
              >
                {product.name}
              </h1>

              {product.tagline && (
                <p
                  className="font-display font-semibold text-xl mb-5"
                  style={{ color: 'var(--c-blue)', lineHeight: 1.3 }}
                >
                  {product.tagline}
                </p>
              )}

              <p className="font-body text-lg leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>
                {product.longDescription}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                >
                  {product.isOpenSource ? 'View on GitHub' : 'Try it free'}
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  to={`/book-demo?queue=${productId}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                >
                  Book a demo <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                >
                  Talk to our team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Right: product logo + key stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="hidden lg:block"
            >
              <div
                className="rounded-2xl p-10 text-center"
                style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)' }}
              >
                {/* Logo */}
                <div
                  className={
                    product.logoTransparent
                      ? product.logoFrame === 'wide'
                        ? 'w-full max-w-xs h-20 flex items-center justify-center mx-auto mb-6'
                        : 'w-28 h-28 flex items-center justify-center mx-auto mb-6'
                      : product.logoFrame === 'wide'
                        ? 'w-full max-w-xs h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-white'
                        : 'w-28 h-28 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-white'
                  }
                  style={
                    product.logoTransparent
                      ? { padding: product.logoFrame === 'wide' ? '4px 0' : '8px' }
                      : {
                          border: '1px solid var(--c-border)',
                          padding: product.logoFrame === 'wide' ? '12px 16px' : '20px',
                        }
                  }
                >
                  <img
                    src={product.logo}
                    alt={`${product.name}`}
                    className="w-full h-full object-contain"
                    loading="eager"
                    decoding="async"
                  />
                </div>

                {/* Capability bullets */}
                <div className="text-left space-y-3">
                  {product.features.slice(0, 5).map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-blue)' }} />
                      <span className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{f}</span>
                    </div>
                  ))}
                  {product.features.length > 5 && (
                    <p className="font-body text-xs pl-7" style={{ color: 'var(--c-text-3)' }}>
                      +{product.features.length - 5} more capabilities
                    </p>
                  )}
                </div>

                {/* Pricing */}
                <div
                  className="mt-6 pt-5 text-center"
                  style={{ borderTop: '1px solid var(--c-border)' }}
                >
                  <p className="font-body text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--c-text-3)' }}>Pricing</p>
                  <p className="font-display font-bold" style={{ color: 'var(--c-navy)' }}>{product.pricing}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Key Capabilities ─────────────────────────────────────── */}
      {product.capabilities && product.capabilities.length > 0 && (
        <section className="section-padding" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal className="mb-12">
              <p className="eyebrow">How it works</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1 max-w-2xl"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                What {product.name} delivers
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {product.capabilities.map(({ icon: Icon, title, description }, i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <div
                    className="p-6 rounded-xl bg-white flex items-start gap-5"
                    style={{ border: '1px solid var(--c-border)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'var(--c-blue-light)' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: 'var(--c-blue)' }} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold mb-1.5" style={{ color: 'var(--c-text-1)' }}>{title}</h3>
                      <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Full Feature List ────────────────────────────────────── */}
      {product.features.length > 0 && (
        <section className="section-padding" style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <Reveal>
                <p className="eyebrow">Features &amp; benefits</p>
                <h2
                  className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1 mb-4"
                  style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
                >
                  Everything included
                </h2>
                <p className="font-body leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>
                  {product.name} is a complete solution — no extra modules or paid add-ons for core functionality.
                  Here's what comes included.
                </p>
                <Link
                  to={`/book-demo?queue=${productId}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                >
                  Get a demo <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {product.features.map((f, i) => (
                  <Reveal key={i} delay={i * 0.04}>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-success)' }} />
                      <span className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{f}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Who It's For ─────────────────────────────────────────── */}
      {product.whoItFor && product.whoItFor.length > 0 && (
        <section className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal className="text-center mb-12">
              <p className="eyebrow">Built for</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                Who uses {product.name}
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {product.whoItFor.map(({ persona, description }, i) => (
                <Reveal key={persona} delay={i * 0.07}>
                  <div
                    className="p-6 rounded-xl bg-white h-full"
                    style={{ border: '1px solid var(--c-border)' }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: 'var(--c-navy-light)' }}
                    >
                      <Building2 className="w-4 h-4" style={{ color: 'var(--c-navy)' }} />
                    </div>
                    <h3 className="font-display font-semibold mb-2" style={{ color: 'var(--c-text-1)' }}>{persona}</h3>
                    <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ─────────────────────────────────────────── */}
      {product.testimonials && product.testimonials.length > 0 && (
        <section
          className="section-padding"
          style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}
        >
          <div className="container-custom">
            <Reveal className="text-center mb-12">
              <p className="eyebrow">Customer stories</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                What customers say
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {product.testimonials.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.07}>
                  <div className="p-7 rounded-xl bg-white h-full flex flex-col" style={{ border: '1px solid var(--c-border)' }}>
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: t.rating }).map((_, si) => (
                        <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="font-body italic leading-relaxed mb-6 flex-grow" style={{ color: 'var(--c-text-2)' }}>
                      "{t.content}"
                    </p>
                    <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid var(--c-border)' }}>
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center font-display font-semibold text-sm flex-shrink-0"
                        style={{ background: 'var(--c-navy-light)', color: 'var(--c-navy)' }}
                      >
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>{t.name}</p>
                        <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{t.role} · {t.company}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Technical Specifications ─────────────────────────────── */}
      {product.specifications && (
        <section className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal className="mb-10">
              <p className="eyebrow">Technical details</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] mt-1"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                Specifications
              </h2>
            </Reveal>

            <div
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid var(--c-border)' }}
            >
              {([
                { key: 'platform', label: 'Platform', Icon: Globe },
                { key: 'deployment', label: 'Deployment', Icon: Cloud },
                { key: 'users', label: 'Users', Icon: Users },
                { key: 'support', label: 'Support', Icon: Clock },
                { key: 'security', label: 'Security', Icon: Shield },
                { key: 'integration', label: 'Integrations', Icon: Settings },
              ] as const).map(({ key, label, Icon }, i) => (
                <Reveal key={key} delay={i * 0.04}>
                  <div
                    className="flex items-start gap-5 px-6 py-4"
                    style={{
                      borderBottom: i < 5 ? '1px solid var(--c-border)' : 'none',
                      background: i % 2 === 0 ? 'var(--c-surface)' : 'var(--c-surface-2)',
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'var(--c-blue-light)' }}
                    >
                      <Icon className="w-4 h-4" style={{ color: 'var(--c-blue)' }} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                      <p className="font-body text-sm font-semibold" style={{ color: 'var(--c-text-1)' }}>{label}</p>
                      <p className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{product.specifications![key]}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      {product.faq && product.faq.length > 0 && (
        <section
          className="section-padding"
          style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}
        >
          <div className="container-custom max-w-3xl mx-auto">
            <Reveal className="text-center mb-10">
              <p className="eyebrow">FAQ</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] mt-1"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                Frequently asked questions
              </h2>
            </Reveal>
            <FAQAccordion items={product.faq} />
          </div>
        </section>
      )}

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2
              className="font-display font-bold text-white mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
            >
              Ready to get started with {product.name}?
            </h2>
            <p className="font-body text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              {product.isOpenSource
                ? 'Clone the repository, deploy, and customize it for your business — production-ready from day one.'
                : 'Talk to our team about your requirements. We\'ll walk you through a live demo and scope a plan for your business.'}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ background: '#ffffff', color: 'var(--c-navy)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
              >
                {product.isOpenSource ? 'View on GitHub' : `Try ${product.name}`}
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                to={`/book-demo?queue=${productId}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.25)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.5)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              >
                Book a demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.25)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.5)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              >
                Talk to our team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
