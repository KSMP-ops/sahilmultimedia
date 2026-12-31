import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  User,
} from "lucide-react";
import PaperPlaneButton from "../../../components/ui/PaperPlaneButton";
import { getSiteIcon } from "../../../components/ui/SiteIcon";
import { getServiceBySlug } from "../../../data/services";
import {
  getBlogPost,
  getRelatedPostsFromList,
  listBlogPosts,
} from "../../../lib/contentStore";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug, { includeDrafts: false });

  if (!post) {
    return { title: "Article Not Found | SAHIL Multimedia" };
  }

  return {
    title: `${post.title} | SAHIL Multimedia Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allPosts = await listBlogPosts({ includeDrafts: false });
  const post = allPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPostsFromList(allPosts, post.slug, 3);
  const relatedServices = post.relatedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <main className="inner-page blog-detail-page">
      <section className="blog-article-hero page-gutter">
        <div className="blog-article-container">
          <Link className="service-back-link" href="/blog">
            <ArrowLeft size={15} aria-hidden="true" />
            All blog posts
          </Link>

          <div className="blog-article-meta-row">
            <span className="blog-category-badge">{post.category}</span>
            <span className="blog-meta-item">
              <Calendar size={14} aria-hidden="true" />
              {post.publishedDate}
            </span>
            <span className="blog-meta-item">
              <Clock size={14} aria-hidden="true" />
              {post.readTime}
            </span>
            <span className="blog-meta-item">
              <User size={14} aria-hidden="true" />
              SAHIL Multimedia Team
            </span>
          </div>

          <h1>{post.title}</h1>
          <p className="blog-article-lead">{post.excerpt}</p>

          <div className="blog-article-tags">
            {post.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>

          {post.coverImageUrl && (
            <div className="blog-article-cover-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImageUrl}
                alt={post.title}
                className="blog-article-cover"
              />
            </div>
          )}
        </div>
      </section>

      <section className="blog-article-content page-gutter">
        <div className="blog-article-layout">
          <article className="blog-prose">
            {post.keyTakeaways.length > 0 && (
              <aside className="blog-takeaways">
                <p className="eyebrow">Key takeaways</p>
                <ul>
                  {post.keyTakeaways.map((point) => (
                    <li key={point}>
                      <Check size={15} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {post.sections.map((section) => (
              <section className="blog-prose-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={`${section.heading}-p-${idx}`}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet, idx) => (
                      <li key={`${section.heading}-b-${idx}`}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="blog-article-footer">
              <Link className="text-link" href="/blog">
                <ArrowLeft size={15} aria-hidden="true" /> Back to all articles
              </Link>
              <PaperPlaneButton
                className="button button-dark"
                href="/contact"
                sentLabel="Sent"
              >
                Discuss this topic <ArrowRight size={15} aria-hidden="true" />
              </PaperPlaneButton>
            </div>
          </article>

          <aside className="blog-sidebar" aria-label="Related services and contact">
            {relatedServices.length > 0 && (
              <div className="blog-sidebar-card">
                <p className="eyebrow">Related services</p>
                <div className="blog-sidebar-services">
                  {relatedServices.map((service) => {
                    const Icon = getSiteIcon(service.icon);
                    return (
                      <Link
                        className="blog-sidebar-service"
                        href={`/services/${service.slug}`}
                        key={service.slug}
                      >
                        <span className="bw-service-icon" aria-hidden="true">
                          <Icon size={17} strokeWidth={1.7} />
                        </span>
                        <div>
                          <strong>{service.title}</strong>
                          <small>{service.tags}</small>
                        </div>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="blog-sidebar-card blog-sidebar-cta">
              <p className="eyebrow">Need help applying this?</p>
              <h3>Let&apos;s plan your next step.</h3>
              <p>
                Share your website or business goal and we&apos;ll suggest a
                practical path forward.
              </p>
              <PaperPlaneButton
                className="button button-dark"
                href="/contact"
                sentLabel="Sent"
              >
                Get in touch <ArrowUpRight size={15} aria-hidden="true" />
              </PaperPlaneButton>
            </div>
          </aside>
        </div>
      </section>

      <section className="sm-band sm-band-lilac page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Keep reading</p>
            <h2>
              More from the <em>blog.</em>
            </h2>
          </div>
          <Link className="text-link" href="/blog">
            View all posts <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="blog-grid sm-container">
          {relatedPosts.map((related) => (
            <Link
              className="blog-card"
              href={`/blog/${related.slug}`}
              key={related.slug}
            >
              <div className={`blog-card-cover blog-accent-${related.accent}`}>
                {related.coverImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={related.coverImageUrl}
                    alt={related.title}
                    className="blog-cover-media"
                  />
                )}
                <span className="blog-category-badge blog-badge-light">
                  {related.category}
                </span>
              </div>
              <div className="blog-card-body">
                <div className="blog-meta">
                  <span>
                    <Calendar size={13} aria-hidden="true" />
                    {related.publishedDate}
                  </span>
                  <span>
                    <Clock size={13} aria-hidden="true" />
                    {related.readTime}
                  </span>
                </div>
                <h3>{related.title}</h3>
                <p>{related.excerpt}</p>
                <span className="blog-read-more">
                  Read article <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
