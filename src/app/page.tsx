import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar, Check, ChevronDown, Clock } from "lucide-react";
import PaperPlaneButton from "../components/ui/PaperPlaneButton";
import { getSiteIcon } from "../components/ui/SiteIcon";
import { blogPosts } from "../data/blog";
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

export const metadata: Metadata = {
  title: "SAHIL Multimedia | Digital Solutions for Growing Businesses",
  description:
    "Web development, SEO, GEO & AIO, PPC, social media, mobile apps, video production, marketplace management, business software and certification consulting in Mumbai and Thane.",
};

const clients = [
  "Costa Power Industries",
  "Kalyani SwitchGears",
  "Ophais Electric India",
];

export default function Home() {
  return (
    <main className="bw-home">
      <section className="bw-hero page-gutter">
        <div className="bw-hero-copy">
          <p className="bw-eyebrow">
            <span /> Digital partner · Mumbai &amp; Thane
          </p>
          <h1>
            Your success
            <br />
            story starts <em>now.</em>
          </h1>
          <p className="bw-lead">
            We bring strategy, design, marketing, and technology together to help
            your business get noticed, work smarter, and grow with confidence.
          </p>
          <div className="bw-actions">
            <PaperPlaneButton className="bw-button" href="/contact" sentLabel="Sent">
              Let’s talk <ArrowRight size={17} />
            </PaperPlaneButton>
            <Link className="bw-secondary" href="/services">
              Explore our services <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="bw-hero-tags" aria-label="Quick service links">
            {heroServiceTags.map((tag) => (
              <Link className="bw-hero-tag" href={tag.href} key={tag.label}>
                {tag.label}
              </Link>
            ))}
          </div>
          <div className="bw-hero-note">
            <span className="bw-dot" /> Thoughtful digital solutions · Built around
            your business
          </div>
        </div>
        <div className="bw-hero-art">
          <div className="bw-art-orbit" />
          <div className="bw-art-card">
            <div className="bw-art-top">
              <span>SAHIL MULTIMEDIA</span>
              <span>
                IDEAS INTO IMPACT <i />
              </span>
            </div>
            <div className="bw-art-center">
              <div className="bw-art-logo-badge">
                <Image
                  src="/images/sahil-logo-icon.png"
                  alt="SAHIL Multimedia"
                  width={186}
                  height={153}
                  priority
                />
              </div>
              <span>Digital, made meaningful.</span>
            </div>
            <div className="bw-art-bottom">
              <strong>
                Make your next move <em>matter.</em>
              </strong>
            </div>
          </div>
          <div className="bw-art-sticker">
            <b>15+</b>
            <span>
              years of
              <br />
              experience
            </span>
          </div>
        </div>
      </section>

      <section className="bw-trust page-gutter">
        <div>
          <strong>
            Good work starts
            <br />
            with good company.
          </strong>
          <span>Trusted by growing businesses</span>
        </div>
        {clients.map((client) => (
          <div className="bw-client" key={client}>
            <small>PARTNER</small>
            <b>{client}</b>
          </div>
        ))}
      </section>

      <section className="bw-intro page-gutter">
        <div className="bw-intro-visual">
          <span className="bw-visual-tag">STRATEGY · DESIGN · TECHNOLOGY</span>
          <div className="bw-sun">✳</div>
          <div className="bw-visual-words">
            Build a
            <br />
            <em>stronger</em>
            <br />
            business.
          </div>
          <span className="bw-visual-foot">A digital partner for what’s next</span>
        </div>
        <div className="bw-intro-copy">
          <p className="bw-eyebrow">A little about us</p>
          <h2>
            Digital that works
            <br />
            as hard as <em>you do.</em>
          </h2>
          <p>
            We’re SAHIL Multimedia, a hands-on digital partner helping businesses
            in Mumbai, Thane, and across India bring their next idea to life. From
            fast websites and mobile apps to SEO, GEO, performance campaigns,
            software, and compliance, we make the complicated feel clear.
          </p>
          <p>
            Our team pairs practical experience with a people-first approach, so
            every project has a purpose and every detail moves you forward.
          </p>
          <ul className="bw-philosophy-list">
            {agencyPhilosophy.map((line) => (
              <li key={line}>
                <Check size={15} aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <Link className="bw-textlink" href="/about">
            Get to know us <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="bw-services page-gutter">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">What do we do?</p>
            <h2>
              Everything starts with
              <br />a <em>good plan.</em>
            </h2>
          </div>
          <p>
            Bring the right digital pieces together with one team by your side. We
            shape integrated marketing, web, software, and compliance plans around
            your goals, your customers, and the way you work.
          </p>
        </div>
        <div className="bw-service-grid bw-service-grid-expanded">
          {services.map((service) => {
            const Icon = getSiteIcon(service.icon);
            return (
              <Link
                className="bw-service"
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <div className="bw-service-head bw-service-head-icon">
                  <span className="bw-service-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                  <ArrowUpRight size={18} />
                </div>
                <h3>{service.homeTitle}</h3>
                <p>{service.summary}</p>
                <small>{service.tags}</small>
              </Link>
            );
          })}
        </div>
        <Link className="bw-all-link" href="/services">
          See all {services.length} services <ArrowRight size={16} />
        </Link>
      </section>

      <section className="bw-capabilities page-gutter">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">Capabilities</p>
            <h2>
              We turn ideas into
              <br />
              digital <em>reality.</em>
            </h2>
          </div>
          <p>
            Strategy, creative, development, paid growth, and compliance working
            side by side — so every channel reinforces the next.
          </p>
        </div>
        <div className="bw-capabilities-grid">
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

      <section className="bw-approach page-gutter">
        <div className="bw-approach-copy">
          <p className="bw-eyebrow">Why choose SAHIL Multimedia?</p>
          <h2>
            Big thinking.
            <br />
            <em>Solid execution.</em>
          </h2>
          <p>
            Good results come from listening first, getting the details right, and
            staying by your side as you grow. That’s how we work: open
            conversations, clear plans, and dependable delivery.
          </p>
          <ul>
            <li>
              <Check size={16} /> A team that understands your business
            </li>
            <li>
              <Check size={16} /> Practical strategy, made for your goals
            </li>
            <li>
              <Check size={16} /> Reliable support from start to launch
            </li>
          </ul>
          <PaperPlaneButton className="bw-button" href="/contact" sentLabel="Sent">
            Get in touch <ArrowRight size={16} />
          </PaperPlaneButton>
        </div>
        <div className="bw-stats">
          <div className="bw-stat-large">
            <span>Experience that adds up</span>
            <b>
              15<sup>+</sup>
            </b>
            <small>years of directors’ experience</small>
            <i>✳</i>
          </div>
          <div className="bw-stat">
            <b>
              200<sup>+</sup>
            </b>
            <span>businesses supported</span>
          </div>
          <div className="bw-stat">
            <b>
              {services.length}
              <sup>+</sup>
            </b>
            <span>specialized digital services</span>
          </div>
          <div className="bw-stat bw-stat-wide">
            <span>Built on long-term partnerships</span>
            <b>
              People first. <em>Progress always.</em>
            </b>
          </div>
        </div>
      </section>

      <section className="bw-why-section page-gutter">
        <div className="bw-why-grid">
          {whyChooseItems.map((item) => {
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

      <section className="bw-process page-gutter">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">Our process</p>
            <h2>
              How we work
              <br />
              with <em>you.</em>
            </h2>
          </div>
          <p>
            A simple, repeatable process that keeps strategy, execution, launch,
            and reporting connected from day one.
          </p>
        </div>
        <div className="bw-process-grid">
          {processSteps.map((step) => (
            <article className="bw-process-card" key={step.number}>
              <span className="bw-process-num">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bw-solutions page-gutter">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">Focused digital solutions</p>
            <h2>
              Smart setups built for
              <br />
              everyday <em>growth.</em>
            </h2>
          </div>
          <p>
            Beyond core services, we help businesses roll out practical digital
            workflows — from B2B LinkedIn authority and WhatsApp catalogues to CRM,
            HR, and chatbot systems.
          </p>
        </div>
        <div className="bw-solutions-grid">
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

      <section className="bw-industries page-gutter">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">Industries</p>
            <h2>
              Industries we
              <br />
              work <em>with.</em>
            </h2>
          </div>
          <p>
            Our work spans industrial, B2B, retail, and service sectors. Tell us
            about your market and we’ll share how we’d approach it.
          </p>
        </div>
        <div className="bw-industry-grid">
          {industriesServed.map((industry) => (
            <div className="bw-industry-pill" key={industry}>
              <span>{industry}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      <section className="bw-work page-gutter">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">Selected work</p>
            <h2>
              Good company
              <br />
              to <em>keep.</em>
            </h2>
          </div>
          <Link className="bw-textlink" href="/projects">
            See our projects <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="bw-work-grid">
          {clients.map((client, i) => (
            <Link
              href="/projects"
              className={`bw-work-card bw-work-${i + 1}`}
              key={client}
            >
              <span>PROJECT</span>
              <b>{client}</b>
              <small>
                Discover the project <ArrowUpRight size={15} />
              </small>
            </Link>
          ))}
        </div>
      </section>

      <section className="bw-testimonial page-gutter">
        <p className="bw-eyebrow">A note from our clients</p>
        <div className="bw-quote-mark">“</div>
        <blockquote>
          We partner with businesses that care about what they do. Their trust is
          what keeps us curious, thoughtful and committed to doing our best work.
        </blockquote>
        <div className="bw-quote-by">
          <span className="bw-quote-avatar">SM</span>
          <span>
            <b>SAHIL Multimedia</b>
            <small>Building better business, together</small>
          </span>
        </div>
      </section>

      <section className="bw-insights page-gutter">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">Insights &amp; blog</p>
            <h2>
              Latest guides from
              <br />
              our <em>blog.</em>
            </h2>
          </div>
          <Link className="bw-textlink" href="/blog">
            View all blog posts <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="blog-grid sm-container">
          {blogPosts.slice(0, 3).map((post) => (
            <Link
              className="blog-card"
              href={`/blog/${post.slug}`}
              key={post.slug}
            >
              <div className={`blog-card-cover blog-accent-${post.accent}`}>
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
      </section>

      <section className="bw-faqs page-gutter" id="faqs">
        <div className="bw-section-head">
          <div>
            <p className="bw-eyebrow">Questions</p>
            <h2>
              Straight answers before
              <br />
              we <em>begin.</em>
            </h2>
          </div>
          <p>
            Clear answers about working with SAHIL Multimedia, digital marketing,
            SEO, GEO &amp; AIO, web development, software, and compliance.
          </p>
        </div>
        <div className="bw-faq-list">
          {agencyFaqs.map((faq) => (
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

      <section className="bw-cta page-gutter">
        <div>
          <p className="bw-eyebrow">Have a project?</p>
          <h2>
            Let’s talk &amp; grow
            <br />
            your <em>business.</em>
          </h2>
          <p>
            Tell us what you’re working towards. We’ll help you figure out a clear
            next step.
          </p>
        </div>
        <PaperPlaneButton
          className="bw-button bw-button-dark"
          href="/contact"
          sentLabel="Sent"
        >
          Start a conversation <ArrowRight size={17} />
        </PaperPlaneButton>
        <span className="bw-cta-star">✳</span>
      </section>
    </main>
  );
}
