"use client";

import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import type { BlogCategory, BlogPost } from "../../data/blog";

interface BlogIndexClientProps {
  posts: BlogPost[];
  categories: BlogCategory[];
}

export default function BlogIndexClient({
  posts,
  categories,
}: BlogIndexClientProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>("All");

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  const featuredPost = activeCategory === "All" ? filteredPosts[0] : null;
  const gridPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  if (posts.length === 0) {
    return (
      <p className="blog-empty">
        No blog posts published yet. New articles added from the Admin Studio
        will appear here automatically.
      </p>
    );
  }

  return (
    <>
      <div
        className="blog-filter-bar"
        role="tablist"
        aria-label="Filter blog posts by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "All"}
          className={`blog-filter-chip${activeCategory === "All" ? " is-active" : ""}`}
          onClick={() => setActiveCategory("All")}
        >
          All posts ({posts.length})
        </button>
        {categories.map((category) => {
          const count = posts.filter((post) => post.category === category).length;
          if (count === 0) return null;
          const isActive = activeCategory === category;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              key={category}
              className={`blog-filter-chip${isActive ? " is-active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {featuredPost && (
        <Link
          className={`blog-featured-card blog-accent-${featuredPost.accent}`}
          href={`/blog/${featuredPost.slug}`}
        >
          <div className="blog-featured-visual">
            {featuredPost.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featuredPost.coverImageUrl}
                alt={featuredPost.title}
                className="blog-cover-media"
              />
            )}
            <span className="blog-category-badge blog-badge-light">
              Featured · {featuredPost.category}
            </span>
            <p className="blog-featured-display">
              Insights built for <em>real growth.</em>
            </p>
            <div className="blog-featured-tags">
              {featuredPost.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="blog-featured-body">
            <div className="blog-meta">
              <span>
                <Calendar size={14} aria-hidden="true" />
                {featuredPost.publishedDate}
              </span>
              <span>
                <Clock size={14} aria-hidden="true" />
                {featuredPost.readTime}
              </span>
            </div>
            <h2>{featuredPost.title}</h2>
            <p>{featuredPost.excerpt}</p>
            <span className="blog-read-more">
              Read article <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
        </Link>
      )}

      <div className="blog-grid">
        {gridPosts.map((post) => (
          <Link
            className="blog-card"
            href={`/blog/${post.slug}`}
            key={post.slug}
          >
            <div className={`blog-card-cover blog-accent-${post.accent}`}>
              {post.coverImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="blog-cover-media"
                />
              )}
              <span className="blog-category-badge blog-badge-light">
                {post.category}
              </span>
              <div className="blog-card-tags">
                {post.tags.slice(0, 2).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <div className="blog-card-body">
              <div className="blog-meta">
                <span>
                  <Calendar size={13} aria-hidden="true" />
                  {post.publishedDate}
                </span>
                <span>
                  <Clock size={13} aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="blog-read-more">
                Read article <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="blog-empty">
          No articles found in this category yet. Check back soon!
        </p>
      )}
    </>
  );
}
