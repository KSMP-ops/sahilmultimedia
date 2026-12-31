export type BlogCategory =
  | "SEO & GEO"
  | "Web Development"
  | "Digital Marketing"
  | "Business Software"
  | "Compliance & IP";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedDate: string;
  readTime: string;
  accent: "purple" | "orange" | "plum";
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedServiceSlugs: string[];
  coverImageUrl?: string;
  status?: "published" | "draft";
  createdAt?: string;
  updatedAt?: string;
}

export const blogCategories: BlogCategory[] = [
  "SEO & GEO",
  "Web Development",
  "Digital Marketing",
  "Business Software",
  "Compliance & IP",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "geo-and-aio-vs-traditional-seo",
    title: "GEO & AIO vs Traditional SEO: What Growing Businesses Should Do Now",
    excerpt:
      "Search is shifting toward AI summaries and conversational answers. Here is how Generative Engine Optimization builds on classic SEO without replacing it.",
    category: "SEO & GEO",
    publishedDate: "22 Dec 2026",
    readTime: "6 min read",
    accent: "purple",
    tags: ["SEO", "GEO", "AI Overviews"],
    keyTakeaways: [
      "Strong technical SEO, fast pages, and clear structure remain the foundation for AI search visibility.",
      "Answer-first headings, concise FAQs, and consistent brand facts make content easier for AI tools to cite.",
      "Pair classic keyword mapping with real buyer comparison and how-to questions.",
    ],
    sections: [
      {
        heading: "Why search visibility is evolving",
        paragraphs: [
          "Buyers increasingly start their research with conversational questions and AI-generated summaries before clicking into individual websites. That does not mean traditional search engine optimization is obsolete — it means clarity, structure, and credibility now carry even more weight.",
          "Generative Engine Optimization (GEO) and AI Overview Optimization (AIO) focus on organizing your website so both search engines and AI assistants can accurately understand what you offer, who you serve, and why your business is trustworthy.",
        ],
      },
      {
        heading: "Where SEO and GEO overlap",
        paragraphs: [
          "The good news for small and mid-sized businesses is that most GEO fundamentals reinforce good SEO hygiene rather than forcing a complete rebuild.",
        ],
        bullets: [
          "Clean heading hierarchy (one clear H1, descriptive H2 and H3 subheadings).",
          "Fast mobile-friendly pages with readable copy and descriptive internal links.",
          "Consistent business details (name, services, city, contact info) across your website and profiles.",
          "Helpful, original service pages that reflect real experience instead of thin keyword stuffing.",
        ],
      },
      {
        heading: "Practical steps to add GEO & AIO today",
        paragraphs: [
          "Start with your highest-value service pages and frequently asked questions. Instead of burying direct answers under long introductions, state the answer plainly in one or two sentences and follow with useful context.",
          "Include specific scope details, industries served, and realistic timelines so both human visitors and automated answer engines can verify what makes your business the right fit.",
        ],
      },
    ],
    relatedServiceSlugs: ["geo-aio-optimization", "digital-marketing"],
  },
  {
    slug: "how-to-plan-a-business-website-that-converts",
    title: "How to Plan a Business Website That Turns Visits into Real Enquiries",
    excerpt:
      "A sharp layout alone does not generate leads. Learn the five core building blocks every corporate and ecommerce website needs before launch.",
    category: "Web Development",
    publishedDate: "15 Dec 2026",
    readTime: "5 min read",
    accent: "orange",
    tags: ["Web Design", "UX/UI", "Conversions"],
    keyTakeaways: [
      "Visitors should understand what you do, who you help, and what to click next within five seconds.",
      "Mobile usability and fast load speed directly affect both enquiry rates and search rankings.",
      "Dedicated service pages outperform cramming every capability onto one generic page.",
    ],
    sections: [
      {
        heading: "Lead with clarity, not jargon",
        paragraphs: [
          "Many business websites try to sound impressive and end up leaving visitors guessing. Before writing code or picking colours, write a plain-language summary covering what you sell, which customers you serve, and the main action you want visitors to take.",
        ],
      },
      {
        heading: "Design around real buyer questions",
        paragraphs: [
          "Prospects check your website to reduce risk. Answering their practical questions openly builds confidence faster than vague marketing claims.",
        ],
        bullets: [
          "Clear breakdown of services, deliverables, or product categories.",
          "Evidence of real work, industries served, or long-term client relationships.",
          "Straightforward FAQs addressing scope, timelines, and support.",
          "Accessible contact details, phone/email links, and a short enquiry form.",
        ],
      },
      {
        heading: "Treat launch as the starting line",
        paragraphs: [
          "Once live, test forms across mobile devices, review page speed, and monitor which pages bring enquiries. Regular content refinements and small UX improvements keep your website working hard long after launch day.",
        ],
      },
    ],
    relatedServiceSlugs: ["web-development", "mobile-app-development"],
  },
  {
    slug: "seo-vs-ppc-which-channel-first",
    title: "SEO vs PPC: Choosing the Right Growth Mix for Your Business",
    excerpt:
      "Deciding between organic search and paid campaigns? Compare speed, budget control, and long-term value to build a balanced plan.",
    category: "Digital Marketing",
    publishedDate: "08 Dec 2026",
    readTime: "5 min read",
    accent: "plum",
    tags: ["PPC", "SEO", "Lead Generation"],
    keyTakeaways: [
      "PPC brings faster visibility and precise budget control for launches and high-intent offers.",
      "SEO compounds over time, lowering dependence on continuous ad spend for core searches.",
      "Running focused landing pages with both channels strengthens data, messaging, and enquiry quality.",
    ],
    sections: [
      {
        heading: "When PPC should lead",
        paragraphs: [
          "If you are launching a new service, entering a new city, or need qualified enquiries quickly while organic rankings build, Pay-Per-Click (PPC) gives you immediate reach. You choose exact keywords, target locations, and daily spend limits from day one.",
          "To avoid wasted budget, pair every campaign with negative keyword filtering, clear conversion tracking, and a dedicated landing page that mirrors the ad message.",
        ],
      },
      {
        heading: "When SEO delivers the strongest return",
        paragraphs: [
          "Organic search rewards consistency. Technical improvements, local SEO, useful service pages, and informative blog content steadily earn visibility for buyers researching options across every stage of the decision cycle.",
        ],
        bullets: [
          "Stronger credibility with buyers who skip paid placements.",
          "Traffic that keeps arriving even when campaign budgets pause.",
          "Better alignment with GEO and AI Overview discovery.",
        ],
      },
      {
        heading: "How the two work best together",
        paragraphs: [
          "Start by using PPC to test which service angles and keywords actually produce enquiries, then invest in long-term SEO and content around those proven winners. Over time, both channels support each other cleanly.",
        ],
      },
    ],
    relatedServiceSlugs: ["ppc-performance-marketing", "digital-marketing"],
  },
  {
    slug: "linkedin-and-social-media-for-b2b-trust",
    title: "Using LinkedIn & Social Media to Build Steady B2B Credibility",
    excerpt:
      "Social media is not just for consumer brands. Practical ways B2B companies and manufacturers turn LinkedIn and Instagram into quiet trust-builders.",
    category: "Digital Marketing",
    publishedDate: "01 Dec 2026",
    readTime: "4 min read",
    accent: "purple",
    tags: ["LinkedIn", "Social Media", "B2B"],
    keyTakeaways: [
      "Decision-makers routinely check your LinkedIn page and leadership profiles before replying to a proposal.",
      "Consistent educational posts and behind-the-scenes work outperform occasional promotional flyers.",
      "Keep visual identity and captions aligned with the industries you actually serve.",
    ],
    sections: [
      {
        heading: "Why B2B presence matters between sales cycles",
        paragraphs: [
          "Most B2B buyers are not ready to purchase the first time they hear your name. Regular, thoughtful updates keep your business familiar and credible so you are already shortlisted when requirements arise.",
        ],
      },
      {
        heading: "Content pillars that actually engage buyers",
        paragraphs: [
          "A sustainable monthly calendar mixes practical expertise with real company context instead of posting generic festival wishes alone.",
        ],
        bullets: [
          "Answers to common customer questions and technical misconceptions.",
          "Product spotlights, quality standards, and process explanations.",
          "Project milestones, event updates, and team culture highlights.",
          "Short videos or carousels that simplify complex offerings.",
        ],
      },
      {
        heading: "Pair company pages with leadership voices",
        paragraphs: [
          "A polished Company Page builds legitimacy, while active founder and leadership profiles spark human conversations. When both share consistent positioning, organic reach and referral trust grow much faster.",
        ],
      },
    ],
    relatedServiceSlugs: ["social-media-marketing", "video-creative-production"],
  },
  {
    slug: "signs-your-team-outgrew-spreadsheets",
    title: "5 Clear Signs Your Growing Team Has Outgrown Spreadsheets",
    excerpt:
      "Spreadsheets are great early on — until duplicate entries, stock mismatches, and manual follow-ups slow daily operations down.",
    category: "Business Software",
    publishedDate: "24 Nov 2026",
    readTime: "5 min read",
    accent: "orange",
    tags: ["Business Software", "CRM", "Inventory"],
    keyTakeaways: [
      "Disconnected Excel files create hidden costs in re-entry time, billing errors, and missed leads.",
      "Structured software gives management accurate visibility without chasing daily status messages.",
      "Start with your biggest bottleneck first and migrate historical records cleanly in stages.",
    ],
    sections: [
      {
        heading: "The quiet cost of manual workarounds",
        paragraphs: [
          "When teams are small, a handful of shared sheets can feel fast and flexible. As order volume, staff headcount, and vendor lists grow, small version mistakes quickly turn into delayed invoices, wrong stock promises, and lost customer history.",
        ],
      },
      {
        heading: "Signals it is time to upgrade",
        paragraphs: [
          "If two or more of these sound familiar, dedicated business software will save meaningful hours every week:",
        ],
        bullets: [
          "Different team members keep separate versions of the same client or stock sheet.",
          "Preparing monthly billing, GST summaries, or attendance takes days of manual checking.",
          "Sales enquiries live inside personal chats with no shared follow-up tracking.",
          "Owners have to wait for staff to compile spreadsheets just to view daily status.",
          "Onboarding a new employee requires memorizing fragile spreadsheet formulas.",
        ],
      },
      {
        heading: "Rolling out software without disrupting work",
        paragraphs: [
          "You do not need to replace everything overnight. Map one workflow — such as inventory tracking, invoicing, CRM, or HR attendance — clean the existing Excel data, configure user roles, and train the team hands-on before expanding.",
        ],
      },
    ],
    relatedServiceSlugs: ["business-software", "marketplace-management"],
  },
  {
    slug: "iso-certification-and-trademark-basics",
    title: "ISO Certification & Trademark Basics Every Growing Business Should Know",
    excerpt:
      "Understand how quality certifications open doors to larger buyers while trademarks and IP filings protect the brand name you work hard to build.",
    category: "Compliance & IP",
    publishedDate: "17 Nov 2026",
    readTime: "5 min read",
    accent: "plum",
    tags: ["ISO", "Trademark", "Compliance"],
    keyTakeaways: [
      "Quality certifications demonstrate operational reliability for enterprise clients and tenders.",
      "Registering your brand name and logo early reduces costly renaming or infringement disputes later.",
      "Clear documentation checklists keep both certification audits and IP filings predictable.",
    ],
    sections: [
      {
        heading: "Credibility you can prove",
        paragraphs: [
          "When competing for corporate accounts, institutional suppliers, or export opportunities, recognized ISO and product certifications give buyers independent confidence in your processes and consistency.",
          "Beyond winning tenders, the internal habits formed while preparing documentation — clearer records, repeatable checks, and defined ownership — help growing teams operate more reliably.",
        ],
      },
      {
        heading: "Protecting what makes your brand recognizable",
        paragraphs: [
          "As marketing visibility grows, so does the importance of securing your intellectual property early:",
        ],
        bullets: [
          "Trademarks protect brand names, logos, and taglines within the right business classes.",
          "Copyright safeguards original written content, brochures, artwork, and creative assets.",
          "Patent and design registrations help protect unique inventions and distinctive product forms.",
        ],
      },
      {
        heading: "Keep the process straightforward",
        paragraphs: [
          "Start with a clear review of what you make or offer, confirm which standards or trademark classes apply, and organize paperwork step by step. Guided preparation cuts down delays and back-and-forth queries.",
        ],
      },
    ],
    relatedServiceSlugs: ["certification-consulting", "web-development"],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(currentSlug);
  const others = blogPosts.filter((post) => post.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((post) => post.category === current.category);
  const rest = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
