import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import BlogIndexClient from "../../components/blog/BlogIndexClient";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";
import { blogCategories } from "../../data/blog";
import { listBlogPosts } from "../../lib/contentStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog & Insights | SAHIL Multimedia",
  description:
    "Practical articles on web development, SEO, GEO & AIO, PPC, social media, business software, and ISO & trademark consulting from SAHIL Multimedia.",
};

export default async function BlogPage() {
  const posts = await listBlogPosts({ includeDrafts: false });

  return (
    <main className="inner-page blog-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">Insights &amp; blog</p>
        <h1>
          Practical guides for growing <em>smarter.</em>
        </h1>
        <p className="inner-lead">
          Clear, jargon-free notes on websites, SEO, GEO &amp; AIO, paid
          campaigns, social media, business software, and compliance — written
          for business owners and teams.
        </p>
      </section>

      <section className="blog-index-section page-gutter">
        <div className="sm-container">
          <BlogIndexClient posts={posts} categories={blogCategories} />
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Have a specific question?</p>
          <h2>
            Let&apos;s turn ideas into a clear <em>plan.</em>
          </h2>
        </div>
        <PaperPlaneButton
          className="button button-dark"
          href="/contact"
          sentLabel="Sent"
        >
          Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
        </PaperPlaneButton>
      </section>
    </main>
  );
}
