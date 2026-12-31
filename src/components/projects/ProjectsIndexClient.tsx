"use client";

import { ArrowUpRight, Calendar, Check, ExternalLink } from "lucide-react";
import { useState } from "react";
import type { CreativeCategory, CreativeProject } from "../../data/projects";

interface ProjectsIndexClientProps {
  creatives: CreativeProject[];
  categories: CreativeCategory[];
}

export default function ProjectsIndexClient({
  creatives,
  categories,
}: ProjectsIndexClientProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | CreativeCategory>("All");

  const filtered =
    activeCategory === "All"
      ? creatives
      : creatives.filter((item) => item.category === activeCategory);

  const featured =
    activeCategory === "All"
      ? filtered.find((item) => item.featured) ?? filtered[0] ?? null
      : null;

  const gridItems = featured
    ? filtered.filter((item) => item.slug !== featured.slug)
    : filtered;

  if (creatives.length === 0) {
    return (
      <p className="blog-empty">
        No projects or creatives published yet. New work added from the Admin
        Studio will appear here automatically.
      </p>
    );
  }

  return (
    <>
      <div
        className="blog-filter-bar"
        role="tablist"
        aria-label="Filter projects and creatives by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "All"}
          className={`blog-filter-chip${activeCategory === "All" ? " is-active" : ""}`}
          onClick={() => setActiveCategory("All")}
        >
          All work ({creatives.length})
        </button>
        {categories.map((category) => {
          const count = creatives.filter((item) => item.category === category).length;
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

      {featured && (
        <article className={`blog-featured-card blog-accent-${featured.accent}`}>
          <div className="blog-featured-visual">
            {featured.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featured.imageUrl}
                alt={featured.title}
                className="blog-cover-media"
              />
            )}
            <span className="blog-category-badge blog-badge-light">
              Featured · {featured.category}
            </span>
            <p className="blog-featured-display">
              {featured.clientName}
            </p>
            <div className="blog-featured-tags">
              {featured.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="blog-featured-body">
            <div className="blog-meta">
              <span>
                <Calendar size={14} aria-hidden="true" />
                {featured.publishedDate}
              </span>
              <span>{featured.clientName}</span>
            </div>
            <h2>{featured.title}</h2>
            <p>{featured.description || featured.summary}</p>
            {featured.deliverables.length > 0 && (
              <ul className="project-deliverables-list">
                {featured.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {featured.projectUrl && (
              <a
                className="blog-read-more"
                href={featured.projectUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit live project <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      )}

      <div className="blog-grid">
        {gridItems.map((item) => (
          <article className="blog-card" key={item.slug}>
            <div className={`blog-card-cover blog-accent-${item.accent}`}>
              {item.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="blog-cover-media"
                />
              )}
              <span className="blog-category-badge blog-badge-light">
                {item.category}
              </span>
              <div className="blog-card-tags">
                {item.tags.slice(0, 2).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <div className="blog-card-body">
              <div className="blog-meta">
                <span>{item.clientName}</span>
                <span>
                  <Calendar size={13} aria-hidden="true" />
                  {item.publishedDate}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.deliverables.length > 0 && (
                <ul className="project-deliverables-list project-deliverables-compact">
                  {item.deliverables.slice(0, 3).map((del) => (
                    <li key={del}>
                      <Check size={13} aria-hidden="true" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.projectUrl ? (
                <a
                  className="blog-read-more"
                  href={item.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="blog-read-more project-meta-label">
                  {item.category}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="blog-empty">
          No creatives or projects in this category yet.
        </p>
      )}
    </>
  );
}
