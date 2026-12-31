import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Mail,
  Phone,
  Plus,
} from "lucide-react";
import {
  ProcessRail,
  ServicesSpotlight,
  type SpotlightService,
} from "../components/home/HomeInteractive";
import PaperPlaneButton from "../components/ui/PaperPlaneButton";
import { getSiteIcon } from "../components/ui/SiteIcon";
import { services } from "../data/services";
import {
  agencyFaqs,
  agencyPhilosophy,
  capabilityPillars,
  digitalSolutions,
  heroServiceTags,
  industriesServed,
  processSteps,
  whyChooseItems,
} from "../data/siteContent";
import { listBlogPosts, listCreatives } from "../lib/contentStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SAHIL Multimedia | Digital Solutions for Growing Businesses",
  description:
    "Web development, SEO, GEO & AIO, PPC, social media, mobile apps, video production, marketplace management, business software and certification consulting in Mumbai and Thane.",
};

const fallbackClients = [
  "Costa Power Industries",
  "Kalyani SwitchGears",
  "Ophais Electric India",
];

export default async function Home() {
  const [publishedPosts, publishedCreatives] = await Promise.all([
    listBlogPosts({ includeDrafts: false }),
    listCreatives({ includeDrafts: false }),
  ]);

  const featuredWork = publishedCreatives.slice(0, 3);
  const partnerNames =
    publishedCreatives.length > 0
      ? publishedCreatives.slice(0, 6).map((item) => item.clientName)
      : fallbackClients;

  const leadPost = publishedPosts[0] ?? null;
  const sidePosts = publishedPosts.slice(1, 3);

  const spotlightServices: SpotlightService[] = services.map((service) => ({
    slug: service.slug,
    icon: service.icon,
    homeTitle: service.homeTitle,
    summary: service.summary,
    detail: service.detail,
    tags: service.tags,
    highlights: service.deliverables.slice(0, 3).map((d) => d.title),
  }));

  const marqueeItems = [...heroServiceTags, ...heroServiceTags];

  return (
    <main className="smh-home">
      {/* 1. Asymmetric Editorial Hero + Bento Showpiece */}
      <section className="smh-hero page-gutter">
        <div className="smh-hero-grid-bg" aria-hidden="true" />
        <div className="smh-hero-inner">
          <div className="smh-hero-top-row">
            <span className="smh-hero-badge">
              <i className="smh-live-dot" /> Digital partner · Mumbai &amp; Thane
            </span>
            <span className="smh-hero-est">
              Strategy · Design · Marketing · Technology
            </span>
          </div>

          <h1 className="smh-hero-title">
            <span className="smh-hero-line">We craft digital</span>
            <span className="smh-hero-line smh-hero-line-accent">
              that <em>earns</em> attention<span className="smh-period">.</span>
            </span>
          </h1>

          <div className="smh-hero-bento">
            <div className="smh-hero-copy-col">
              <p className="smh-hero-lead">
                From flagship websites, mobile apps, and AI-ready search to paid
                campaigns, business software, and compliance — one accountable
                team built around real business growth.
              </p>
              <div className="smh-hero-actions">
                <PaperPlaneButton
                  className="smh-btn-primary"
                  href="/contact"
                  sentLabel="Sent"
                >
                  Start a conversation <ArrowRight size={17} />
                </PaperPlaneButton>
                <Link className="smh-btn-ghost" href="/projects">
                  Explore our work <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="smh-hero-quick-links" aria-label="Featured capabilities">
                {heroServiceTags.slice(0, 6).map((tag) => (
                  <Link href={tag.href} key={tag.label}>
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="smh-hero-mosaic">
              <div className="smh-mosaic-card smh-mosaic-purple">
                <div className="smh-mosaic-rings" aria-hidden="true" />
                <div className="smh-mosaic-top">
                  <span>SAHIL MULTIMEDIA</span>
                  <span>
                    IDEAS INTO IMPACT <i />
                  </span>
                </div>
                <div className="smh-mosaic-logo-wrap">
                  <Image
                    src="/images/sahil-logo-icon.png"
                    alt="SAHIL Multimedia"
                    width={168}
                    height={138}
                    priority
                  />
                </div>
                <p className="smh-mosaic-tagline">
                  Make your next move <em>matter.</em>
                </p>
              </div>

              <div className="smh-mosaic-stack">
                <div className="smh-mosaic-tile smh-mosaic-orange">
                  <span className="smh-tile-star" aria-hidden="true">✳</span>
                  <b>
                    15<sup>+</sup>
                  </b>
                  <span>Years of directors’ experience</span>
                </div>
                <div className="smh-mosaic-tile smh-mosaic-ivory">
                  <b>
                    200<sup>+</sup>
                  </b>
                  <span>Businesses supported across {services.length} disciplines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kinetic Full-Bleed Service Marquee */}
      <section className="smh-marquee-wrap" aria-label="Our disciplines">
        <div className="smh-marquee-track">
          {marqueeItems.map((item, idx) => (
            <Link
              className="smh-marquee-item"
              href={item.href}
              key={`${item.label}-${idx}`}
            >
              <span>{item.label}</span>
              <i aria-hidden="true">✳</i>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Interactive Split Services Spotlight */}
      <section className="smh-services page-gutter" id="services">
        <div className="smh-container">
          <ServicesSpotlight services={spotlightServices} />
          <div className="smh-services-bottom">
            <Link className="smh-outline-link" href="/services">
              Compare all {services.length} services in detail{" "}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Dark Plum Manifesto & 3-Pillar Capabilities Ledger */}
      <section className="smh-manifesto page-gutter">
        <span className="smh-manifesto-watermark" aria-hidden="true">
          ✳
        </span>
        <div className="smh-container smh-manifesto-inner">
          <div className="smh-manifesto-head">
            <p className="smh-eyebrow smh-eyebrow-light">
              <span className="smh-eyebrow-bar" /> Our philosophy
            </p>
            <Link className="smh-link-light" href="/about">
              About SAHIL Multimedia <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="smh-manifesto-lines">
            {agencyPhilosophy.map((line, i) => {
              const words = line.replace(/\.$/, "").split(" ");
              const lastWord = words.pop();
              return (
                <div className="smh-manifesto-row" key={line}>
                  <span className="smh-manifesto-idx">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>
                    {words.join(" ")} <em>{lastWord}.</em>
                  </p>
                </div>
              );
            })}
          </div>

          <div className="smh-pillars-ledger">
            {capabilityPillars.map((pillar) => {
              const Icon = getSiteIcon(pillar.icon);
              return (
                <article className="smh-pillar-col" key={pillar.title}>
                  <div className="smh-pillar-head">
                    <span className="smh-pillar-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <small>{pillar.eyebrow}</small>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <ul>
                    {pillar.items.slice(0, 4).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link className="smh-pillar-link" href={pillar.href}>
                    Explore pillar <ArrowUpRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Asymmetric Selected Work Magazine Spread */}
      <section className="smh-work page-gutter">
        <div className="smh-container">
          <div className="smh-section-top">
            <div>
              <p className="smh-eyebrow">
                <span className="smh-eyebrow-bar" /> Selected work &amp; creatives
              </p>
              <h2 className="smh-h2">
                Good work kept in <em>good company.</em>
              </h2>
            </div>
            <Link className="smh-outline-link" href="/projects">
              All projects &amp; creatives <ArrowUpRight size={16} />
            </Link>
          </div>

          {featuredWork.length > 0 && (
            <div className="smh-work-spread">
              {featuredWork.map((work, i) => {
                const isLead = i === 0;
                return (
                  <Link
                    href="/projects"
                    key={work.slug}
                    className={`smh-work-tile ${
                      isLead ? "smh-work-lead" : "smh-work-side"
                    } smh-accent-${work.accent}`}
                  >
                    {work.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={work.imageUrl}
                        alt={work.title}
                        className="smh-work-img"
                      />
                    )}
                    <div className="smh-work-rings" aria-hidden="true" />
                    <div className="smh-work-top">
                      <span>{work.category}</span>
                      <small>{work.publishedDate}</small>
                    </div>
                    <div className="smh-work-bottom">
                      <h3>{work.clientName}</h3>
                      <p>{isLead ? work.summary : work.title}</p>
                      <div className="smh-work-meta">
                        <div className="smh-work-tags">
                          {work.tags.slice(0, isLead ? 3 : 2).map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <span className="smh-work-go">
                          Discover <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="smh-partners-ribbon" aria-label="Businesses we have supported">
            <span className="smh-partners-label">Trusted partners</span>
            <div className="smh-partners-list">
              {partnerNames.map((name) => (
                <strong key={name}>{name}</strong>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Asymmetric Bento: Why SAHIL */}
      <section className="smh-why page-gutter">
        <div className="smh-container">
          <div className="smh-why-head">
            <div>
              <p className="smh-eyebrow">
                <span className="smh-eyebrow-bar" /> Why SAHIL Multimedia
              </p>
              <h2 className="smh-h2">
                Big thinking. <em>Solid execution.</em>
              </h2>
            </div>
            <div className="smh-why-quote">
              <p>
                “People first. Progress always — listening carefully, getting
                the details right, and staying by your side as you grow.”
              </p>
              <small>SAHIL Multimedia · Dombivli (East), Thane</small>
            </div>
          </div>

          <div className="smh-why-ledger">
            {whyChooseItems.map((item, idx) => {
              const Icon = getSiteIcon(item.icon);
              return (
                <article className="smh-why-cell" key={item.title}>
                  <div className="smh-why-cell-top">
                    <span className="smh-why-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.75} />
                    </span>
                    <small>{String(idx + 1).padStart(2, "0")}</small>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Interactive 5-Stage Process Rail */}
      <section className="smh-process page-gutter">
        <div className="smh-container">
          <div className="smh-section-top">
            <div>
              <p className="smh-eyebrow">
                <span className="smh-eyebrow-bar" /> How we work
              </p>
              <h2 className="smh-h2">
                Five clear steps, <em>zero guesswork.</em>
              </h2>
            </div>
            <p className="smh-body-muted smh-top-desc">
              Click through any stage to see how we move from initial discovery
              to measurable momentum.
            </p>
          </div>
          <ProcessRail steps={processSteps} />
        </div>
      </section>

      {/* 8. Split Solutions Directory + Industries Wall */}
      <section className="smh-solutions-band page-gutter">
        <div className="smh-container smh-dual-grid">
          <div className="smh-dual-col">
            <p className="smh-eyebrow">
              <span className="smh-eyebrow-bar" /> Ready-to-tailor setups
            </p>
            <h2 className="smh-h2-sm">
              Focused digital <em>workflows.</em>
            </h2>
            <div className="smh-solutions-list">
              {digitalSolutions.map((solution) => {
                const Icon = getSiteIcon(solution.icon);
                return (
                  <Link
                    href={solution.href}
                    className="smh-solution-row"
                    key={solution.title}
                  >
                    <span className="smh-solution-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    <span className="smh-solution-copy">
                      <strong>{solution.title}</strong>
                      <small>{solution.badge}</small>
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="smh-dual-col smh-industries-panel">
            <p className="smh-eyebrow">
              <span className="smh-eyebrow-bar" /> Markets we know
            </p>
            <h2 className="smh-h2-sm">
              Built across <em>industries.</em>
            </h2>
            <p className="smh-body-muted">
              From industrial manufacturing and electrical switchgears to retail,
              education, and consulting firms — we shape strategy around how your
              buyers decide.
            </p>
            <div className="smh-industries-cloud">
              {industriesServed.map((industry, idx) => (
                <span
                  className={`smh-ind-tag${idx % 4 === 0 ? " is-accent" : ""}`}
                  key={industry}
                >
                  {industry}
                </span>
              ))}
            </div>
            <Link className="smh-inline-cta" href="/contact">
              Tell us about your industry <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Magazine Insights Spread (Live from Blog Store) */}
      {leadPost && (
        <section className="smh-insights page-gutter">
          <div className="smh-container">
            <div className="smh-section-top">
              <div>
                <p className="smh-eyebrow">
                  <span className="smh-eyebrow-bar" /> Insights &amp; journal
                </p>
                <h2 className="smh-h2">
                  Fresh thinking from <em>our blog.</em>
                </h2>
              </div>
              <Link className="smh-outline-link" href="/blog">
                View all articles <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="smh-journal-grid">
              <Link
                href={`/blog/${leadPost.slug}`}
                className={`smh-journal-lead smh-accent-${leadPost.accent}`}
              >
                {leadPost.coverImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={leadPost.coverImageUrl}
                    alt={leadPost.title}
                    className="smh-work-img"
                  />
                )}
                <div className="smh-work-rings" aria-hidden="true" />
                <div className="smh-journal-lead-top">
                  <span className="smh-j-badge">{leadPost.category}</span>
                  <span>Featured guide</span>
                </div>
                <div className="smh-journal-lead-body">
                  <div className="smh-j-meta">
                    <span>
                      <Calendar size={13} aria-hidden="true" />
                      {leadPost.publishedDate}
                    </span>
                    <span>
                      <Clock size={13} aria-hidden="true" />
                      {leadPost.readTime}
                    </span>
                  </div>
                  <h3>{leadPost.title}</h3>
                  <p>{leadPost.excerpt}</p>
                  <span className="smh-work-go">
                    Read article <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>

              <div className="smh-journal-stack">
                {sidePosts.map((post) => (
                  <Link
                    href={`/blog/${post.slug}`}
                    className="smh-journal-row"
                    key={post.slug}
                  >
                    <div className="smh-journal-row-top">
                      <span className="smh-j-cat">{post.category}</span>
                      <span className="smh-j-time">{post.readTime}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="smh-journal-row-foot">
                      <small>{post.publishedDate}</small>
                      <span className="smh-j-read">
                        Read <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10. Split Editorial FAQ */}
      <section className="smh-faqs page-gutter" id="faqs">
        <div className="smh-container smh-faq-split">
          <div className="smh-faq-sticky">
            <p className="smh-eyebrow">
              <span className="smh-eyebrow-bar" /> Questions
            </p>
            <h2 className="smh-h2">
              Straight answers before <em>we begin.</em>
            </h2>
            <p className="smh-body-muted">
              Still wondering about scope, timelines, or the right service mix?
              Reach our team directly.
            </p>
            <div className="smh-faq-contact">
              <a href="mailto:sales@sahilmultimedia.com">
                <Mail size={15} aria-hidden="true" />
                sales@sahilmultimedia.com
              </a>
              <a href="tel:+919820710392">
                <Phone size={15} aria-hidden="true" />
                +91 98207 10392
              </a>
            </div>
          </div>

          <div className="smh-faq-accordion">
            {agencyFaqs.map((faq, idx) => (
              <details className="smh-faq-row" key={faq.question}>
                <summary>
                  <span className="smh-faq-q">
                    <small>{String(idx + 1).padStart(2, "0")}</small>
                    <strong>{faq.question}</strong>
                  </span>
                  <span className="smh-faq-plus" aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Poster CTA Finale */}
      <section className="smh-cta page-gutter">
        <div className="smh-container smh-cta-inner">
          <span className="smh-cta-sculpture" aria-hidden="true">
            ✳
          </span>
          <div className="smh-cta-copy">
            <p className="smh-eyebrow">
              <span className="smh-eyebrow-bar" /> Ready when you are
            </p>
            <h2>
              Let’s make your next move <em>matter.</em>
            </h2>
            <p>
              Tell us what you’re building or fixing. We’ll respond with a
              clear, practical next step — no fluff, no pressure.
            </p>
          </div>
          <div className="smh-cta-actions">
            <PaperPlaneButton
              className="smh-btn-cta"
              href="/contact"
              sentLabel="Sent"
            >
              Start a conversation <ArrowRight size={17} />
            </PaperPlaneButton>
            <Link className="smh-cta-sub" href="/services">
              Browse all {services.length} services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
