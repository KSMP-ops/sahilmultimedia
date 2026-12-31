"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { getSiteIcon } from "../ui/SiteIcon";
import type { ServiceIconName } from "../../data/services";
import type { ProcessStep } from "../../data/siteContent";

export interface SpotlightService {
  slug: string;
  icon: ServiceIconName;
  homeTitle: string;
  summary: string;
  detail: string;
  tags: string;
  highlights: string[];
}

export function ServicesSpotlight({ services }: { services: SpotlightService[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] ?? services[0];
  const ActiveIcon = getSiteIcon(active.icon);

  return (
    <div className="smh-services-split">
      <div className="smh-services-sticky">
        <p className="smh-eyebrow">
          <span className="smh-eyebrow-bar" /> Interactive index · {services.length} disciplines
        </p>
        <h2 className="smh-h2">
          Everything your brand needs, <em>under one roof.</em>
        </h2>
        <p className="smh-body-muted">
          Hover or tap any discipline to preview what’s inside — then open the
          full blueprint.
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            className="smh-spotlight-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="smh-spotlight-top">
              <span className="smh-spotlight-icon" aria-hidden="true">
                <ActiveIcon size={22} strokeWidth={1.7} />
              </span>
              <span className="smh-spotlight-num">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(services.length).padStart(2, "0")}
              </span>
            </div>
            <h3>{active.homeTitle}</h3>
            <p className="smh-spotlight-summary">{active.summary}</p>
            <ul className="smh-spotlight-list">
              {active.highlights.map((item) => (
                <li key={item}>
                  <Check size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="smh-spotlight-foot">
              <small>{active.tags}</small>
              <Link className="smh-spotlight-cta" href={`/services/${active.slug}`}>
                Explore service <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="smh-service-ledger" role="list">
        {services.map((service, index) => {
          const isActive = index === activeIndex;
          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              role="listitem"
              className={`smh-ledger-row${isActive ? " is-active" : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <span className="smh-ledger-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="smh-ledger-main">
                <strong>{service.homeTitle}</strong>
                <small>{service.tags}</small>
              </span>
              <span className="smh-ledger-arrow" aria-hidden="true">
                <ArrowUpRight size={20} strokeWidth={1.75} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

const stageExtras: Record<string, { focus: string; output: string }> = {
  "01": {
    focus: "Business goals, audience research & current digital audit",
    output: "Clear opportunity map & priority checklist",
  },
  "02": {
    focus: "Scope, channels, messaging & realistic delivery milestones",
    output: "Agreed roadmap tied to measurable goals",
  },
  "03": {
    focus: "UX design, code, content, creatives, software & filings",
    output: "Review-ready assets built for speed & clarity",
  },
  "04": {
    focus: "Clean launch, QA checks, tracking & continuous refinement",
    output: "Live digital ecosystem performing smoothly",
  },
  "05": {
    focus: "Plain-language metrics review & next-quarter improvements",
    output: "Transparent progress report & clear next moves",
  },
};

export function ProcessRail({ steps }: { steps: ProcessStep[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex] ?? steps[0];
  const extra = stageExtras[current.number] ?? {
    focus: "Structured collaboration around your goals",
    output: "Clear next step ready for action",
  };
  const progressPct = ((activeIndex + 1) / steps.length) * 100;

  return (
    <div className="smh-process-wrap">
      <div className="smh-process-track" aria-hidden="true">
        <motion.span
          className="smh-process-track-fill"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="smh-process-tabs" role="tablist" aria-label="Working process stages">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isDone = index < activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`smh-process-tab${isActive ? " is-active" : ""}${
                isDone ? " is-done" : ""
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="smh-process-tab-num">{step.number}</span>
              <span className="smh-process-tab-title">{step.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.number}
          className="smh-process-stage"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="smh-process-stage-left">
            <span className="smh-stage-ghost">{current.number}</span>
            <div>
              <p className="smh-eyebrow">Stage {current.number} of {String(steps.length).padStart(2, "0")}</p>
              <h3>{current.title}</h3>
              <p>{current.description}</p>
            </div>
          </div>

          <div className="smh-process-stage-right">
            <div className="smh-stage-meta">
              <small>Primary focus</small>
              <strong>{extra.focus}</strong>
            </div>
            <div className="smh-stage-meta">
              <small>What you receive</small>
              <strong>{extra.output}</strong>
            </div>
            {activeIndex < steps.length - 1 ? (
              <button
                type="button"
                className="smh-stage-next"
                onClick={() => setActiveIndex((prev) => Math.min(prev + 1, steps.length - 1))}
              >
                Next stage: {steps[activeIndex + 1].title} <ArrowRight size={15} />
              </button>
            ) : (
              <Link className="smh-stage-next" href="/contact">
                Start at Stage 01 <ArrowUpRight size={15} />
              </Link>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
