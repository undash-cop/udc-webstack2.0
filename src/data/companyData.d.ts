export interface CompanyData {
  /** Launch year `YYYY` (shown on About / stats; optionally used as calendar year for tenure). */
  companyLaunchDate: string;
  currency: string;
  revenue: {
    totalInvest: string;
    yearlyRevenue: string;
    growthRatio: string;
  };
  address: {
    headQuarters: string;
    devOffice: string;
    email: string;
    phoneno: string;
    mapLink: string;
    mapLinkDevOffice: string;
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
  };
  officialPartnerships?: Array<{
    name: string;
    url?: string;
    logo?: string;
    /** `square` = even box; `wide` = landscape wordmark (e.g. Speedcloud). Default wide. */
    logoFrame?: 'square' | 'wide';
    /** Short line for About page (from public positioning / partner site). */
    blurb?: string;
  }>;
  notableClients?: Array<{
    name: string;
    url?: string;
    logo?: string;
    logoFrame?: 'square' | 'wide';
    blurb?: string;
  }>;
  features: Array<{
    title: string;
    description: string;
  }>;
  descriptorTag: string;
  benefits: Array<{
    title: string;
    description: string;
  }>;
  pricing: Array<{
    title: string;
    priceMonthly: string;
    priceAnnualy: string;
    recommended: boolean;
    icon: string;
    discount: string;
  }>;
  reviews: Array<{
    name: string;
    designation: string;
    comment: string;
    company: string;
    photo: string;
  }>;
  blogs: Array<{
    author: string;
    date: string;
    photo: string;
    title: string;
    description: string;
    link: string;
  }>;
  clients: Array<{
    name: string;
    logo: string;
  }>;
  products: Array<{
    name: string;
    tagline?: string;
    description: string;
    photo: string;
    /** `wide` = landscape wordmark (e.g. EUP Suite); default square icon frame. */
    logoFrame?: 'square' | 'wide';
    /** PNG/SVG with alpha — skip boxed logo chrome on product pages. */
    logoTransparent?: boolean;
    link: string;
    features?: string[];
    benefits?: string[];
  }>;
  hs_form_contact: {
    portalId: string;
    contactFormId: string;
    jobFormId: string;
  };
  members: Array<{
    name: string;
    title: string;
    about: string;
    photo: string;
    website: string;
    linkedin: string;
    instagram: string;
    twitter: string;
    facebook: string;
  }>;
}

declare const companyData: CompanyData;
export default companyData;
