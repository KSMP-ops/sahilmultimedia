export type SiteIconName =
  | "Code2"
  | "Search"
  | "Database"
  | "BadgeCheck"
  | "Sparkles"
  | "MousePointerClick"
  | "Share2"
  | "Smartphone"
  | "Video"
  | "ShoppingBag"
  | "Layers"
  | "Users"
  | "Cpu"
  | "BarChart3"
  | "Award"
  | "MapPin"
  | "Compass"
  | "Target"
  | "PenTool"
  | "Rocket"
  | "TrendingUp"
  | "BriefcaseBusiness"
  | "MessageSquare"
  | "Building2"
  | "UserCheck"
  | "Bot"
  | "ShieldCheck";

export interface CapabilityPillar {
  icon: SiteIconName;
  eyebrow: string;
  title: string;
  description: string;
  items: string[];
  href: string;
}

export interface SolutionCard {
  icon: SiteIconName;
  badge: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  icon: SiteIconName;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  bullets?: string[];
}

export interface ServiceQuickTag {
  label: string;
  href: string;
}

export const heroServiceTags: ServiceQuickTag[] = [
  { label: "SEO", href: "/services/digital-marketing" },
  { label: "GEO & AIO", href: "/services/geo-aio-optimization" },
  { label: "PPC", href: "/services/ppc-performance-marketing" },
  { label: "Social Media", href: "/services/social-media-marketing" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile Apps", href: "/services/mobile-app-development" },
  { label: "Video & Creative", href: "/services/video-creative-production" },
  { label: "Marketplace", href: "/services/marketplace-management" },
  { label: "Business Software", href: "/services/business-software" },
  { label: "ISO & Trademark", href: "/services/certification-consulting" },
];

export const capabilityPillars: CapabilityPillar[] = [
  {
    icon: "Code2",
    eyebrow: "01 · Build",
    title: "Technology & Development",
    description:
      "Fast, scalable websites, mobile apps, and practical software built around the way your team and customers work.",
    items: [
      "Corporate, brand & ecommerce websites",
      "Custom web apps, WordPress & PHP builds",
      "Android & iOS mobile app development",
      "Database, accounting, inventory & HR software",
      "AI chatbots & workflow integrations",
      "Speed optimization, testing & maintenance",
    ],
    href: "/services/web-development",
  },
  {
    icon: "Search",
    eyebrow: "02 · Grow",
    title: "Digital Marketing & Visibility",
    description:
      "Integrated search, AI visibility, social content, and creative storytelling designed to build lasting brand authority.",
    items: [
      "Technical, on-page & local SEO",
      "GEO & AI Overview (AIO) optimization",
      "Social media marketing & content calendars",
      "LinkedIn B2B page & executive positioning",
      "Corporate videos, explainers & product shoots",
      "Brand creatives & campaign copywriting",
    ],
    href: "/services/digital-marketing",
  },
  {
    icon: "MousePointerClick",
    eyebrow: "03 · Scale",
    title: "Performance & Compliance",
    description:
      "Measurable lead generation, online marketplace growth, and clear regulatory guidance that strengthens trust.",
    items: [
      "Google Search, Display & remarketing PPC",
      "Social media & lead-generation advertising",
      "Amazon & marketplace catalogue management",
      "Conversion-focused campaign landing pages",
      "ISO & product certification consulting",
      "Trademark, copyright, patent & design filings",
    ],
    href: "/services/ppc-performance-marketing",
  },
];

export const digitalSolutions: SolutionCard[] = [
  {
    icon: "BriefcaseBusiness",
    badge: "B2B Growth",
    title: "LinkedIn for B2B",
    description:
      "Optimize your company page and key leadership profiles to build authority, connect with decision-makers, and drive consistent B2B enquiries.",
    href: "/services/social-media-marketing",
    ctaLabel: "Explore LinkedIn support",
  },
  {
    icon: "MessageSquare",
    badge: "Direct Selling",
    title: "WhatsApp Business & Catalogue",
    description:
      "Help customers browse products, ask questions, and place enquiries quickly through a structured WhatsApp catalogue and automated replies.",
    href: "/services/marketplace-management",
    ctaLabel: "Discuss WhatsApp setup",
  },
  {
    icon: "Building2",
    badge: "Sales Pipeline",
    title: "Lead & Property CRM Workflows",
    description:
      "Track leads, follow-ups, listings, quotations, and customer history in one clean workspace so no enquiry slips through the cracks.",
    href: "/services/business-software",
    ctaLabel: "Explore CRM options",
  },
  {
    icon: "UserCheck",
    badge: "Operations",
    title: "HRMS & Attendance Systems",
    description:
      "Streamline employee records, attendance, leave requests, payroll prep, and internal approvals with easy-to-adopt HR software.",
    href: "/services/business-software",
    ctaLabel: "Streamline HR",
  },
  {
    icon: "Bot",
    badge: "Automation",
    title: "AI Website Chatbots",
    description:
      "Answer common questions around the clock, qualify visitors with guided flows, and route ready-to-talk leads directly to your team.",
    href: "/services/web-development",
    ctaLabel: "Add smart chat",
  },
  {
    icon: "ShieldCheck",
    badge: "Trust & IP",
    title: "Brand & Compliance Packs",
    description:
      "Pair ISO readiness documentation with trademark, copyright, and design filing guidance to protect and strengthen your brand equity.",
    href: "/services/certification-consulting",
    ctaLabel: "Explore consulting",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, customers, competitors, and goals, and audit what you already have in place.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We agree on the strategy, channels, priorities, timeline, and the practical milestones that define progress.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Our team produces the pages, content, creatives, software configurations, or compliance documentation the plan calls for.",
  },
  {
    number: "04",
    title: "Launch & optimise",
    description:
      "Work goes live cleanly and is monitored, tested, and refined so results keep improving against agreed goals.",
  },
  {
    number: "05",
    title: "Report & review",
    description:
      "You get clear, plain-language updates covering what was delivered, what moved, and the recommended next steps.",
  },
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    icon: "Target",
    title: "Strategy before activity",
    description:
      "Every website, campaign, and software rollout begins with your commercial goals, audience, and market — not guesswork.",
  },
  {
    icon: "Users",
    title: "One accountable team",
    description:
      "Strategy, design, development, marketing, and compliance work under one roof so you aren’t juggling disconnected vendors.",
  },
  {
    icon: "Cpu",
    title: "Marketing & technology together",
    description:
      "Web development sits right beside SEO, GEO, paid ads, and social — so landing pages, speed, and tracking reinforce every campaign.",
  },
  {
    icon: "BarChart3",
    title: "Clear, honest reporting",
    description:
      "Plain-language updates focused on metrics that matter: visibility, enquiry quality, site health, and real business momentum.",
  },
  {
    icon: "Award",
    title: "15+ years of directors’ experience",
    description:
      "Practical leadership shaped by supporting 200+ businesses across industrial, B2B, service, and growing retail sectors.",
  },
  {
    icon: "MapPin",
    title: "Local roots, wider reach",
    description:
      "Based in Thane and serving Mumbai closely, while partnering seamlessly with growing businesses across India.",
  },
];

export const industriesServed: string[] = [
  "Manufacturing & Industrial",
  "Power, Electrical & Switchgears",
  "Technology & Software",
  "Real Estate & Construction",
  "Education & Training",
  "Fashion, Apparel & Retail",
  "Building Materials",
  "Healthcare & Wellness",
  "Food & Beverage",
  "Professional & Consulting Services",
];

export const agencyPhilosophy = [
  "Every idea is worth exploring.",
  "Every problem is a new opportunity.",
  "Every solution is a fresh beginning.",
];

export const agencyFaqs: FaqItem[] = [
  {
    question: "What does SAHIL Multimedia do?",
    answer:
      "SAHIL Multimedia is a full-service digital marketing, technology, and consulting partner based in Thane and Mumbai. We offer web and mobile app development, SEO, GEO & AIO optimization, PPC and performance marketing, social media and LinkedIn marketing, video and creative production, marketplace management, business software, and ISO & trademark consulting.",
  },
  {
    question: "Why choose SAHIL Multimedia for digital marketing and web solutions?",
    answer:
      "We bring strategy, design, technology, marketing, and compliance together with one accountable team backed by over 15 years of directors’ experience and 200+ businesses supported. Instead of handing you isolated deliverables, we connect every piece to clear business goals.",
  },
  {
    question: "How do we get started with a project?",
    answer:
      "Start by sharing a quick note through our contact page, calling +91 98207 10392, or emailing sales@sahilmultimedia.com. We’ll schedule a focused discovery call to understand your requirements and recommend practical next steps with a clear scope.",
  },
  {
    question: "Which digital marketing services should my business choose first?",
    answer:
      "It depends on your goals, timeline, and audience. Businesses building long-term visibility typically start with a fast website, SEO, GEO/AIO, and helpful content. Teams needing quicker enquiries add PPC and conversion landing pages, while brand-led businesses invest in social media, LinkedIn, and video creatives. We help you pick the right mix.",
  },
  {
    question: "What is GEO & AIO, and why does it matter alongside SEO?",
    answer:
      "GEO (Generative Engine Optimization) and AIO (AI Overview Optimization) structure your content, entities, and answers so AI search tools and generative assistants can understand, trust, and reference your brand alongside classic search results. Pairing GEO/AIO with strong technical SEO future-proofs your organic visibility.",
  },
  {
    question: "Why work with an agency instead of handling everything in-house?",
    answer:
      "Working with an integrated agency gives you access to web developers, SEO and GEO strategists, ad specialists, designers, and software consultants without the overhead of recruiting and managing separate full-time hires. You can also scale effort up or down as your priorities evolve.",
  },
  {
    question: "Can SAHIL Multimedia build an integrated strategy combining web, marketing, and software?",
    answer:
      "Yes. Many of our clients pair a redesigned website with ongoing SEO, social media, or paid campaigns — and streamline follow-ups and daily records using CRM, inventory, accounting, or HR software. Having one team oversee the ecosystem keeps messaging, tracking, and execution aligned.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "Our experience spans manufacturing, power and electrical equipment, switchgears, professional consultancies, real estate, education, retail, building materials, food and beverage, and growing service businesses. Even if your sector is niche, tell us about your audience and we’ll tailor our approach.",
  },
  {
    question: "What happens after a website, app, or campaign launches?",
    answer:
      "Launch is the start of real learning. We stay available for updates, maintenance, technical checks, performance reporting, and ongoing optimization so your digital presence keeps working smoothly as your business grows.",
  },
  {
    question: "Do you only work with businesses in Mumbai and Thane?",
    answer:
      "Our head office is in Dombivli (East), Thane, and we work closely with clients across Mumbai, Navi Mumbai, and Thane — as well as businesses across India through online calls and structured remote collaboration.",
  },
];

export const projectApproachHighlights: WhyChooseItem[] = [
  {
    icon: "Compass",
    title: "Discovery & clear scope",
    description:
      "Every engagement begins by mapping business goals, audiences, and deliverables before design or code starts.",
  },
  {
    icon: "PenTool",
    title: "Thoughtful, mobile-ready craft",
    description:
      "Clean typography, fast loading, and intuitive user journeys built to look sharp across phones, tablets, and desktops.",
  },
  {
    icon: "Rocket",
    title: "Dependable delivery",
    description:
      "Structured testing, responsive communication, and zero unnecessary friction from kickoff through go-live.",
  },
  {
    icon: "TrendingUp",
    title: "Long-term partnership",
    description:
      "Clear handovers, practical support, and ongoing improvements as your business and catalogue expand.",
  },
];
