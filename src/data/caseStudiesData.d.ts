export interface CaseStudy {
  id: number;
  slug: string;
  title: string;
  client: string;
  industry: string;
  image: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  productSlug?: string;
  productName?: string;
  featured: boolean;
  publishedDate: string;
  lastUpdated: string;
}

export declare const caseStudiesData: CaseStudy[];
export declare const legacyCaseStudySlugs: Record<string, string>;
export declare function getCaseStudyById(id: string | number): CaseStudy | undefined;
export declare function resolveCaseStudy(param: string | undefined): CaseStudy | undefined;
export declare function getFeaturedCaseStudies(): CaseStudy[];
export declare function getCaseStudiesByIndustry(industry: string): CaseStudy[];
