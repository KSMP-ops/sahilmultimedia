import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";
import { getSiteIcon } from "../../components/ui/SiteIcon";
import { services } from "../../data/services";
import {
  agencyPhilosophy,
  industriesServed,
  processSteps,
  whyChooseItems,
} from "../../data/siteContent";

export const metadata: Metadata = {
  title: "About | SAHIL Multimedia",
  description:
    "Meet SAHIL Multimedia, a full-service digital partner in Mumbai and Thane helping businesses grow through strategy, design, marketing, software, and compliance.",
};

const principles = [
  {
    title: "People first",
    description:
      "Good digital work begins with understanding the people who use it and the teams who depend on it.",
  },
  {
    title: "Useful by design",
    description:
      "We make considered choices that keep your digital tools clear, practical, and easy to use.",
  },
  {
    title: "Progress together",
    description:
      "We work alongside you to turn business goals into steady, meaningful progress.",
  },
];

const glanceStats = [
  { value: "15+", label: "Years of directors’ experience" },
  { value: "200+", label: "Businesses supported" },
  { value: `${services.length}+`, label: "Digital & consulting capabilities" },
  { value: "Pan-India", label: "Rooted in Mumbai & Thane" },
];

export default function AboutPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">About SAHIL Multimedia</p>
        <h1>
          A thoughtful partner for your next <em>big idea.</em>
        </h1>
        <p className="inner-lead">
          We bring strategy, design, marketing, technology, and compliance
          together to help businesses make their next digital move with
          confidence.
        </p>
      </section>

      <section className="about-section about-page-section page-gutter">
        <div className="about-visual">
          <div className="about-visual-card">
            <span className="about-visual-mark" aria-hidden="true">
              <Image
                src="/images/sahil-logo-icon.png"
                alt=""
                width={92}
                height={76}
              />
            </span>
            <span className="eyebrow">A thoughtful digital partner</span>
            <p>
              People first.
              <br />
              <em>Progress always.</em>
            </p>
            <span className="about-visual-caption">
              Strategy · Design · Technology
            </span>
          </div>
        </div>
        <div className="about-copy">
          <h2>
            Built around
            <br />
            your next <em>big idea.</em>
          </h2>
          <p>
            In today’s fast-moving digital landscape, having a practical partner
            who understands both marketing and technology makes all the
            difference. SAHIL Multimedia brings websites, mobile apps, SEO, GEO
            &amp; AIO, paid campaigns, social media, business software, and
            certification consulting into one cohesive plan.
          </p>
          <p>
            With more than 15 years of directors&apos; experience and over 200
            businesses supported, we pair business-minded thinking with clear,
            useful customer experiences tailored to every stage of growth.
          </p>
          <ul className="bw-philosophy-list">
            {agencyPhilosophy.map((line) => (
              <li key={line}>
                <Check size={15} aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <Link className="text-link" href="/contact">
            Let&apos;s build something useful{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="sm-glance page-gutter" aria-label="SAHIL Multimedia at a glance">
        <div className="sm-glance-grid sm-container">
          {glanceStats.map((stat) => (
            <div className="sm-glance-card" key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="principles-section section-pad page-gutter">
        <div className="section-topline">
          <div className="section-heading">
            <p className="eyebrow">How we work</p>
            <h2>
              Clear thinking.
              <br />
              Meaningful progress.
            </h2>
          </div>
        </div>
        <div className="principles-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sm-band sm-band-lilac page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Why choose us</p>
            <h2>
              One team, built around <em>outcomes.</em>
            </h2>
          </div>
          <p>
            From strategy before activity to honest reporting, here’s what keeps
            clients working with us long term.
          </p>
        </div>
        <div className="bw-why-grid sm-container">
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

      <section className="sm-band sm-band-white page-gutter">
        <div className="sm-band-head">
          <div>
            <p className="eyebrow">Our process</p>
            <h2>
              How we work with <em>you.</em>
            </h2>
          </div>
          <p>
            A repeatable five-step flow connecting discovery, planning, creation,
            optimization, and review.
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
            <p className="eyebrow">Industries served</p>
            <h2>
              Experience across <em>sectors.</em>
            </h2>
          </div>
          <p>
            We adapt strategy and execution to match how buyers evaluate options
            in your specific industry.
          </p>
        </div>
        <div className="bw-industry-grid sm-container">
          {industriesServed.map((industry) => (
            <div className="bw-industry-pill" key={industry}>
              <span>{industry}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Let&apos;s make progress</p>
          <h2>Have an idea you&apos;re ready to move on?</h2>
        </div>
        <PaperPlaneButton
          className="button button-dark"
          href="/contact"
          sentLabel="Sent"
        >
          Get in touch <ArrowUpRight size={16} aria-hidden="true" />
        </PaperPlaneButton>
      </section>
    </main>
  );
}
