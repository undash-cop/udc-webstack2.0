export interface Resource {
  id: number;
  slug: string;
  title: string;
  type: string;
  category: string;
  description: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  sections: { heading: string; items: string[] }[];
  sources: { name: string; url: string }[];
  fileSize: string;
  fileType: string;
  image: string;
  featured: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  count: number;
}

export interface ResourceType {
  id: string;
  name: string;
  count: number;
}

export declare const resourceData: Resource[];
export declare const legacyResourceSlugs: Record<string, string>;
export declare function buildResourceDocument(resource: Resource): string;
export declare function getResourceById(id: string | number): Resource | undefined;
export declare function resolveResource(param: string | undefined): Resource | undefined;
export declare function getFeaturedResources(): Resource[];
export declare function getResourcesByCategory(category: string): Resource[];
export declare function getResourcesByType(type: string): Resource[];
export declare function getResourceCategories(): Category[];
export declare function getResourceTypes(): ResourceType[];
