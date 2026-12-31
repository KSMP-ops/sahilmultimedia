"use client";

import {
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  HardDrive,
  ImagePlus,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  blogCategories,
  type BlogCategory,
  type BlogPost,
} from "../data/blog";
import {
  creativeCategories,
  type CreativeCategory,
  type CreativeProject,
} from "../data/projects";
import { serviceOptions } from "../data/services";
import type { StorageBackend, StoredEnquiry } from "../lib/contentStore";

type AccentColor = "purple" | "orange" | "plum";
type AdminTab = "blogs" | "creatives" | "enquiries";

interface BlogSectionDraft {
  heading: string;
  paragraphsText: string;
  bulletsText: string;
}

interface BlogFormState {
  title: string;
  slug: string;
  category: BlogCategory;
  accent: AccentColor;
  publishedDate: string;
  readTime: string;
  status: "published" | "draft";
  excerpt: string;
  coverImageUrl: string;
  tagsText: string;
  keyTakeawaysText: string;
  sections: BlogSectionDraft[];
  relatedServiceSlugs: string[];
}

interface CreativeFormState {
  title: string;
  slug: string;
  clientName: string;
  category: CreativeCategory;
  accent: AccentColor;
  publishedDate: string;
  status: "published" | "draft";
  featured: boolean;
  summary: string;
  description: string;
  imageUrl: string;
  projectUrl: string;
  tagsText: string;
  deliverablesText: string;
}

interface AdminDashboardProps {
  initialBlogs: BlogPost[];
  initialCreatives: CreativeProject[];
  initialEnquiries: StoredEnquiry[];
  storageBackend: StorageBackend;
  publicSiteUrl: string;
}

const MAX_UPLOAD_BYTES = 2 * 1024 * 1024;

function todayLabel(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

function emptyBlogForm(): BlogFormState {
  return {
    title: "",
    slug: "",
    category: "Digital Marketing",
    accent: "purple",
    publishedDate: todayLabel(),
    readTime: "4 min read",
    status: "published",
    excerpt: "",
    coverImageUrl: "",
    tagsText: "",
    keyTakeawaysText: "",
    sections: [{ heading: "", paragraphsText: "", bulletsText: "" }],
    relatedServiceSlugs: ["digital-marketing"],
  };
}

function blogToForm(post: BlogPost): BlogFormState {
  return {
    title: post.title,
    slug: post.slug,
    category: post.category,
    accent: post.accent,
    publishedDate: post.publishedDate,
    readTime: post.readTime,
    status: post.status ?? "published",
    excerpt: post.excerpt,
    coverImageUrl: post.coverImageUrl ?? "",
    tagsText: post.tags.join(", "),
    keyTakeawaysText: post.keyTakeaways.join("\n"),
    sections:
      post.sections.length > 0
        ? post.sections.map((section) => ({
            heading: section.heading,
            paragraphsText: section.paragraphs.join("\n\n"),
            bulletsText: (section.bullets ?? []).join("\n"),
          }))
        : [{ heading: "", paragraphsText: "", bulletsText: "" }],
    relatedServiceSlugs: [...post.relatedServiceSlugs],
  };
}

function emptyCreativeForm(): CreativeFormState {
  return {
    title: "",
    slug: "",
    clientName: "",
    category: "Brand Creative",
    accent: "purple",
    publishedDate: todayLabel(),
    status: "published",
    featured: false,
    summary: "",
    description: "",
    imageUrl: "",
    projectUrl: "",
    tagsText: "",
    deliverablesText: "",
  };
}

function creativeToForm(item: CreativeProject): CreativeFormState {
  return {
    title: item.title,
    slug: item.slug,
    clientName: item.clientName,
    category: item.category,
    accent: item.accent,
    publishedDate: item.publishedDate,
    status: item.status ?? "published",
    featured: Boolean(item.featured),
    summary: item.summary,
    description: item.description,
    imageUrl: item.imageUrl ?? "",
    projectUrl: item.projectUrl ?? "",
    tagsText: item.tags.join(", "),
    deliverablesText: item.deliverables.join("\n"),
  };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please select an image file (PNG, JPG, WebP, or GIF)."));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      reject(new Error("Image must be 2 MB or smaller."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read selected file."));
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboard({
  initialBlogs,
  initialCreatives,
  initialEnquiries,
  storageBackend,
  publicSiteUrl,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("blogs");
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [creatives, setCreatives] = useState<CreativeProject[]>(initialCreatives);
  const [enquiries] = useState<StoredEnquiry[]>(initialEnquiries);

  const [editingBlogSlug, setEditingBlogSlug] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState<BlogFormState>(emptyBlogForm);

  const [editingCreativeSlug, setEditingCreativeSlug] = useState<string | null>(null);
  const [creativeForm, setCreativeForm] = useState<CreativeFormState>(emptyCreativeForm);

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const publishedBlogsCount = blogs.filter(
    (b) => (b.status ?? "published") === "published"
  ).length;
  const draftBlogsCount = blogs.length - publishedBlogsCount;
  const publishedCreativesCount = creatives.filter(
    (c) => (c.status ?? "published") === "published"
  ).length;

  function showOk(text: string) {
    setNotice({ type: "ok", text });
  }

  function showErr(text: string) {
    setNotice({ type: "err", text });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  async function handleBlogImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setBlogForm((prev) => ({ ...prev, coverImageUrl: dataUrl }));
      setNotice(null);
    } catch (error) {
      showErr(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      event.target.value = "";
    }
  }

  async function handleCreativeImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setCreativeForm((prev) => ({ ...prev, imageUrl: dataUrl }));
      setNotice(null);
    } catch (error) {
      showErr(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      event.target.value = "";
    }
  }

  function toggleBlogService(slug: string) {
    setBlogForm((prev) => ({
      ...prev,
      relatedServiceSlugs: prev.relatedServiceSlugs.includes(slug)
        ? prev.relatedServiceSlugs.filter((item) => item !== slug)
        : [...prev.relatedServiceSlugs, slug],
    }));
  }

  function updateSection(index: number, patch: Partial<BlogSectionDraft>) {
    setBlogForm((prev) => ({
      ...prev,
      sections: prev.sections.map((section, idx) =>
        idx === index ? { ...section, ...patch } : section
      ),
    }));
  }

  function addSection() {
    setBlogForm((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        { heading: "", paragraphsText: "", bulletsText: "" },
      ],
    }));
  }

  function removeSection(index: number) {
    setBlogForm((prev) => ({
      ...prev,
      sections:
        prev.sections.length <= 1
          ? prev.sections
          : prev.sections.filter((_, idx) => idx !== index),
    }));
  }

  async function handleBlogSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    setSaving(true);
    setNotice(null);

    const payload = {
      title: blogForm.title,
      slug: blogForm.slug || toSlug(blogForm.title),
      category: blogForm.category,
      accent: blogForm.accent,
      publishedDate: blogForm.publishedDate,
      readTime: blogForm.readTime,
      status: blogForm.status,
      excerpt: blogForm.excerpt,
      coverImageUrl: blogForm.coverImageUrl,
      tags: blogForm.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      keyTakeaways: blogForm.keyTakeawaysText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      sections: blogForm.sections
        .map((section) => ({
          heading: section.heading.trim(),
          paragraphs: section.paragraphsText
            .split(/\n{2,}/)
            .map((s) => s.trim())
            .filter(Boolean),
          bullets: section.bulletsText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
        }))
        .filter(
          (s) => s.heading || s.paragraphs.length > 0 || s.bullets.length > 0
        ),
      relatedServiceSlugs: blogForm.relatedServiceSlugs,
    };

    try {
      const url = editingBlogSlug
        ? `/api/blogs/${encodeURIComponent(editingBlogSlug)}`
        : "/api/blogs";
      const response = await fetch(url, {
        method: editingBlogSlug ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        post?: BlogPost;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.post) {
        showErr(data.error || "Could not save blog post.");
        return;
      }

      const savedPost = data.post;
      setBlogs((prev) => {
        const exists = prev.some((p) => p.slug === savedPost.slug);
        if (exists) {
          return prev.map((p) => (p.slug === savedPost.slug ? savedPost : p));
        }
        return [savedPost, ...prev];
      });
      showOk(
        editingBlogSlug
          ? `Updated "${savedPost.title}".`
          : `Published "${savedPost.title}" — synced to your live website.`
      );
      setEditingBlogSlug(null);
      setBlogForm(emptyBlogForm());
      router.refresh();
    } catch {
      showErr("Network error while saving blog post.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteBlog(post: BlogPost) {
    if (!window.confirm(`Delete blog post "${post.title}"?`)) return;
    setNotice(null);
    try {
      const response = await fetch(
        `/api/blogs/${encodeURIComponent(post.slug)}`,
        { method: "DELETE" }
      );
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        showErr(data.error || "Could not delete blog post.");
        return;
      }
      setBlogs((prev) => prev.filter((item) => item.slug !== post.slug));
      if (editingBlogSlug === post.slug) {
        setEditingBlogSlug(null);
        setBlogForm(emptyBlogForm());
      }
      showOk(`Deleted "${post.title}".`);
      router.refresh();
    } catch {
      showErr("Network error while deleting blog post.");
    }
  }

  async function handleCreativeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    setSaving(true);
    setNotice(null);

    const payload = {
      title: creativeForm.title,
      slug: creativeForm.slug || toSlug(creativeForm.title),
      clientName: creativeForm.clientName || creativeForm.title,
      category: creativeForm.category,
      accent: creativeForm.accent,
      publishedDate: creativeForm.publishedDate,
      status: creativeForm.status,
      featured: creativeForm.featured,
      summary: creativeForm.summary,
      description: creativeForm.description || creativeForm.summary,
      imageUrl: creativeForm.imageUrl,
      projectUrl: creativeForm.projectUrl,
      tags: creativeForm.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: creativeForm.deliverablesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const url = editingCreativeSlug
        ? `/api/creatives/${encodeURIComponent(editingCreativeSlug)}`
        : "/api/creatives";
      const response = await fetch(url, {
        method: editingCreativeSlug ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        creative?: CreativeProject;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.creative) {
        showErr(data.error || "Could not save creative/project.");
        return;
      }

      const saved = data.creative;
      setCreatives((prev) => {
        const exists = prev.some((item) => item.slug === saved.slug);
        const next = exists
          ? prev.map((item) => (item.slug === saved.slug ? saved : item))
          : [saved, ...prev];
        return [...next].sort((a, b) => Number(b.featured) - Number(a.featured));
      });
      showOk(
        editingCreativeSlug
          ? `Updated "${saved.title}".`
          : `Saved "${saved.title}" — synced to Projects & Creatives.`
      );
      setEditingCreativeSlug(null);
      setCreativeForm(emptyCreativeForm());
      router.refresh();
    } catch {
      showErr("Network error while saving creative/project.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteCreative(item: CreativeProject) {
    if (!window.confirm(`Delete creative/project "${item.title}"?`)) return;
    setNotice(null);
    try {
      const response = await fetch(
        `/api/creatives/${encodeURIComponent(item.slug)}`,
        { method: "DELETE" }
      );
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        showErr(data.error || "Could not delete creative/project.");
        return;
      }
      setCreatives((prev) => prev.filter((c) => c.slug !== item.slug));
      if (editingCreativeSlug === item.slug) {
        setEditingCreativeSlug(null);
        setCreativeForm(emptyCreativeForm());
      }
      showOk(`Deleted "${item.title}".`);
      router.refresh();
    } catch {
      showErr("Network error while deleting creative/project.");
    }
  }

  return (
    <div className="admin-shell">
      <div className="admin-topbar">
        <div>
          <p className="eyebrow">Connected to {publicSiteUrl}</p>
          <h1>
            Manage blogs &amp; <em>creatives.</em>
          </h1>
        </div>
        <div className="admin-topbar-actions">
          <span className="admin-storage-badge">
            {storageBackend === "mongodb" ? (
              <>
                <Database size={14} aria-hidden="true" /> MongoDB Synced
              </>
            ) : (
              <>
                <HardDrive size={14} aria-hidden="true" /> Local Dev Storage
              </>
            )}
          </span>
          <a
            className="admin-ghost-btn"
            href={`${publicSiteUrl}/blog`}
            target="_blank"
            rel="noreferrer"
          >
            Live Blog <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            className="admin-ghost-btn"
            href={`${publicSiteUrl}/projects`}
            target="_blank"
            rel="noreferrer"
          >
            Live Projects <ExternalLink size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="admin-ghost-btn admin-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={14} aria-hidden="true" /> Sign out
          </button>
        </div>
      </div>

      <div className="admin-metrics">
        <div className="admin-metric-card">
          <b>{publishedBlogsCount}</b>
          <span>Published blogs</span>
        </div>
        <div className="admin-metric-card">
          <b>{draftBlogsCount}</b>
          <span>Draft blogs</span>
        </div>
        <div className="admin-metric-card">
          <b>{publishedCreativesCount}</b>
          <span>Live creatives &amp; projects</span>
        </div>
        <div className="admin-metric-card">
          <b>{enquiries.length}</b>
          <span>Recent enquiries</span>
        </div>
      </div>

      {notice && (
        <div
          className={`admin-notice ${
            notice.type === "ok" ? "admin-notice-ok" : "admin-notice-err"
          }`}
          role={notice.type === "ok" ? "status" : "alert"}
        >
          {notice.type === "ok" && <CheckCircle2 size={16} aria-hidden="true" />}
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notice"
          >
            <X size={15} />
          </button>
        </div>
      )}

      <div className="admin-tabs" role="tablist" aria-label="Backend sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "blogs"}
          className={`admin-tab${activeTab === "blogs" ? " is-active" : ""}`}
          onClick={() => setActiveTab("blogs")}
        >
          <FileText size={16} aria-hidden="true" /> Blog Posts ({blogs.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "creatives"}
          className={`admin-tab${activeTab === "creatives" ? " is-active" : ""}`}
          onClick={() => setActiveTab("creatives")}
        >
          <ImagePlus size={16} aria-hidden="true" /> Creatives &amp; Projects (
          {creatives.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "enquiries"}
          className={`admin-tab${activeTab === "enquiries" ? " is-active" : ""}`}
          onClick={() => setActiveTab("enquiries")}
        >
          <Mail size={16} aria-hidden="true" /> Enquiries ({enquiries.length})
        </button>
      </div>

      {activeTab === "blogs" && (
        <div className="admin-workspace">
          <form className="admin-editor-card" onSubmit={handleBlogSubmit}>
            <div className="admin-card-head">
              <div>
                <p className="eyebrow">
                  {editingBlogSlug ? "Edit article" : "New blog article"}
                </p>
                <h2>
                  {editingBlogSlug
                    ? `Editing: ${editingBlogSlug}`
                    : "Submit a blog post"}
                </h2>
              </div>
              {editingBlogSlug && (
                <button
                  type="button"
                  className="admin-ghost-btn"
                  onClick={() => {
                    setEditingBlogSlug(null);
                    setBlogForm(emptyBlogForm());
                  }}
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="admin-field-row">
              <div className="admin-field">
                <label htmlFor="blog-title">Title *</label>
                <input
                  id="blog-title"
                  type="text"
                  placeholder="e.g. Local SEO Checklist for Mumbai Businesses"
                  value={blogForm.title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setBlogForm((prev) => ({
                      ...prev,
                      title: nextTitle,
                      slug: editingBlogSlug ? prev.slug : toSlug(nextTitle),
                    }));
                  }}
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="blog-slug">URL slug *</label>
                <input
                  id="blog-slug"
                  type="text"
                  placeholder="local-seo-checklist"
                  value={blogForm.slug}
                  onChange={(e) =>
                    setBlogForm((prev) => ({
                      ...prev,
                      slug: toSlug(e.target.value),
                    }))
                  }
                  disabled={Boolean(editingBlogSlug)}
                  required
                />
              </div>
            </div>

            <div className="admin-field-row admin-field-row-4">
              <div className="admin-field">
                <label htmlFor="blog-category">Category</label>
                <select
                  id="blog-category"
                  value={blogForm.category}
                  onChange={(e) =>
                    setBlogForm((prev) => ({
                      ...prev,
                      category: e.target.value as BlogCategory,
                    }))
                  }
                >
                  {blogCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-field">
                <label htmlFor="blog-accent">Card accent</label>
                <select
                  id="blog-accent"
                  value={blogForm.accent}
                  onChange={(e) =>
                    setBlogForm((prev) => ({
                      ...prev,
                      accent: e.target.value as AccentColor,
                    }))
                  }
                >
                  <option value="purple">Purple gradient</option>
                  <option value="orange">Orange gradient</option>
                  <option value="plum">Deep plum gradient</option>
                </select>
              </div>

              <div className="admin-field">
                <label htmlFor="blog-date">Published date</label>
                <input
                  id="blog-date"
                  type="text"
                  placeholder="30 Dec 2026"
                  value={blogForm.publishedDate}
                  onChange={(e) =>
                    setBlogForm((prev) => ({
                      ...prev,
                      publishedDate: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="admin-field">
                <label htmlFor="blog-readtime">Read time</label>
                <input
                  id="blog-readtime"
                  type="text"
                  placeholder="4 min read"
                  value={blogForm.readTime}
                  onChange={(e) =>
                    setBlogForm((prev) => ({
                      ...prev,
                      readTime: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="blog-excerpt">Excerpt / short summary *</label>
              <textarea
                id="blog-excerpt"
                rows={2}
                placeholder="1–2 clear sentences shown on blog cards and search previews."
                value={blogForm.excerpt}
                onChange={(e) =>
                  setBlogForm((prev) => ({ ...prev, excerpt: e.target.value }))
                }
                required
              />
            </div>

            <div className="admin-field-row">
              <div className="admin-field">
                <label htmlFor="blog-cover-url">Cover image URL (optional)</label>
                <input
                  id="blog-cover-url"
                  type="text"
                  placeholder="https://... or upload an image"
                  value={
                    blogForm.coverImageUrl.startsWith("data:")
                      ? ""
                      : blogForm.coverImageUrl
                  }
                  onChange={(e) =>
                    setBlogForm((prev) => ({
                      ...prev,
                      coverImageUrl: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="admin-field">
                <label htmlFor="blog-cover-file">Or upload cover (max 2 MB)</label>
                <input
                  id="blog-cover-file"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleBlogImageUpload}
                />
              </div>
            </div>

            {blogForm.coverImageUrl && (
              <div className="admin-image-preview">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={blogForm.coverImageUrl} alt="Blog cover preview" />
                <button
                  type="button"
                  onClick={() =>
                    setBlogForm((prev) => ({ ...prev, coverImageUrl: "" }))
                  }
                >
                  <X size={14} /> Remove image
                </button>
              </div>
            )}

            <div className="admin-field-row">
              <div className="admin-field">
                <label htmlFor="blog-tags">Tags (comma-separated)</label>
                <input
                  id="blog-tags"
                  type="text"
                  placeholder="SEO, Local Search, Mumbai"
                  value={blogForm.tagsText}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, tagsText: e.target.value }))
                  }
                />
              </div>
              <div className="admin-field">
                <label htmlFor="blog-status">Visibility</label>
                <select
                  id="blog-status"
                  value={blogForm.status}
                  onChange={(e) =>
                    setBlogForm((prev) => ({
                      ...prev,
                      status: e.target.value as "published" | "draft",
                    }))
                  }
                >
                  <option value="published">Published (live on site)</option>
                  <option value="draft">Draft (hidden)</option>
                </select>
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="blog-takeaways">
                Key takeaways (one point per line)
              </label>
              <textarea
                id="blog-takeaways"
                rows={3}
                placeholder="One concise takeaway per line..."
                value={blogForm.keyTakeawaysText}
                onChange={(e) =>
                  setBlogForm((prev) => ({
                    ...prev,
                    keyTakeawaysText: e.target.value,
                  }))
                }
              />
            </div>

            <div className="admin-sections-builder">
              <div className="admin-sections-head">
                <label>Article sections (same structure as main Blog page) *</label>
                <button
                  type="button"
                  className="admin-ghost-btn"
                  onClick={addSection}
                >
                  <Plus size={14} /> Add section
                </button>
              </div>
              {blogForm.sections.map((section, index) => (
                <div className="admin-section-box" key={`sec-${index}`}>
                  <div className="admin-section-box-top">
                    <strong>Section {index + 1}</strong>
                    {blogForm.sections.length > 1 && (
                      <button
                        type="button"
                        className="admin-icon-danger"
                        onClick={() => removeSection(index)}
                        aria-label={`Remove section ${index + 1}`}
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    )}
                  </div>
                  <div className="admin-field">
                    <label>Heading</label>
                    <input
                      type="text"
                      placeholder="Section heading"
                      value={section.heading}
                      onChange={(e) =>
                        updateSection(index, { heading: e.target.value })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label>Paragraphs (separate paragraphs with a blank line)</label>
                    <textarea
                      rows={3}
                      placeholder="Write section body copy..."
                      value={section.paragraphsText}
                      onChange={(e) =>
                        updateSection(index, { paragraphsText: e.target.value })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label>Bullet points (optional, one per line)</label>
                    <textarea
                      rows={2}
                      placeholder="Optional bullet point..."
                      value={section.bulletsText}
                      onChange={(e) =>
                        updateSection(index, { bulletsText: e.target.value })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-field">
              <label>Related services</label>
              <div className="admin-checkbox-grid">
                {serviceOptions.map((service) => (
                  <label className="admin-check-pill" key={service.slug}>
                    <input
                      type="checkbox"
                      checked={blogForm.relatedServiceSlugs.includes(service.slug)}
                      onChange={() => toggleBlogService(service.slug)}
                    />
                    <span>{service.title}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="admin-form-actions">
              <button
                type="submit"
                className="button button-dark"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingBlogSlug
                  ? "Save changes"
                  : "Publish blog post"}
              </button>
              <button
                type="button"
                className="admin-ghost-btn"
                onClick={() => {
                  setEditingBlogSlug(null);
                  setBlogForm(emptyBlogForm());
                }}
              >
                Reset form
              </button>
            </div>
          </form>

          <aside className="admin-list-panel">
            <div className="admin-list-head">
              <h3>All blog posts ({blogs.length})</h3>
            </div>
            <div className="admin-item-list">
              {blogs.length === 0 && (
                <p className="admin-empty-text">
                  No blog posts yet. Fill the form on the left to publish your
                  first article directly to the website.
                </p>
              )}
              {blogs.map((post) => (
                <article className="admin-item-card" key={post.slug}>
                  <div className="admin-item-top">
                    <span
                      className={`admin-status-pill ${
                        (post.status ?? "published") === "published"
                          ? "is-live"
                          : "is-draft"
                      }`}
                    >
                      {post.status ?? "published"}
                    </span>
                    <small>{post.category}</small>
                  </div>
                  <h4>{post.title}</h4>
                  <p className="admin-item-meta">
                    {post.publishedDate} · {post.readTime}
                  </p>
                  <div className="admin-item-actions">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingBlogSlug(post.slug);
                        setBlogForm(blogToForm(post));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    <a
                      href={`${publicSiteUrl}/blog/${post.slug}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={13} /> View
                    </a>
                    <button
                      type="button"
                      className="admin-icon-danger"
                      onClick={() => handleDeleteBlog(post)}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </aside>
        </div>
      )}

      {activeTab === "creatives" && (
        <div className="admin-workspace">
          <form className="admin-editor-card" onSubmit={handleCreativeSubmit}>
            <div className="admin-card-head">
              <div>
                <p className="eyebrow">
                  {editingCreativeSlug ? "Edit creative" : "New creative / project"}
                </p>
                <h2>
                  {editingCreativeSlug
                    ? `Editing: ${editingCreativeSlug}`
                    : "Submit a creative or project"}
                </h2>
              </div>
              {editingCreativeSlug && (
                <button
                  type="button"
                  className="admin-ghost-btn"
                  onClick={() => {
                    setEditingCreativeSlug(null);
                    setCreativeForm(emptyCreativeForm());
                  }}
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="admin-field-row">
              <div className="admin-field">
                <label htmlFor="cr-title">Project / creative title *</label>
                <input
                  id="cr-title"
                  type="text"
                  placeholder="e.g. Festive Social Media Campaign"
                  value={creativeForm.title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setCreativeForm((prev) => ({
                      ...prev,
                      title: nextTitle,
                      slug: editingCreativeSlug ? prev.slug : toSlug(nextTitle),
                    }));
                  }}
                  required
                />
              </div>
              <div className="admin-field">
                <label htmlFor="cr-slug">URL slug *</label>
                <input
                  id="cr-slug"
                  type="text"
                  placeholder="festive-social-campaign"
                  value={creativeForm.slug}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      slug: toSlug(e.target.value),
                    }))
                  }
                  disabled={Boolean(editingCreativeSlug)}
                  required
                />
              </div>
            </div>

            <div className="admin-field-row admin-field-row-3">
              <div className="admin-field">
                <label htmlFor="cr-client">Client name *</label>
                <input
                  id="cr-client"
                  type="text"
                  placeholder="e.g. Costa UPS Power"
                  value={creativeForm.clientName}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      clientName: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="admin-field">
                <label htmlFor="cr-category">Category</label>
                <select
                  id="cr-category"
                  value={creativeForm.category}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      category: e.target.value as CreativeCategory,
                    }))
                  }
                >
                  {creativeCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="admin-field">
                <label htmlFor="cr-accent">Card accent</label>
                <select
                  id="cr-accent"
                  value={creativeForm.accent}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      accent: e.target.value as AccentColor,
                    }))
                  }
                >
                  <option value="purple">Purple gradient</option>
                  <option value="orange">Orange gradient</option>
                  <option value="plum">Deep plum gradient</option>
                </select>
              </div>
            </div>

            <div className="admin-field-row admin-field-row-3">
              <div className="admin-field">
                <label htmlFor="cr-date">Date / year</label>
                <input
                  id="cr-date"
                  type="text"
                  placeholder="Dec 2026"
                  value={creativeForm.publishedDate}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      publishedDate: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="admin-field">
                <label htmlFor="cr-status">Visibility</label>
                <select
                  id="cr-status"
                  value={creativeForm.status}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      status: e.target.value as "published" | "draft",
                    }))
                  }
                >
                  <option value="published">Published (live on site)</option>
                  <option value="draft">Draft (hidden)</option>
                </select>
              </div>
              <div className="admin-field admin-checkbox-solo">
                <label className="admin-check-pill">
                  <input
                    type="checkbox"
                    checked={creativeForm.featured}
                    onChange={(e) =>
                      setCreativeForm((prev) => ({
                        ...prev,
                        featured: e.target.checked,
                      }))
                    }
                  />
                  <span>
                    <Star size={13} aria-hidden="true" /> Feature on top
                  </span>
                </label>
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="cr-summary">Short summary *</label>
              <textarea
                id="cr-summary"
                rows={2}
                placeholder="Brief overview shown on project cards."
                value={creativeForm.summary}
                onChange={(e) =>
                  setCreativeForm((prev) => ({ ...prev, summary: e.target.value }))
                }
                required
              />
            </div>

            <div className="admin-field">
              <label htmlFor="cr-description">Full description (optional)</label>
              <textarea
                id="cr-description"
                rows={3}
                placeholder="More context for featured showcase view..."
                value={creativeForm.description}
                onChange={(e) =>
                  setCreativeForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </div>

            <div className="admin-field-row">
              <div className="admin-field">
                <label htmlFor="cr-image-url">Creative image URL (optional)</label>
                <input
                  id="cr-image-url"
                  type="text"
                  placeholder="https://... or upload artwork"
                  value={
                    creativeForm.imageUrl.startsWith("data:")
                      ? ""
                      : creativeForm.imageUrl
                  }
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      imageUrl: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="admin-field">
                <label htmlFor="cr-image-file">Or upload creative (max 2 MB)</label>
                <input
                  id="cr-image-file"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleCreativeImageUpload}
                />
              </div>
            </div>

            {creativeForm.imageUrl && (
              <div className="admin-image-preview">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={creativeForm.imageUrl} alt="Creative preview" />
                <button
                  type="button"
                  onClick={() =>
                    setCreativeForm((prev) => ({ ...prev, imageUrl: "" }))
                  }
                >
                  <X size={14} /> Remove image
                </button>
              </div>
            )}

            <div className="admin-field-row">
              <div className="admin-field">
                <label htmlFor="cr-url">Live project URL (optional)</label>
                <input
                  id="cr-url"
                  type="url"
                  placeholder="https://example.com"
                  value={creativeForm.projectUrl}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      projectUrl: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="admin-field">
                <label htmlFor="cr-tags">Tags (comma-separated)</label>
                <input
                  id="cr-tags"
                  type="text"
                  placeholder="Website, Branding, B2B"
                  value={creativeForm.tagsText}
                  onChange={(e) =>
                    setCreativeForm((prev) => ({
                      ...prev,
                      tagsText: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="cr-deliverables">
                Deliverables (one per line)
              </label>
              <textarea
                id="cr-deliverables"
                rows={3}
                placeholder="Responsive website design&#10;Product catalogue&#10;Social media creatives"
                value={creativeForm.deliverablesText}
                onChange={(e) =>
                  setCreativeForm((prev) => ({
                    ...prev,
                    deliverablesText: e.target.value,
                  }))
                }
              />
            </div>

            <div className="admin-form-actions">
              <button
                type="submit"
                className="button button-dark"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingCreativeSlug
                  ? "Save changes"
                  : "Save creative / project"}
              </button>
              <button
                type="button"
                className="admin-ghost-btn"
                onClick={() => {
                  setEditingCreativeSlug(null);
                  setCreativeForm(emptyCreativeForm());
                }}
              >
                Reset form
              </button>
            </div>
          </form>

          <aside className="admin-list-panel">
            <div className="admin-list-head">
              <h3>All creatives &amp; projects ({creatives.length})</h3>
            </div>
            <div className="admin-item-list">
              {creatives.length === 0 && (
                <p className="admin-empty-text">
                  No creatives or projects yet. Fill the form on the left to add
                  your first item directly to the website.
                </p>
              )}
              {creatives.map((item) => (
                <article className="admin-item-card" key={item.slug}>
                  <div className="admin-item-top">
                    <span
                      className={`admin-status-pill ${
                        (item.status ?? "published") === "published"
                          ? "is-live"
                          : "is-draft"
                      }`}
                    >
                      {item.featured ? "featured · " : ""}
                      {item.status ?? "published"}
                    </span>
                    <small>{item.category}</small>
                  </div>
                  <h4>{item.title}</h4>
                  <p className="admin-item-meta">
                    {item.clientName} · {item.publishedDate}
                  </p>
                  <div className="admin-item-actions">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCreativeSlug(item.slug);
                        setCreativeForm(creativeToForm(item));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    {item.projectUrl && (
                      <a href={item.projectUrl} target="_blank" rel="noreferrer">
                        <ExternalLink size={13} /> Live
                      </a>
                    )}
                    <button
                      type="button"
                      className="admin-icon-danger"
                      onClick={() => handleDeleteCreative(item)}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </aside>
        </div>
      )}

      {activeTab === "enquiries" && (
        <div className="admin-enquiries-card">
          <div className="admin-card-head">
            <div>
              <p className="eyebrow">Contact submissions</p>
              <h2>Recent enquiries</h2>
            </div>
          </div>
          {enquiries.length === 0 ? (
            <p className="admin-empty-text">
              {storageBackend === "mongodb"
                ? "No contact enquiries saved yet."
                : "Connect MONGODB_URI to view saved contact form enquiries from your main website."}
            </p>
          ) : (
            <div className="admin-enquiry-list">
              {enquiries.map((enquiry) => (
                <article className="admin-enquiry-item" key={enquiry.id}>
                  <div className="admin-enquiry-top">
                    <strong>{enquiry.name}</strong>
                    <span>{enquiry.service || "General enquiry"}</span>
                  </div>
                  <p className="admin-item-meta">
                    {enquiry.email}
                    {enquiry.phone ? ` · ${enquiry.phone}` : ""}
                    {enquiry.company ? ` · ${enquiry.company}` : ""}
                  </p>
                  <p className="admin-enquiry-message">{enquiry.message}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
