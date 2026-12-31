import fs from "fs/promises";
import path from "path";
import {
  blogCategories,
  blogPosts as defaultBlogPosts,
  type BlogCategory,
  type BlogPost,
  type BlogSection,
} from "../data/blog";
import {
  creativeCategories,
  defaultCreatives,
  type CreativeCategory,
  type CreativeProject,
} from "../data/projects";
import { getDatabase } from "./mongodb";

const LOCAL_STORE_PATH = path.join(process.cwd(), "data", "cms-store.json");
const ALLOWED_ACCENTS = new Set(["purple", "orange", "plum"]);
const ALLOWED_IMAGE_DATA_PREFIXES = [
  "data:image/png;base64,",
  "data:image/jpeg;base64,",
  "data:image/jpg;base64,",
  "data:image/webp;base64,",
  "data:image/gif;base64,",
];
const MAX_IMAGE_DATA_LENGTH = 3_000_000; // ~2.2 MB binary image in base64

interface LocalCmsStore {
  blogs: BlogPost[];
  creatives: CreativeProject[];
  deletedBlogSlugs: string[];
  deletedCreativeSlugs: string[];
}

export interface StoredEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export type StorageBackend = "mongodb" | "local_file";

export function getStorageBackend(): StorageBackend {
  return process.env.MONGODB_URI?.trim() ? "mongodb" : "local_file";
}

function getBlogCollectionName(): string {
  return process.env.MONGODB_BLOG_COLLECTION?.trim() || "blog_posts";
}

function getCreativeCollectionName(): string {
  return process.env.MONGODB_CREATIVES_COLLECTION?.trim() || "creatives";
}

function getTombstoneCollectionName(): string {
  return process.env.MONGODB_TOMBSTONE_COLLECTION?.trim() || "cms_tombstones";
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 100;
}

export function sanitizeUrl(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function sanitizeImageUrl(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;

  const isAllowedDataUri = ALLOWED_IMAGE_DATA_PREFIXES.some((prefix) =>
    trimmed.toLowerCase().startsWith(prefix)
  );
  if (isAllowedDataUri) {
    if (trimmed.length > MAX_IMAGE_DATA_LENGTH) {
      throw new Error("Image file is too large (max ~2 MB).");
    }
    return trimmed;
  }

  return sanitizeUrl(trimmed);
}

function cleanText(raw: unknown, maxLen: number): string {
  return typeof raw === "string" ? raw.trim().slice(0, maxLen) : "";
}

function cleanStringArray(raw: unknown, maxItems = 12, maxLen = 200): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => cleanText(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function normalizeAccent(raw: unknown): "purple" | "orange" | "plum" {
  const value = typeof raw === "string" ? raw.trim().toLowerCase() : "purple";
  return ALLOWED_ACCENTS.has(value)
    ? (value as "purple" | "orange" | "plum")
    : "purple";
}

export function normalizeBlogCategory(raw: unknown): BlogCategory {
  const value = typeof raw === "string" ? raw.trim() : "";
  return (blogCategories.includes(value as BlogCategory)
    ? value
    : "Digital Marketing") as BlogCategory;
}

export function normalizeCreativeCategory(raw: unknown): CreativeCategory {
  const value = typeof raw === "string" ? raw.trim() : "";
  return (creativeCategories.includes(value as CreativeCategory)
    ? value
    : "Brand Creative") as CreativeCategory;
}

export function formatTodayLabel(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function validateBlogInput(raw: Record<string, unknown>, existingSlug?: string): BlogPost {
  const title = cleanText(raw.title, 180);
  if (title.length < 4) {
    throw new Error("Blog title must be at least 4 characters.");
  }

  const candidateSlug = existingSlug || slugify(cleanText(raw.slug, 100) || title);
  if (!isValidSlug(candidateSlug)) {
    throw new Error("Please provide a valid URL slug (letters, numbers, hyphens).");
  }

  const excerpt = cleanText(raw.excerpt, 420);
  if (excerpt.length < 10) {
    throw new Error("Please add a short excerpt (at least 10 characters).");
  }

  const rawSections = Array.isArray(raw.sections) ? raw.sections : [];
  const sections: BlogSection[] = rawSections
    .map((entry) => {
      const obj = (entry || {}) as Record<string, unknown>;
      const heading = cleanText(obj.heading, 160);
      const paragraphs = cleanStringArray(obj.paragraphs, 10, 2500);
      const bullets = cleanStringArray(obj.bullets, 15, 400);
      if (!heading && paragraphs.length === 0 && bullets.length === 0) {
        return null;
      }
      return {
        heading: heading || "Details",
        paragraphs,
        ...(bullets.length > 0 ? { bullets } : {}),
      };
    })
    .filter((section): section is BlogSection => section !== null)
    .slice(0, 12);

  if (sections.length === 0) {
    throw new Error("Add at least one content section with a paragraph or bullet.");
  }

  const now = new Date().toISOString();
  const status = raw.status === "draft" ? "draft" : "published";
  const coverImageUrl = sanitizeImageUrl(raw.coverImageUrl);

  return {
    slug: candidateSlug,
    title,
    excerpt,
    category: normalizeBlogCategory(raw.category),
    publishedDate: cleanText(raw.publishedDate, 40) || formatTodayLabel(),
    readTime: cleanText(raw.readTime, 30) || "4 min read",
    accent: normalizeAccent(raw.accent),
    tags: cleanStringArray(raw.tags, 8, 40),
    keyTakeaways: cleanStringArray(raw.keyTakeaways, 8, 320),
    sections,
    relatedServiceSlugs: cleanStringArray(raw.relatedServiceSlugs, 6, 80),
    ...(coverImageUrl ? { coverImageUrl } : {}),
    status,
    createdAt: cleanText(raw.createdAt, 60) || now,
    updatedAt: now,
  };
}

export function validateCreativeInput(
  raw: Record<string, unknown>,
  existingSlug?: string
): CreativeProject {
  const title = cleanText(raw.title, 160);
  if (title.length < 3) {
    throw new Error("Creative/project title must be at least 3 characters.");
  }

  const clientName = cleanText(raw.clientName, 140) || title;
  const candidateSlug = existingSlug || slugify(cleanText(raw.slug, 100) || title);
  if (!isValidSlug(candidateSlug)) {
    throw new Error("Please provide a valid URL slug (letters, numbers, hyphens).");
  }

  const summary = cleanText(raw.summary, 360);
  if (summary.length < 10) {
    throw new Error("Please add a short summary (at least 10 characters).");
  }

  const description = cleanText(raw.description, 2500) || summary;
  const imageUrl = sanitizeImageUrl(raw.imageUrl);
  const projectUrl = sanitizeUrl(raw.projectUrl);
  const now = new Date().toISOString();
  const status = raw.status === "draft" ? "draft" : "published";

  return {
    slug: candidateSlug,
    title,
    clientName,
    category: normalizeCreativeCategory(raw.category),
    summary,
    description,
    accent: normalizeAccent(raw.accent),
    tags: cleanStringArray(raw.tags, 8, 40),
    deliverables: cleanStringArray(raw.deliverables, 10, 160),
    ...(imageUrl ? { imageUrl } : {}),
    ...(projectUrl ? { projectUrl } : {}),
    featured: Boolean(raw.featured),
    publishedDate: cleanText(raw.publishedDate, 40) || formatTodayLabel(),
    status,
    createdAt: cleanText(raw.createdAt, 60) || now,
    updatedAt: now,
  };
}

async function readLocalStore(): Promise<LocalCmsStore> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalCmsStore>;
    return {
      blogs: Array.isArray(parsed.blogs) ? parsed.blogs : [],
      creatives: Array.isArray(parsed.creatives) ? parsed.creatives : [],
      deletedBlogSlugs: Array.isArray(parsed.deletedBlogSlugs)
        ? parsed.deletedBlogSlugs
        : [],
      deletedCreativeSlugs: Array.isArray(parsed.deletedCreativeSlugs)
        ? parsed.deletedCreativeSlugs
        : [],
    };
  } catch {
    return {
      blogs: [],
      creatives: [],
      deletedBlogSlugs: [],
      deletedCreativeSlugs: [],
    };
  }
}

async function writeLocalStore(store: LocalCmsStore): Promise<void> {
  if (process.env.VERCEL) {
    throw new Error(
      "MONGODB_URI is required to save content on Vercel deployments."
    );
  }
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

function mergeWithDefaults<T extends { slug: string; status?: "published" | "draft"; createdAt?: string }>(
  stored: T[],
  defaults: T[],
  deletedSlugs: Set<string>
): T[] {
  const bySlug = new Map<string, T>();
  for (const item of stored) {
    if (!deletedSlugs.has(item.slug)) {
      bySlug.set(item.slug, { status: "published", ...item });
    }
  }
  for (const item of defaults) {
    if (!bySlug.has(item.slug) && !deletedSlugs.has(item.slug)) {
      bySlug.set(item.slug, { status: "published", ...item });
    }
  }
  return Array.from(bySlug.values());
}

export async function listBlogPosts(options?: {
  includeDrafts?: boolean;
}): Promise<BlogPost[]> {
  const includeDrafts = Boolean(options?.includeDrafts);
  let merged: BlogPost[];

  if (getStorageBackend() === "mongodb") {
    try {
      const db = await getDatabase();
      const [docs, tombstones] = await Promise.all([
        db
          .collection<BlogPost>(getBlogCollectionName())
          .find({}, { projection: { _id: 0 } })
          .sort({ updatedAt: -1, createdAt: -1 })
          .toArray(),
        db
          .collection<{ kind: string; slug: string }>(getTombstoneCollectionName())
          .find({ kind: "blog" }, { projection: { _id: 0, slug: 1 } })
          .toArray(),
      ]);
      const deletedSet = new Set(tombstones.map((t) => t.slug));
      merged = mergeWithDefaults(docs, defaultBlogPosts, deletedSet);
    } catch (error) {
      console.error("MongoDB blog read failed, using starter posts:", error);
      merged = defaultBlogPosts.map((p) => ({ status: "published", ...p }));
    }
  } else {
    const store = await readLocalStore();
    const deletedSet = new Set(store.deletedBlogSlugs);
    merged = mergeWithDefaults(store.blogs, defaultBlogPosts, deletedSet);
  }

  return includeDrafts
    ? merged
    : merged.filter((post) => (post.status ?? "published") === "published");
}

export async function getBlogPost(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<BlogPost | undefined> {
  const posts = await listBlogPosts(options);
  return posts.find((post) => post.slug === slug);
}

export async function saveBlogPost(post: BlogPost): Promise<BlogPost> {
  if (getStorageBackend() === "mongodb") {
    const db = await getDatabase();
    await db
      .collection<BlogPost>(getBlogCollectionName())
      .updateOne({ slug: post.slug }, { $set: post }, { upsert: true });
    await db
      .collection<{ kind: string; slug: string }>(getTombstoneCollectionName())
      .deleteOne({ kind: "blog", slug: post.slug });
    return post;
  }

  const store = await readLocalStore();
  store.deletedBlogSlugs = store.deletedBlogSlugs.filter((s) => s !== post.slug);
  const idx = store.blogs.findIndex((b) => b.slug === post.slug);
  if (idx >= 0) {
    store.blogs[idx] = post;
  } else {
    store.blogs.unshift(post);
  }
  await writeLocalStore(store);
  return post;
}

export async function deleteBlogPost(slug: string): Promise<void> {
  if (getStorageBackend() === "mongodb") {
    const db = await getDatabase();
    await db.collection(getBlogCollectionName()).deleteOne({ slug });
    await db
      .collection<{ kind: string; slug: string }>(getTombstoneCollectionName())
      .updateOne(
        { kind: "blog", slug },
        { $set: { kind: "blog", slug } },
        { upsert: true }
      );
    return;
  }

  const store = await readLocalStore();
  store.blogs = store.blogs.filter((b) => b.slug !== slug);
  if (!store.deletedBlogSlugs.includes(slug)) {
    store.deletedBlogSlugs.push(slug);
  }
  await writeLocalStore(store);
}

export async function listCreatives(options?: {
  includeDrafts?: boolean;
}): Promise<CreativeProject[]> {
  const includeDrafts = Boolean(options?.includeDrafts);
  let merged: CreativeProject[];

  if (getStorageBackend() === "mongodb") {
    try {
      const db = await getDatabase();
      const [docs, tombstones] = await Promise.all([
        db
          .collection<CreativeProject>(getCreativeCollectionName())
          .find({}, { projection: { _id: 0 } })
          .sort({ featured: -1, updatedAt: -1, createdAt: -1 })
          .toArray(),
        db
          .collection<{ kind: string; slug: string }>(getTombstoneCollectionName())
          .find({ kind: "creative" }, { projection: { _id: 0, slug: 1 } })
          .toArray(),
      ]);
      const deletedSet = new Set(tombstones.map((t) => t.slug));
      merged = mergeWithDefaults(docs, defaultCreatives, deletedSet);
    } catch (error) {
      console.error("MongoDB creatives read failed, using starter items:", error);
      merged = defaultCreatives.map((c) => ({ status: "published", ...c }));
    }
  } else {
    const store = await readLocalStore();
    const deletedSet = new Set(store.deletedCreativeSlugs);
    merged = mergeWithDefaults(store.creatives, defaultCreatives, deletedSet);
  }

  const filtered = includeDrafts
    ? merged
    : merged.filter((item) => (item.status ?? "published") === "published");

  return filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
}

export async function getCreativeBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<CreativeProject | undefined> {
  const items = await listCreatives(options);
  return items.find((item) => item.slug === slug);
}

export async function saveCreative(creative: CreativeProject): Promise<CreativeProject> {
  if (getStorageBackend() === "mongodb") {
    const db = await getDatabase();
    await db
      .collection<CreativeProject>(getCreativeCollectionName())
      .updateOne({ slug: creative.slug }, { $set: creative }, { upsert: true });
    await db
      .collection<{ kind: string; slug: string }>(getTombstoneCollectionName())
      .deleteOne({ kind: "creative", slug: creative.slug });
    return creative;
  }

  const store = await readLocalStore();
  store.deletedCreativeSlugs = store.deletedCreativeSlugs.filter(
    (s) => s !== creative.slug
  );
  const idx = store.creatives.findIndex((c) => c.slug === creative.slug);
  if (idx >= 0) {
    store.creatives[idx] = creative;
  } else {
    store.creatives.unshift(creative);
  }
  await writeLocalStore(store);
  return creative;
}

export async function deleteCreative(slug: string): Promise<void> {
  if (getStorageBackend() === "mongodb") {
    const db = await getDatabase();
    await db.collection(getCreativeCollectionName()).deleteOne({ slug });
    await db
      .collection<{ kind: string; slug: string }>(getTombstoneCollectionName())
      .updateOne(
        { kind: "creative", slug },
        { $set: { kind: "creative", slug } },
        { upsert: true }
      );
    return;
  }

  const store = await readLocalStore();
  store.creatives = store.creatives.filter((c) => c.slug !== slug);
  if (!store.deletedCreativeSlugs.includes(slug)) {
    store.deletedCreativeSlugs.push(slug);
  }
  await writeLocalStore(store);
}

export async function listRecentEnquiries(limit = 30): Promise<StoredEnquiry[]> {
  if (getStorageBackend() !== "mongodb") return [];
  try {
    const db = await getDatabase();
    const collectionName =
      process.env.MONGODB_COLLECTION?.trim() || "enquiries";
    const docs = await db
      .collection(collectionName)
      .find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return docs.map((doc) => ({
      id: String(doc._id),
      name: typeof doc.name === "string" ? doc.name : "",
      email: typeof doc.email === "string" ? doc.email : "",
      phone: typeof doc.phone === "string" ? doc.phone : null,
      company: typeof doc.company === "string" ? doc.company : null,
      service: typeof doc.service === "string" ? doc.service : null,
      message: typeof doc.message === "string" ? doc.message : "",
      status: typeof doc.status === "string" ? doc.status : "new",
      createdAt:
        doc.createdAt instanceof Date
          ? doc.createdAt.toISOString()
          : String(doc.createdAt || ""),
    }));
  } catch (error) {
    console.error("Failed to fetch enquiries:", error);
    return [];
  }
}

export function getRelatedPostsFromList(
  posts: BlogPost[],
  currentSlug: string,
  limit = 3
): BlogPost[] {
  const current = posts.find((post) => post.slug === currentSlug);
  const others = posts.filter((post) => post.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((post) => post.category === current.category);
  const rest = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
