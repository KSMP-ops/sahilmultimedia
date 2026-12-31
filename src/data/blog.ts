export type BlogCategory =
  | "SEO & GEO"
  | "Web Development"
  | "Digital Marketing"
  | "Business Software"
  | "Compliance & IP";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedDate: string;
  readTime: string;
  accent: "purple" | "orange" | "plum";
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedServiceSlugs: string[];
  coverImageUrl?: string;
  status?: "published" | "draft";
  createdAt?: string;
  updatedAt?: string;
}

export const blogCategories: BlogCategory[] = [
  "SEO & GEO",
  "Web Development",
  "Digital Marketing",
  "Business Software",
  "Compliance & IP",
];

// Starter posts removed — all blog posts are managed directly from the Admin Studio backend.
export const blogPosts: BlogPost[] = [];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(currentSlug);
  const others = blogPosts.filter((post) => post.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((post) => post.category === current.category);
  const rest = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
