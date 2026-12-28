export type ProductStatus = 'live' | 'pre-launch' | 'open-source';
export type ProductFilterTag = 'Business' | 'Finance' | 'AI' | 'Open Source';

export interface ProductSpecifications {
  platform: string;
  deployment: string;
  users: string;
  support: string;
  security: string;
  integration: string;
}

export interface Product {
  slug: string;
  name: string;
  status: ProductStatus;
  productionStatus: 'production' | 'stable' | 'evolving';
  category: string;
  filterTag: ProductFilterTag;
  isAIPowered: boolean;
  isOpenSource: boolean;
  tagline: string;
  description: string;
  longDescription: string;
  photo: string;
  /** `wide` = landscape wordmark (e.g. EUP Suite); default square icon frame. */
  logoFrame?: 'square' | 'wide';
  /** PNG/SVG with alpha — skip boxed logo chrome on product pages. */
  logoTransparent?: boolean;
  /** External product site. Omitted when there is no public site to link to. */
  link?: string;
  launchDate?: string;
  plannedLaunchYear?: number;
  industrySegment: string;
  pricing: string;
  bookingQueue: string;
  highlights: string[];
  features: string[];
  benefits: string[];
  capabilities: Array<{ icon: string; title: string; description: string }>;
  whoItFor: Array<{ persona: string; description: string }>;
  specifications: ProductSpecifications;
  faq: Array<{ question: string; answer: string }>;
  legacySlugs?: string[];
}

export const productStatuses: Record<ProductStatus, string>;
export const products: Product[];
export const aiProducts: Product[];
export const launchedProducts: Product[];
export const legacyProductSlugs: Record<string, string>;
export function hasFreeStart(product: Product): boolean;
export function resolveProduct(param: string | undefined): Product | undefined;
