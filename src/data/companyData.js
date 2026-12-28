const settings = {
  /** Company formation year (four digits, e.g. "2020"). */
  companyLaunchDate: "2020",
  currency: "₹",
  address: {
    headQuarters:
      "Undash-cop Private Limited, No. 2234, 2nd & 3rd Floor, Kamalamma Nanjappa Building, 3rd A cross, behind New bus stop, M V Extension, Hoskote, Karnataka 562114",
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
