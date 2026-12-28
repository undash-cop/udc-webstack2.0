const settings = {
  /** Company formation year (four digits, e.g. "2020"). */
  companyLaunchDate: "2020",
  currency: "₹",
  address: {
    headQuarters:
      "Undash-cop Private Limited, No. 2234, 2nd & 3rd Floor, Kamalamma Nanjappa Building, 3rd A cross, behind New bus stop, M V Extenstion, Hoskote, Karnataka 562114",
    devOffice:
      "Undash-cop Private Limited, L5, The Hive, VR Bengaluru, Level 5, ITPL Main Rd, Devasandra Industrial Estate, Bengaluru, Karnataka 560048",
    email: "info@undash-cop.com",
    phoneno: "+91 866 015 8001",
    mapLink:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4179.970424802299!2d77.78284361482304!3d13.069905290791402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x98aa9951e31c7b55!2sUndash-cop%20Private%20Limited!5e1!3m2!1sen!2sin!4v1594057443808!5m2!1sen!2sin",
    /** Google Maps embed URL for the development office (Contact page). */
    mapLinkDevOffice:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.614679956308!2d77.69306677507691!3d12.996479187321203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae110b3c1ae257%3A0x338aab3b907ba3d6!2sThe%20Hive%20-%20Flexible%20Workspaces%2C%20VR%20Bengaluru!5e0!3m2!1sen!2sin!4v1759492998310!5m2!1sen!2sin",
    facebook: "//www.facebook.com/undashcop7",
    twitter: "//twitter.com/UndashI",
    linkedin: "//www.linkedin.com/company/undash-cop",
    instagram: "//www.instagram.com/undash_cop",
  },
  /**
   * Official alliance / partner programs.
   * Logos stored under /public/logos/alliance/ (see README if you replace assets).
   */
  officialPartnerships: [
    {
      name: "NxtGen Speedcloud",
      url: "https://speedcloud.nxtgen.com/",
      logo: "/logos/alliance/nxtgen-speedcloud.svg",
      /** Landscape wordmark — wide frame on About/Home. */
      logoFrame: "wide",
      blurb:
        "India-focused sovereign cloud (Speed Cloud AI): OpenStack & OpenShift foundations, GPU AI instances, and enterprise-scale workloads.",
    },
    {
      name: "Anthropic Claude Partner Network",
      url: "https://claude.com/partners",
      logo: "/logos/alliance/claude-apple-touch.png",
      logoFrame: "square",
      blurb:
        "Anthropic’s partner network for Claude — enterprise AI practice, certification, and services aligned with the Claude ecosystem.",
    },
  ],
  /**
   * Representative organizations we serve (non-exhaustive).
   */
  notableClients: [
    {
      name: "Fruition V Technologies",
      url: "https://fvtechnos.com/",
      logo: "/logos/alliance/fruition-v-technologies.jpg",
      logoFrame: "square",
      blurb:
        "IT recruitment and talent consulting — permanent and contract staffing, payroll, and placement, based in Bangalore.",
    },
    {
      name: "Hiring Journey",
      url: "https://hiringjourney.com/",
      logo: "/logos/alliance/hiring-journey-primary.svg",
      logoFrame: "square",
      blurb:
        "AI-powered career platform for India: resume optimization, smart job discovery, interview prep, and application tracking (Hiring Journey LLC).",
    },
  ],
  features: [
    {
      title: "Content and analytics for global organisations",
      description:
        "Copywriting, content translation, SEO, and analytics—backed by engineering rigor.",
    },
    {
      title: "IT, hardware, and networking support",
      description:
        "Network design, repair, and installation of servers, routers, firewalls, switches, and printers.",
    },
    {
      title: "Product engineering advisory",
      description:
        "End-to-end product engineering—consulting, UI design, development, testing, and deployment.",
    },
    {
      title: "Financial and operations tools for organisations",
      description:
        "Finance management, employee CRM, ATS, and related tools built for growing teams.",
    },
    {
      title: "E-Commerce platform solutions",
      description:
        "E-Commerce platforms for selling, buying, and product catalogue operations.",
    },
    {
      title: "UI/UX and software solutions",
      description:
        "Web design and interactive UI with strong performance and integration capabilities.",
    },
  ],
  descriptorTag:
    "Proven delivery. AI is a core capability across our products—used in production to improve reliability, speed, and outcomes. Established. Reliable. Built for startups, growing businesses, and founders.",
  benefits: [
    {
      title: "High performance",
      description: "Tools built for fast response and reliability.",
    },
    {
      title: "Transparent pricing",
      description: "Clear, competitive pricing for teams and founders.",
    },
    {
      title: "On-time delivery",
      description: "Consistent delivery timelines without compromise.",
    },
  ],
  products: [
    {
      name: "Fotralife",
      tagline: "India's community for riders, trekkers, and explorers.",
      description:
        "Fotralife brings together outdoor enthusiasts for bike rides, treks, and events across India, from the Western Ghats to the Himalayas. Events suit every experience level and come with experienced guides, safety equipment, and planned itineraries. Members can browse events, connect through community profiles, read the blog, and shop for adventure gear.",
      photo: "/logos/fotralife.png",
      link: "//fotralife.com",
      launchDate: "2025-03-15",
      industrySegment: "travel",
      features: [
        "Bike Rides, Treks & Outdoor Events",
        "Events for All Experience Levels",
        "Experienced Guides & Safety Equipment",
        "Planned Event Itineraries",
        "Community Member Profiles",
        "Adventure Gear Shop",
        "Travel Blog",
        "Event Newsletter & WhatsApp Chat"
      ],
      benefits: [
        "Find Your Next Ride or Trek",
        "Meet Fellow Adventurers",
        "Explore Outdoors Safely",
        "Discover Landscapes Across India",
        "Gear Up in One Place",
        "Stay Updated on Upcoming Events"
      ]
    },
    {
      name: "Game Of Coders",
      tagline: "Real-time AI assistance for technical interviews",
      description:
        "Game Of Coders uses AI in production to assist during technical interviews. Screenshot analysis, real-time transcription, and automatic question detection improve speed and consistency. Dual audio capture and a stealth overlay work during screen sharing. Available for Mac, Windows, and Linux.",
      photo: "/logos/game-of-coders.svg",
      link: "https://gameofcoders.app/",
      launchDate: "2025-10-20",
      industrySegment: "hr-tech",
      features: [
        "Screenshot + AI Analysis",
        "Real-Time Audio Interview Assistant",
        "Dual Audio Capture",
        "Automatic Question Detection",
        "Auto-Scroll Typing Sync",
        "Stealth Overlay Mode",
        "Screen Sharing Compatible",
        "Cross-Platform Support (Mac, Windows, Linux)"
      ],
      benefits: [
        "Ace Technical Interviews",
        "Real-time AI assistance",
        "Private & Undetectable",
        "Works During Screen Sharing",
        "Real-Time Assistance",
        "Complete Privacy"
      ]
    },
    {
      name: "Aurum Signal",
      tagline: "The Rising Voice of Intelligent Communication.",
      description:
        "Aurum Signal uses AI in production for content and engagement. Customer communication in 20+ Indian languages via WhatsApp, email, and social media—AI generates and adapts content to improve response quality and consistency. Automated workflows and analytics support reliability and scale.",
      photo: "/logos/aurum-signal.png",
      link: "//aurumsignal.undash-cop.com",
      launchDate: "2025-12-05",
      industrySegment: "marketing-automation",
      features: [
        "AI Content Generation",
        "WhatsApp Automation",
        "Email Automation",
        "Social Media Management",
        "Multi-language Support (20+ Indian languages)",
        "Analytics Dashboard",
        "Template Library",
        "API Integration"
      ],
      benefits: [
        "Reach Wider Audience",
        "Automated Customer Communication",
        "Multi-language Support",
        "Improved Engagement Rates",
        "Time-Saving Automation",
        "Scalable Marketing Solutions"
      ]
    },
    {
      name: "EUP Suite 2.0",
      tagline: "The company OS for Indian Pvt Ltd startups.",
      description:
        "EUP Suite is a company operating system for small Indian Private Limited teams. It brings tasks, project boards, and timesheets together with leads, a light CRM, GST invoicing, and hiring in one workspace. India-ready defaults include a GSTIN company profile, INR pricing, HSN/SAC tax breakdowns, and WhatsApp-friendly follow-ups, with an AI daily brief on top.",
      photo: "/logos/eup-suite.png",
      logoFrame: "wide",
      logoTransparent: true,
      link: "//eup.undash-cop.com",
      launchDate: "2019-09-18",
      industrySegment: "hr-finance",
      features: [
        "Tasks, Project Boards & Timesheets",
        "Forms, Leads & Light CRM",
        "GST Invoices with HSN/SAC & Tax Breakup",
        "Lean Applicant Tracking System (ATS)",
        "AI Daily Brief & Drafts",
        "WhatsApp-friendly Follow-ups",
        "Scheduling Links & Marketing Lists",
        "CA-ready Exports"
      ],
      benefits: [
        "One Workspace for the Whole Company",
        "GST-ready Billing from Day One",
        "Timesheets That Feed Invoices",
        "Fewer Missed Follow-ups",
        "Affordable INR Pricing",
        "Privacy Controls for People Data"
      ]
    },
    {
      name: "Undash Studio",
      tagline: "Ideas to live sites in one conversation",
      description:
        "Premium AI website builder for Indian businesses. Describe in chat, refine visually, go live on Undash hosting — we handle the rest.",
      photo: "/logos/undash-cop-studio.png",
      link: "https://studio.undash-cop.com",
      launchDate: "2020-01-12",
      industrySegment: "web-tools",
      features: [
        "Chat to Build — natural language in, structured site out",
        "Visual Editor — click-to-edit sections, colors, and copy",
        "Live Preview — sandboxed iframe updates as you iterate",
        "Fair Credits — pay for AI generations only; visual edits are free",
        "You Own the Code — export React + Tailwind, no lock-in",
        "Mobile Ready — every generation is responsive by default",
        "One-Click Deploy — publish to a live URL on Undash hosting",
        "INR Pricing — Razorpay credits; 10 credits on signup, no card required"
      ],
      benefits: [
        "Under 60s AI preview from your first prompt",
        "Hybrid workflow — chat first, polish visually, ship when ready",
        "From prompt to published — built for Indian agencies",
        "Export clean files to GitHub anytime",
        "Visual edits and spec saves do not consume credits",
        "Premium feel — not a toy template shop"
      ]
    },
    {
      name: "Serviso",
      tagline: "Smart Invoicing. Seamless Billing. Instant Receipts.",
      description:
        "Serviso is a feature-rich invoicing and acknowledgment generation software tailored for service centers and micro-sales companies. It streamlines billing operations with automated invoice creation, real-time payment tracking, and instant digital receipt generation. Serviso offers robust customer management tools, multi-currency and tax support, and customizable invoice templates to match your brand. Its comprehensive reporting suite delivers actionable insights on sales, payments, and outstanding balances, while built-in payment reminders help ensure timely collections. The intuitive, user-friendly interface enables even non-technical users to efficiently manage billing, track customer histories, and maintain professional documentation—all securely stored in the cloud for easy access anytime, anywhere.",
      photo: "/logos/serviso.svg",
      link: "//serviso.undash-cop.com",
      launchDate: "2021-02-03",
      industrySegment: "billing-ops",
      features: [
        "Automated Invoice Generation",
        "Customer Database Management",
        "Payment Tracking & Reminders",
        "Tax Calculation & Compliance",
        "Multi-Currency Support",
        "Digital Receipt Generation",
        "Comprehensive Reporting",
        "Cloud-Based Storage"
      ],
      benefits: [
        "Streamlined Billing Process",
        "Improved Cash Flow Management",
        "Reduced Manual Errors",
        "Professional Documentation",
        "Time-Saving Automation",
        "Better Customer Relations"
      ]
    },
    {
      name: "Futuro Expenses",
      tagline: "Expense Tracker & Personal Finance App for India",
      description:
        "Futuro Expenses is a feature-rich personal finance and expense tracking app for India. Real-time tracking in INR, smart budgets, GST-ready exports, and powerful analytics. Built for the Indian market with INR-first design, GST invoices, Indian tax reports, UPI and local payment support. Compliant with RBI, DPDPA 2023 and the IT Act. Bank-grade 256-bit encryption with data stored in India. Join 50K+ users—start free, no credit card required.",
      photo: "/logos/future-expenses.png",
      link: "https://futuro.undash-cop.com",
      launchDate: "2022-07-11",
      industrySegment: "fintech",
      features: [
        "Real-time Expense Tracking in INR",
        "GST-Ready Reports & Tax Exports",
        "Smart Budgets & AI Categorization",
        "UPI & Local Payment Support",
        "Indian Tax Reports & Compliance",
        "Data Stored in India (RBI, DPDPA, IT Act)",
        "Bank-Grade 256-bit Encryption",
        "Multi-Device Sync & Analytics"
      ],
      benefits: [
        "Built for India—INR-first, No Hidden Fees",
        "50K+ Active Users, 4.9★ Rating",
        "GST-Ready & Tax-Compliant Exports",
        "Transparent Pricing in ₹, Cancel Anytime",
        "Secure—No Sharing with Third Parties",
        "Expense Management & Financial Insights"
      ]
    },
    {
      name: "YRB Services",
      tagline: "Complete Service Management. Maximum Efficiency.",
      description:
        "YRB Services is Undash-cop's IT hardware service-management software for repair shops and service centers — work orders, technician dispatch, parts inventory, and billing in one platform. It is built for multi-bay hardware service businesses.",
      photo: "/logos/yrb-services.png",
      launchDate: "2019-05-18",
      industrySegment: "field-services",
      features: [
        "Work Order Management System",
        "Technician Scheduling & Dispatch",
        "Parts & Inventory Tracking",
        "Customer Communication Portal",
        "Service History & Documentation",
        "Warranty Management",
        "Performance Analytics",
        "Mobile Technician App"
      ],
      benefits: [
        "Improved Service Efficiency",
        "Enhanced Customer Satisfaction",
        "Better Resource Utilization",
        "Reduced Administrative Overhead",
        "Comprehensive Service Records",
        "Scalable Business Operations"
      ]
    },
    {
      name: "RecruitAI",
      tagline: "Hire smarter with AI built for Indian teams.",
      description:
        "RecruitAI uses AI to parse resumes, rank candidates against role requirements, and schedule interviews. It is built for Indian hiring teams, with INR pricing, GST invoicing, Hindi support, and integrations with local job boards and applicant tracking systems.",
      photo: "/logos/recruitai.png",
      link: "//recruitai.undash-cop.com",
      launchDate: "2024-02-15",
      industrySegment: "hr-tech",
      features: [
        "AI Resume Parsing (PDF, DOCX, TXT)",
        "AI Hiring Assistant with Hindi Support",
        "Indian Job Board Integration",
        "Intelligent Candidate Matching",
        "ATS Integration",
        "Interview Scheduling & Coordination",
        "Candidate Ranking & Scoring",
        "Analytics & Reporting Dashboard"
      ],
      benefits: [
        "Dramatically Reduced Time-to-Hire",
        "Improved Candidate Quality",
        "Cost-Effective Recruitment",
        "Scalable Hiring Operations",
        "Reduced Manual Workload",
        "Data-Driven Hiring Decisions"
      ]
    },
    {
      name: "My Macros",
      tagline: "Your Personal Health & Fitness Companion (Beta)",
      description:
        "My Macros uses AI for nutrition and fitness guidance. Nutrition tracking, personalized goals, and meal suggestions are driven by models trained on health data—improving consistency and outcomes. Macro and micronutrient tracking, real-time sync, offline support, and privacy-first design. Currently in beta.",
      photo: "/logos/my-macros.svg",
      link: "https://noobstoday.netlify.app/",
      launchDate: "2025-09-02",
      industrySegment: "health-tech",
      features: [
        "Health guidance with AI",
        "Smart Diet & Macro Tracking",
        "Personalized Fitness Goals",
        "Food recognition with AI",
        "Macro & Micronutrient Tracking",
        "Progress & Goal Tracking",
        "Community & Support",
        "Real-Time Sync & Offline Support"
      ],
      benefits: [
        "Improve Your Health Tracking",
        "Personalized Nutrition Advice",
        "Achieve Fitness Goals",
        "Data-Driven Insights",
        "Privacy-First Design",
        "Cross-Platform Access"
      ]
    },
    {
      name: "Metrics Billing Platform",
      tagline: "Multi-Tenant, Usage-Based Billing (Open Source)",
      description:
        "Metrics Billing Platform is an open-source, production-ready multi-tenant usage-based billing platform with enterprise-grade security and reliability. Designed for India-first payments using Razorpay, it uses Cloudflare Workers for ingestion and APIs, Cloudflare D1 for hot event storage, and Amazon RDS (Postgres) as the financial source of truth. Features include usage-based billing, monthly invoice generation, Razorpay integration with webhook reconciliation, high-throughput idempotent event ingestion, invoice PDF generation, email notifications, refund handling, usage dashboards, multi-currency support, and usage alerts. Fully open source on GitHub—clone, deploy, and customize for your business.",
      photo: "/logos/metrics-billing-platform.svg",
      link: "https://github.com/undash-cop/metrics-billable-platform",
      launchDate: "2026-01-10",
      industrySegment: "finops",
      features: [
        "Multi-Tenant Architecture",
        "Usage-Based Billing",
        "Razorpay Integration (India)",
        "Monthly Invoice Generation",
        "Event Ingestion (D1 + RDS)",
        "Invoice PDF & Email Notifications",
        "Refund Handling & Usage Dashboards",
        "Multi-Currency & Usage Alerts"
      ],
      benefits: [
        "Enterprise-Grade Security",
        "Production-Ready & Cost-Effective",
        "Full Audit Trail & Observability",
        "Open Source on GitHub",
        "Cloud-Native (Workers, D1, RDS)",
        "Customizable & Self-Hosted"
      ]
    },
  ],
  members: [
    {
      name: "Suman KN",
      title: "Founder | Chief Executive Officer",
      about:
        "I started Undash-cop to build software that helps startups and founders ship faster. We focus on engineering-first delivery and products where AI is built in for reliability and outcomes. Outside work, I race and pursue motorsport.",
      photo: "https://drive.google.com/thumbnail?id=1UmzllytJ3x5RRhgawS53AEntf-uXe68Y",
      website: "https://sumankn.undash-cop.com",
      linkedin: "https://www.linkedin.com/in/suman-kn",
      instagram: "https://www.instagram.com/suman_kn_racer",
      twitter: "https://twitter.com/suman_kn",
      facebook: "https://www.facebook.com/suman.kn.585",
    },
    {
      name: "Yashwanth H R",
      title: "Co-Founder | Chief Operating Officer",
      about:
        "Co-founder with deep experience in operations and resource management. Eight years in sourcing and team coordination.",
      photo:
        "https://drive.google.com/thumbnail?id=1W1ARN1r2w0xlH-vA0B04mhlUkDJ3LlIz",
      website: "",
      linkedin: "https://www.linkedin.com/in/yashwanth-hr-naidu-b6a4b4149",
      instagram: "https://www.instagram.com/yashwanth_hr_naidu",
      twitter: "https://twitter.com/hrnaidu",
      facebook: "https://www.facebook.com/yashwanth.naidu.587",
    },
    {
      name: "Mohammed Nawaz A",
      title: "Co-Founder | Chief Financial Officer",
      about:
        "Co-founder with over nine years in finance and operations, focused on running lean and scaling efficiently.",
      photo:
        "https://drive.google.com/thumbnail?id=1Ox51HTawBCKXSQprsm-Tfd_Vt992KzVx",
      website: "",
      linkedin: "https://www.linkedin.com/in/nawaz-a",
      instagram: "https://www.instagram.com/nawazf37",
      twitter: "",
      facebook: "https://www.facebook.com/mohammed.nawaz.921677",
    },
    {
      name: "Karthik",
      title: "Chief Technology Officer",
      about:
        "Leads technology strategy and engineering. Focused on stable, scalable systems and products where AI is a core capability.",
      photo: "https://drive.google.com/thumbnail?id=1Yc3h-zx7RVFckE-eRgQkZOoet7nv6_zS",
      website: "",
      linkedin: "https://www.linkedin.com/in/karthik-r-352600103",
      instagram: "https://www.instagram.com/karthikhr7",
      twitter: "https://twitter.com/karthikbdb",
      facebook: "https://www.facebook.com/karthik.bdb",
    },
    {
      name: "Purushottam Gour",
      title: "Chief Product Officer",
      about:
        "Product management and roadmap. Ensures our products stay aligned with customer needs and engineering capacity.",
      photo:
        "https://drive.google.com/thumbnail?id=1XNO92CHpgnSGwM38hzYOfOUKhGREeuLq",
      website: "",
      linkedin: "https://www.linkedin.com/in/purushottam-gour-2a96ab148",
      instagram: "https://www.instagram.com/purushottam.gour/",
      twitter: "",
      facebook: "https://www.facebook.com/prince.gour.50",
    },
  ],
};

export default settings;
