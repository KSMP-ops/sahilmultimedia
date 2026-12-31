export type CreativeCategory =
  | "Web Design"
  | "Brand Creative"
  | "Social Media"
  | "Video & Reel"
  | "Ecommerce"
  | "Software & App"
  | "Campaign";

export interface CreativeProject {
  slug: string;
  title: string;
  clientName: string;
  category: CreativeCategory;
  summary: string;
  description: string;
  accent: "purple" | "orange" | "plum";
  tags: string[];
  deliverables: string[];
  imageUrl?: string;
  projectUrl?: string;
  featured: boolean;
  publishedDate: string;
  status?: "published" | "draft";
  createdAt?: string;
  updatedAt?: string;
}

export const creativeCategories: CreativeCategory[] = [
  "Web Design",
  "Brand Creative",
  "Social Media",
  "Video & Reel",
  "Ecommerce",
  "Software & App",
  "Campaign",
];

// Starter projects removed — all creatives and projects are managed directly from the Admin Studio backend.
export const defaultCreatives: CreativeProject[] = [];
