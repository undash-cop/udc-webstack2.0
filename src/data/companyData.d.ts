export interface CompanyData {
  /** Launch year `YYYY` (shown on About / stats; optionally used as calendar year for tenure). */
  companyLaunchDate: string;
  currency: string;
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
  products: Array<{
    name: string;
    tagline?: string;
    description: string;
    photo: string;
    /** `wide` = landscape wordmark (e.g. EUP Suite); default square icon frame. */
    logoFrame?: 'square' | 'wide';
    /** PNG/SVG with alpha — skip boxed logo chrome on product pages. */
    logoTransparent?: boolean;
    /** External product site. Omit when there is no public site to link to. */
    link?: string;
    launchDate?: string;
    industrySegment?: string;
    features?: string[];
    benefits?: string[];
  }>;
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
