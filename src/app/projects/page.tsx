import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectsIndexClient from "../../components/projects/ProjectsIndexClient";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";
import { getSiteIcon } from "../../components/ui/SiteIcon";
import { creativeCategories } from "../../data/projects";
import {
  heroServiceTags,
  industriesServed,
  projectApproachHighlights,
} from "../../data/siteContent";
import { listCreatives } from "../../lib/contentStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Creatives | SAHIL Multimedia",
  description:
    "Explore selected websites, brand creatives, campaigns, and digital projects delivered by SAHIL Multimedia across industries.",
};

export default async function ProjectsPage() {
  const creatives = await listCreatives({ includeDrafts: false });

  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">Selected projects &amp; creatives</p>
        <h1>
          Good work happens <em>together.</em>
        </h1>
        <p className="inner-lead">
          We are proud to have supported organisations across industries with
          websites, brand creatives, visibility campaigns, and practical
          business solutions.
        </p>
      </section>

      <section className="blog-index-section page-gutter">
        <div className="sm-container">
          <ProjectsIndexClient
            creatives={creatives}
            categories={creativeCategories}
          />
        </div>
      </section>

      <section className="sm-band sm-band-lilac page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">How we deliver</p>
            <h2>
              What every engagement <em>includes.</em>
            </h2>
          </div>
          <p>
            Whether it’s a website, creative campaign, software rollout, or
            consulting filing, our delivery stays structured and transparent.
          </p>
        </div>
        <div className="sm-approach-grid sm-container">
          {projectApproachHighlights.map((item) => {
            const Icon = getSiteIcon(item.icon);
            return (
              <article className="bw-why-card" key={item.title}>
                <span className="bw-why-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="sm-band sm-band-white page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Industries &amp; capabilities</p>
            <h2>
              Solutions built for real <em>markets.</em>
            </h2>
          </div>
          <Link className="text-link" href="/services">
            Explore all services <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="bw-industry-grid sm-container">
          {industriesServed.map((industry) => (
            <div className="bw-industry-pill" key={industry}>
              <span>{industry}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </div>
          ))}
        </div>
        <div className="sm-tags-wrap sm-container" aria-label="Services offered">
          {heroServiceTags.map((tag) => (
            <Link className="bw-hero-tag" href={tag.href} key={tag.label}>
              {tag.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Your project could be next</p>
          <h2>Let&apos;s create something useful.</h2>
        </div>
        <PaperPlaneButton
          className="button button-dark"
          href="/contact"
          sentLabel="Sent"
        >
          Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
        </PaperPlaneButton>
      </section>
    </main>
  );
}
