import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";
import { getSiteIcon } from "../../components/ui/SiteIcon";
import {
  heroServiceTags,
  industriesServed,
  projectApproachHighlights,
} from "../../data/siteContent";

export const metadata: Metadata = {
  title: "Projects | SAHIL Multimedia",
  description:
    "A selection of businesses SAHIL Multimedia has supported across industries with web, digital marketing, software, and consulting solutions.",
};

const clients = [
  "Costa Power Industries Pvt. Ltd.",
  "Kalyani SwitchGears",
  "Ophais Electric India Pvt. Ltd.",
  "Garud & Associates",
  "Mil India",
  "Costa UPS Power",
];

export default function ProjectsPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">Selected projects</p>
        <h1>
          Good work happens <em>together.</em>
        </h1>
        <p className="inner-lead">
          We are proud to have supported organisations across industries with
          digital experiences, visibility campaigns, and practical business
          solutions.
        </p>
      </section>

      <section className="projects-page-section section-pad page-gutter">
        <div className="section-topline">
          <div className="section-heading">
            <p className="eyebrow">Good company to keep</p>
            <h2>
              Some of the teams
              <br />
              we&apos;ve worked with.
            </h2>
          </div>
        </div>
        <div className="client-grid">
          {clients.map((client) => (
            <div className="client-name" key={client}>
              <span>{client}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </div>
          ))}
        </div>
        <a
          className="project-highlight"
          href="https://www.upsbatteriesindia.com/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="project-highlight-icon">
            <BriefcaseBusiness size={17} aria-hidden="true" />
          </span>
          <span>
            <strong>Costa UPS Power</strong>
            <small>Explore the Costa batteries website</small>
          </span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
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
            Whether it’s a website, campaign, software rollout, or consulting
            filing, our delivery stays structured and transparent.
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
