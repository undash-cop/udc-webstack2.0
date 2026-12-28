export interface EditorialPost {
  title: string;
  legacyTitle?: string;
  category: string;
  excerpt: string;
  image: string;
  featured: boolean;
  html: string;
  sources: { name: string; url: string }[];
}
export declare const editorialPosts: EditorialPost[];
export declare const midYearProductPosts: (EditorialPost & { publishedDate: string })[];
export declare const incidentPosts2026: (EditorialPost & { publishedDate: string })[];
