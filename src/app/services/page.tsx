import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";
import { getSiteIcon } from "../../components/ui/SiteIcon";
import { services } from "../../data/services";
import {
  agencyFaqs,
  capabilityPillars,
  digitalSolutions,
  processSteps,
} from "../../data/siteContent";

export const metadata: Metadata = {
  title: "Services | SAHIL Multimedia",
  description:
    "Explore web development, SEO, GEO & AIO, PPC, social media & LinkedIn marketing, mobile apps, video production, marketplace management, business software, and ISO & trademark consulting from SAHIL Multimedia.",
};

export default function ServicesPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">What we do</p>
        <h1>
          Digital work that moves your business <em>forward.</em>
        </h1>
        <p className="inner-lead">
          From your first website and AI-ready search visibility to paid growth,
          mobile apps, business software, and compliance — tap any service below
          to explore how it works and why it matters.
        </p>
      </section>

      <section className="services-section inner-section page-gutter">
        <div className="services-grid services-grid-expanded">
          {services.map((service) => {
            const Icon = getSiteIcon(service.icon);
            return (
              <Link
                className="service-card service-detail-card service-detail-link"
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <div className="service-card-top">
                  <span className="service-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                </div>
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
                <p className="service-detail-copy">{service.detail}</p>
                <span className="service-card-tags">{service.tags}</span>
                <span className="service-card-cta">
                  Explore {service.title.toLowerCase()}{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sm-band sm-band-white page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2>
              Everything connected under <em>one roof.</em>
            </h2>
          </div>
          <p>
            Our teams combine development, visibility, performance, and
            compliance so each part strengthens the rest.
          </p>
        </div>
        <div className="bw-capabilities-grid sm-container">
          {capabilityPillars.map((pillar, index) => {
            const Icon = getSiteIcon(pillar.icon);
            return (
              <article
                className={`bw-capability-card bw-capability-${index + 1}`}
                key={pillar.title}
              >
                <div className="bw-capability-top">
                  <span className="bw-capability-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <span>{pillar.eyebrow}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <ul>
                  {pillar.items.map((item) => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link className="bw-capability-link" href={pillar.href}>
                  Explore capability <ArrowUpRight size={15} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="sm-band sm-band-lilac page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Focused digital solutions</p>
            <h2>
              Ready-to-tailor <em>workflows.</em>
            </h2>
          </div>
          <p>
            Targeted setups designed to solve common sales, customer support, HR,
            and compliance needs quickly.
          </p>
        </div>
        <div className="bw-solutions-grid sm-container">
          {digitalSolutions.map((solution) => {
            const Icon = getSiteIcon(solution.icon);
            return (
              <Link
                className="bw-solution-card"
                href={solution.href}
                key={solution.title}
              >
                <div className="bw-solution-top">
                  <span className="bw-service-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                  <small>{solution.badge}</small>
                </div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                <span className="bw-solution-cta">
                  {solution.ctaLabel} <ArrowUpRight size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sm-band sm-band-white page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Our process</p>
            <h2>
              Simple, structured, <em>dependable.</em>
            </h2>
          </div>
          <p>
            Every engagement follows five clear stages so you always know what’s
            happening and what comes next.
          </p>
        </div>
        <div className="bw-process-grid sm-container">
          {processSteps.map((step) => (
            <article className="bw-process-card" key={step.number}>
              <span className="bw-process-num">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sm-band sm-band-lilac page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>
              Good to know before we <em>start.</em>
            </h2>
          </div>
        </div>
        <div className="bw-faq-list sm-container">
          {agencyFaqs.slice(0, 6).map((faq) => (
            <details className="bw-faq-item" key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Your next move starts here</p>
          <h2>Tell us what you&apos;re working on.</h2>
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
