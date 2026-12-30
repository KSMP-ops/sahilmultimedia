export type ServiceIconName =
  | "Code2"
  | "Search"
  | "Database"
  | "BadgeCheck"
  | "Globe"
  | "Smartphone"
  | "Gauge"
  | "ShieldCheck"
  | "TrendingUp"
  | "Target"
  | "BarChart3"
  | "Megaphone"
  | "Layers"
  | "Clock"
  | "Lock"
  | "Workflow"
  | "Award"
  | "FileCheck2"
  | "Scale"
  | "Compass"
  | "Sparkles"
  | "MousePointerClick"
  | "Share2"
  | "Video"
  | "ShoppingBag"
  | "BriefcaseBusiness"
  | "Bot"
  | "Users"
  | "Camera"
  | "PackageCheck";

export interface ServiceBenefit {
  icon: ServiceIconName;
  title: string;
  description: string;
}

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  icon: ServiceIconName;
  title: string;
  homeTitle: string;
  tags: string;
  summary: string;
  detail: string;
  eyebrow: string;
  heroHeading: string;
  heroHighlight: string;
  heroLead: string;
  metaTitle: string;
  metaDescription: string;
  whyEyebrow: string;
  whyTitle: string;
  whyHighlight: string;
  whyLead: string;
  benefits: ServiceBenefit[];
  deliverablesEyebrow: string;
  deliverablesTitle: string;
  deliverables: ServiceDeliverable[];
  processTitle: string;
  process: ServiceStep[];
  audienceTitle: string;
  audienceLead: string;
  audience: string[];
  faqs: ServiceFaq[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaHighlight: string;
  ctaCopy: string;
}

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    icon: "Code2",
    title: "Web development",
    homeTitle: "Web design & development",
    tags: "Website design · Ecommerce · UX/UI",
    summary:
      "Thoughtful, user-friendly websites and ecommerce experiences, designed to work beautifully across devices.",
    detail:
      "From a clear first impression to a straightforward customer journey, we create digital experiences that support the way your business works.",
    eyebrow: "Web development",
    heroHeading: "Websites built to earn trust and win",
    heroHighlight: "enquiries.",
    heroLead:
      "Your website is often the very first conversation a customer has with your business. We design and build fast, mobile-ready websites and online stores that explain what you do clearly and make taking the next step effortless.",
    metaTitle: "Web Development | SAHIL Multimedia",
    metaDescription:
      "Discover why professional website development matters and explore custom websites, ecommerce, UX/UI, speed optimization, and ongoing support from SAHIL Multimedia.",
    whyEyebrow: "Why web development matters",
    whyTitle: "More than an online",
    whyHighlight: "brochure.",
    whyLead:
      "People search before they call, visit, or buy. A well-built website works around the clock to build credibility, answer questions clearly, and turn interested visitors into real business conversations.",
    benefits: [
      {
        icon: "Globe",
        title: "Strong first impression",
        description:
          "Modern, clean design shows visitors your business is dependable, established, and ready to serve them.",
      },
      {
        icon: "Smartphone",
        title: "Built for mobile first",
        description:
          "Most customers browse on their phones. Every layout adapts smoothly across phones, tablets, and desktops.",
      },
      {
        icon: "Gauge",
        title: "Fast load times & SEO basics",
        description:
          "Lightweight code, clean structure, and search-friendly headings help visitors stay longer and search engines index you properly.",
      },
      {
        icon: "ShieldCheck",
        title: "Secure & easy to grow",
        description:
          "From contact forms to full product catalogues, we build on dependable foundations that scale as your business expands.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Everything your website needs to perform.",
    deliverables: [
      {
        title: "Business & corporate websites",
        description:
          "Clear, structured websites that showcase your company profile, services, industries served, and enquiry options.",
      },
      {
        title: "Ecommerce & product catalogues",
        description:
          "Easy-to-browse product pages, category filters, enquiry carts, and checkout flows built for smooth buying.",
      },
      {
        title: "Responsive UI & UX design",
        description:
          "Thoughtful layouts, readable typography, and intuitive navigation so customers find answers in seconds.",
      },
      {
        title: "Website redesigns & upgrades",
        description:
          "Turn an outdated or slow website into a fresh, fast, mobile-friendly experience without losing your brand identity.",
      },
      {
        title: "Landing pages for campaigns",
        description:
          "Focused pages designed around a single offer or service to support your Google, social media, and email campaigns.",
      },
      {
        title: "Maintenance & updates",
        description:
          "Ongoing content updates, performance checks, backups, and technical support so your site stays dependable.",
      },
    ],
    processTitle: "How we take your website live.",
    process: [
      {
        title: "Understand your goals",
        description:
          "We learn about your business, audience, services, and what action you want visitors to take.",
      },
      {
        title: "Structure & design",
        description:
          "We map your sitemap, page hierarchy, and visual design so the message feels crisp and easy to follow.",
      },
      {
        title: "Develop & test",
        description:
          "We build cleanly for speed, responsiveness, accessibility, forms, and search readiness across browsers.",
      },
      {
        title: "Launch & support",
        description:
          "We handle deployment checks, walk your team through updates, and stay available as your needs evolve.",
      },
    ],
    audienceTitle: "Ideal for businesses ready to grow online.",
    audienceLead:
      "Whether you are launching your very first website or replacing one that no longer represents your work, we tailor the build to your goals.",
    audience: [
      "Manufacturers & industrial suppliers",
      "Growing B2B service providers",
      "Retail & ecommerce brands",
      "Consultancies & professional firms",
      "Startups launching a new product",
      "Companies redesigning an outdated site",
    ],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer:
          "A focused company website typically takes a few weeks once content and goals are finalised. Larger ecommerce catalogues or custom integrations take longer based on scope.",
      },
      {
        question: "Will my website work properly on mobile phones?",
        answer:
          "Yes. Every website we build is responsive and tested across mobile, tablet, and desktop screen sizes before launch.",
      },
      {
        question: "Can you redesign my existing website without starting from scratch?",
        answer:
          "Yes. We can keep your core brand messaging, improve the layout, speed, and mobile experience, and restructure pages so visitors enquire more easily.",
      },
    ],
    ctaEyebrow: "Ready for a better website?",
    ctaTitle: "Let’s build a website that works for",
    ctaHighlight: "you.",
    ctaCopy:
      "Share your business goals or current website link. We’ll suggest a clear, practical path forward.",
  },
  {
    slug: "digital-marketing",
    icon: "Search",
    title: "SEO & digital marketing",
    homeTitle: "Digital marketing",
    tags: "SEO · Social media · Campaigns",
    summary:
      "Search engine optimisation and digital campaigns that help more of the right people find your business.",
    detail:
      "Build lasting visibility with practical search strategy, useful content, and campaigns aligned with your business goals.",
    eyebrow: "Digital marketing",
    heroHeading: "Get found by customers actively looking for",
    heroHighlight: "you.",
    heroLead:
      "Even a great website needs the right people to see it. We combine practical SEO, social media, and targeted campaigns to bring consistent, relevant attention to your business.",
    metaTitle: "SEO & Digital Marketing | SAHIL Multimedia",
    metaDescription:
      "Learn why SEO and digital marketing matter and explore search optimization, local visibility, social media, content, and campaign management from SAHIL Multimedia.",
    whyEyebrow: "Why digital marketing matters",
    whyTitle: "Visibility that compounds over",
    whyHighlight: "time.",
    whyLead:
      "Your buyers compare options on search engines and social platforms every day. Smart digital marketing puts your business in front of high-intent audiences when they are ready to decide.",
    benefits: [
      {
        icon: "TrendingUp",
        title: "Consistent organic reach",
        description:
          "Practical SEO improves how you show up for the exact services and products your customers search for.",
      },
      {
        icon: "Target",
        title: "Reach the right audience",
        description:
          "Targeted campaigns focus your budget on the locations, industries, and buyers that actually matter to you.",
      },
      {
        icon: "Megaphone",
        title: "Stronger brand recall",
        description:
          "Regular, useful content keeps your business recognizable across search, LinkedIn, Instagram, and email.",
      },
      {
        icon: "BarChart3",
        title: "Clear, practical tracking",
        description:
          "We monitor traffic, search rankings, and enquiry activity so you understand what is working and what to refine.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Focused channels working together.",
    deliverables: [
      {
        title: "On-page & technical SEO",
        description:
          "Keyword mapping, meta titles, clean page structure, speed improvements, and indexing fixes.",
      },
      {
        title: "Local SEO & Google presence",
        description:
          "Optimize how your business appears to nearby customers searching in Mumbai, Thane, and your service regions.",
      },
      {
        title: "Social media management",
        description:
          "Consistent, brand-aligned posts and creative direction that keep your channels active and credible.",
      },
      {
        title: "Paid search & ad campaigns",
        description:
          "Focused campaign setup, ad copy, and landing page alignment to generate qualified enquiries.",
      },
      {
        title: "Content planning & copywriting",
        description:
          "Helpful website copy, service pages, and updates written for real customers first and search engines second.",
      },
      {
        title: "Performance reporting",
        description:
          "Plain-language updates summarizing reach, visibility improvements, and recommended next actions.",
      },
    ],
    processTitle: "How we build steady digital growth.",
    process: [
      {
        title: "Audit & benchmark",
        description:
          "We review your current website, search visibility, competitors, and audience search behaviour.",
      },
      {
        title: "Prioritise the plan",
        description:
          "We pick the highest-impact keywords, channels, and content topics aligned with your commercial goals.",
      },
      {
        title: "Execute consistently",
        description:
          "We optimize pages, publish content, and run campaigns with clear messaging and strong calls to action.",
      },
      {
        title: "Review & refine",
        description:
          "We track enquiries and traffic patterns, keeping what performs and adjusting what can improve.",
      },
    ],
    audienceTitle: "Ideal for teams wanting steadier enquiries.",
    audienceLead:
      "Digital marketing works best for businesses looking to move beyond word-of-mouth alone and build a reliable online pipeline.",
    audience: [
      "Local businesses in Mumbai & Thane",
      "B2B manufacturers targeting pan-India buyers",
      "Service firms looking for qualified leads",
      "Ecommerce stores growing repeat traffic",
      "New brands building market awareness",
      "Teams launching a new website or offer",
    ],
    faqs: [
      {
        question: "How quickly does SEO show results?",
        answer:
          "SEO builds momentum over months rather than overnight. On-page fixes and local improvements often help first, while competitive search rankings strengthen steadily with consistent effort.",
      },
      {
        question: "Should we start with SEO, paid ads, or both?",
        answer:
          "Paid campaigns can bring immediate visibility for specific offers, while SEO lowers long-term acquisition effort by building lasting organic rankings. We help choose the right mix for your budget.",
      },
      {
        question: "Do you handle both strategy and day-to-day execution?",
        answer:
          "Yes. From keyword research and content updates to social media creatives and campaign monitoring, we stay hands-on alongside your team.",
      },
    ],
    ctaEyebrow: "Want more of the right visitors?",
    ctaTitle: "Let’s plan your next growth",
    ctaHighlight: "campaign.",
    ctaCopy:
      "Tell us who you want to reach and where you sell. We’ll recommend practical next steps.",
  },
  {
    slug: "business-software",
    icon: "Database",
    title: "Business software",
    homeTitle: "Business software",
    tags: "Business tools · Integrations · Support",
    summary:
      "Practical database, accounting, inventory, and human resource software for day-to-day operations.",
    detail:
      "Make everyday work easier with fit-for-purpose tools that help your team manage information and keep operations moving.",
    eyebrow: "Business software",
    heroHeading: "Software that simplifies everyday",
    heroHighlight: "operations.",
    heroLead:
      "When spreadsheets, paper registers, and disconnected tools slow your team down, the right software brings clarity back. We help businesses adopt practical tools for databases, accounting, inventory, and HR.",
    metaTitle: "Business Software | SAHIL Multimedia",
    metaDescription:
      "Discover why tailored business software matters and explore database, accounting, inventory, HR tools, integrations, and support from SAHIL Multimedia.",
    whyEyebrow: "Why business software matters",
    whyTitle: "Less manual work, better",
    whyHighlight: "control.",
    whyLead:
      "Growing teams lose hours re-entering data, chasing stock numbers, and reconciling records. Structured business software organizes information in one place so decisions stay accurate and fast.",
    benefits: [
      {
        icon: "Clock",
        title: "Save hours on routine tasks",
        description:
          "Automate repetitive billing, stock tracking, and record updates so your staff can focus on higher-value work.",
      },
      {
        icon: "Layers",
        title: "One reliable source of data",
        description:
          "Keep customer, inventory, accounts, and employee information organized instead of scattered across files.",
      },
      {
        icon: "Workflow",
        title: "Fewer human errors",
        description:
          "Structured entries and validation prevent costly mismatches in invoices, orders, and stock counts.",
      },
      {
        icon: "Lock",
        title: "Better visibility & control",
        description:
          "Clear role access and instant summaries help management stay informed about daily performance.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Fit-for-purpose tools for real workflows.",
    deliverables: [
      {
        title: "Database management tools",
        description:
          "Organize clients, vendors, leads, and operational records with fast search and clean reporting.",
      },
      {
        title: "Accounting & billing software",
        description:
          "Keep invoicing, ledgers, receivables, and tax-ready records accurate and easy to review.",
      },
      {
        title: "Inventory & stock tracking",
        description:
          "Monitor inward/outward movement, low-stock alerts, suppliers, and warehouse quantities in real time.",
      },
      {
        title: "Human resource (HR) software",
        description:
          "Manage employee profiles, attendance, leave records, and payroll workflows smoothly.",
      },
      {
        title: "Custom integrations & setup",
        description:
          "Connect your tools and migrate existing spreadsheet data cleanly without disrupting daily work.",
      },
      {
        title: "Training & ongoing support",
        description:
          "Hands-on onboarding so your team adopts the software comfortably, backed by responsive support.",
      },
    ],
    processTitle: "How we implement business software smoothly.",
    process: [
      {
        title: "Map current workflows",
        description:
          "We listen to how your team actually works today and identify bottlenecks worth simplifying.",
      },
      {
        title: "Select & configure",
        description:
          "We recommend and set up the right modules, fields, roles, and reports for your operations.",
      },
      {
        title: "Migrate & train",
        description:
          "We help bring existing records across carefully and walk your staff through everyday usage.",
      },
      {
        title: "Support & scale",
        description:
          "We stay available for questions, adjustments, and new modules as your team grows.",
      },
    ],
    audienceTitle: "Ideal for growing teams outgrowing spreadsheets.",
    audienceLead:
      "If tracking orders, accounts, or staff records feels harder every month, organized software makes daily operations calmer and faster.",
    audience: [
      "Trading & distribution businesses",
      "Manufacturing & fabrication units",
      "Offices managing multi-step invoicing",
      "Businesses tracking multi-item inventory",
      "Teams formalising attendance & HR",
      "Owners needing clearer daily reports",
    ],
    faqs: [
      {
        question: "Can we move our existing Excel data into the software?",
        answer:
          "Yes. We help clean, structure, and import your existing spreadsheets so you don't have to re-type historical records manually.",
      },
      {
        question: "Will you train our staff to use it?",
        answer:
          "Yes. Practical team onboarding is part of every rollout so everyone feels confident using the system day to day.",
      },
      {
        question: "Can we start with one module and add more later?",
        answer:
          "Absolutely. Many businesses begin with inventory or accounting first, then expand into HR or custom reporting as their needs grow.",
      },
    ],
    ctaEyebrow: "Ready to streamline your workflow?",
    ctaTitle: "Let’s simplify how your team",
    ctaHighlight: "works.",
    ctaCopy:
      "Tell us which daily process feels most time-consuming. We’ll help you pick a practical software approach.",
  },
  {
    slug: "certification-consulting",
    icon: "BadgeCheck",
    title: "ISO & trademark consulting",
    homeTitle: "Certification consulting",
    tags: "ISO · Quality systems · Consulting",
    summary:
      "Guidance for ISO and product certification, trademarks, copyrights, patents, and designs.",
    detail:
      "Get informed support through certification and intellectual-property processes, with clear next steps along the way.",
    eyebrow: "Certification & IP consulting",
    heroHeading: "Clear guidance for compliance and brand",
    heroHighlight: "protection.",
    heroLead:
      "Certifications and intellectual property filings don’t have to feel overwhelming. We guide businesses step by step through ISO certification, product standards, trademarks, copyrights, patents, and design registrations.",
    metaTitle: "ISO & Trademark Consulting | SAHIL Multimedia",
    metaDescription:
      "Understand why ISO certification and trademark protection matter and get step-by-step guidance for ISO, product certification, trademarks, copyrights, patents, and designs.",
    whyEyebrow: "Why certification & IP matter",
    whyTitle: "Credibility you can prove and",
    whyHighlight: "protect.",
    whyLead:
      "Formal certifications help you qualify for larger clients and tenders, while trademark and IP registrations safeguard the brand name, logo, and original work you invest in building.",
    benefits: [
      {
        icon: "Award",
        title: "Win trust with larger buyers",
        description:
          "Recognized quality certifications demonstrate reliability and help meet corporate and institutional supplier standards.",
      },
      {
        icon: "ShieldCheck",
        title: "Protect your brand identity",
        description:
          "Trademark and IP filings help protect your business name, logo, products, and original creative work from misuse.",
      },
      {
        icon: "FileCheck2",
        title: "Smoother documentation",
        description:
          "Guided preparation reduces back-and-forth errors, missing paperwork, and avoidable application delays.",
      },
      {
        icon: "Compass",
        title: "Clear next steps throughout",
        description:
          "We explain requirements in plain language so you always know what stage your process is in.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Support across certification & IP essentials.",
    deliverables: [
      {
        title: "ISO certification consulting",
        description:
          "Practical guidance through readiness checks, documentation structure, and certification coordination.",
      },
      {
        title: "Product certification support",
        description:
          "Structured assistance preparing technical documents and understanding applicable product compliance pathways.",
      },
      {
        title: "Trademark registration",
        description:
          "Help safeguarding your brand name, logo, and tagline with properly prepared class selection and filings.",
      },
      {
        title: "Copyright filings",
        description:
          "Guidance for protecting original content, artwork, brand assets, publications, and creative materials.",
      },
      {
        title: "Patent & design consulting",
        description:
          "Informed direction for businesses looking to document and protect unique inventions or product designs.",
      },
      {
        title: "Quality system documentation",
        description:
          "Clear process templates and internal checklists that make audits and renewals easier to manage.",
      },
    ],
    processTitle: "How we guide your certification journey.",
    process: [
      {
        title: "Initial review",
        description:
          "We discuss your business activities, target clients, and which certification or IP filing fits best.",
      },
      {
        title: "Document preparation",
        description:
          "We help organize the required records, forms, class details, and supporting evidence accurately.",
      },
      {
        title: "Submission & coordination",
        description:
          "We guide you through filing milestones, review stages, or audit readiness with clear timelines.",
      },
      {
        title: "Ongoing guidance",
        description:
          "We help you stay prepared for follow-up queries, renewals, or additional registrations as you grow.",
      },
    ],
    audienceTitle: "Ideal for businesses strengthening trust & brand value.",
    audienceLead:
      "Whether you are preparing to bid for enterprise clients or securing your brand name before scaling, proper compliance pays off long term.",
    audience: [
      "Manufacturers & exporters",
      "Suppliers bidding for corporate tenders",
      "New brands securing their name & logo",
      "Product companies protecting designs",
      "Agencies & creators protecting original work",
      "Growing SMEs formalising quality systems",
    ],
    faqs: [
      {
        question: "Do I need to know which ISO standard or trademark class applies first?",
        answer:
          "No. Start by telling us what your business makes or offers—we’ll help clarify which standard, certification, or filing class fits your situation.",
      },
      {
        question: "Can we apply for trademark protection and ISO consulting together?",
        answer:
          "Yes. Many businesses bundle brand protection and quality certification planning so both move forward smoothly under one team.",
      },
      {
        question: "Will you explain the paperwork in simple terms?",
        answer:
          "Always. We break every requirement into clear checklists and practical steps so your team can complete each stage without confusion.",
      },
    ],
    ctaEyebrow: "Need clarity on compliance or IP?",
    ctaTitle: "Let’s map your certification",
    ctaHighlight: "steps.",
    ctaCopy:
      "Reach out with the certification or trademark you have in mind. We’ll guide you clearly from day one.",
  },
  {
    slug: "geo-aio-optimization",
    icon: "Sparkles",
    title: "GEO & AIO optimization",
    homeTitle: "GEO & AI search optimization",
    tags: "AI Overviews · GEO · Structured content",
    summary:
      "Generative engine and AI Overview optimization so modern search tools understand, trust, and cite your brand.",
    detail:
      "Prepare your website for the shift toward AI-assisted discovery with clear entity signals, structured content, and answer-ready architecture.",
    eyebrow: "GEO & AIO services",
    heroHeading: "Be ready when buyers ask AI about",
    heroHighlight: "your category.",
    heroLead:
      "Search is evolving beyond blue links. Generative Engine Optimization (GEO) and AI Overview Optimization (AIO) help your content stay clear, authoritative, and easy for AI search tools and answer engines to reference.",
    metaTitle: "GEO & AIO Optimization | SAHIL Multimedia",
    metaDescription:
      "Future-proof your visibility with Generative Engine Optimization (GEO) and AI Overview Optimization (AIO) services from SAHIL Multimedia.",
    whyEyebrow: "Why GEO & AIO matter",
    whyTitle: "Stay visible where search is",
    whyHighlight: "heading.",
    whyLead:
      "More customers now read AI summaries and ask conversational questions before clicking a website. Clear, structured, credible content helps your business earn visibility in both traditional search and AI answers.",
    benefits: [
      {
        icon: "Bot",
        title: "AI-readable page structure",
        description:
          "Clean headings, concise answers, and semantic markup help search engines and AI systems parse your expertise accurately.",
      },
      {
        icon: "Globe",
        title: "Stronger brand entity clarity",
        description:
          "Consistent facts about who you are, what you offer, and where you serve build trust across the web.",
      },
      {
        icon: "TrendingUp",
        title: "Compounds alongside SEO",
        description:
          "GEO and AIO strengthen your existing organic search foundation rather than replacing it.",
      },
      {
        icon: "ShieldCheck",
        title: "Built on genuine expertise",
        description:
          "Helpful, factual, customer-first content wins citations and buyer confidence without risky shortcuts.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Practical steps for AI-ready search visibility.",
    deliverables: [
      {
        title: "AI visibility & content audit",
        description:
          "Review how clearly your core services, FAQs, and brand facts are presented for both search engines and AI assistants.",
      },
      {
        title: "Answer-first page restructuring",
        description:
          "Rewrite key service and knowledge sections so direct, accurate answers appear cleanly alongside supporting detail.",
      },
      {
        title: "Schema & structured data",
        description:
          "Implement appropriate Organization, Service, LocalBusiness, and FAQ structured data where relevant.",
      },
      {
        title: "Topic & question mapping",
        description:
          "Identify the real comparison, pricing, and how-to questions buyers ask in your industry and cover them thoroughly.",
      },
      {
        title: "Entity & local signal alignment",
        description:
          "Keep business details, service areas, and descriptions consistent across your website and key profiles.",
      },
      {
        title: "Ongoing search & AI tracking",
        description:
          "Monitor organic performance, visibility trends, and emerging buyer queries to refine content continuously.",
      },
    ],
    processTitle: "How we optimize your site for GEO & AIO.",
    process: [
      {
        title: "Audit & baseline",
        description:
          "We assess your existing site structure, technical SEO health, and how clearly your brand answers buyer questions.",
      },
      {
        title: "Entity & FAQ planning",
        description:
          "We map priority services, industries, and conversational search intents worth strengthening first.",
      },
      {
        title: "Structure & publish",
        description:
          "We refine copy, headings, internal links, FAQs, and structured data so machines and humans read effortlessly.",
      },
      {
        title: "Measure & evolve",
        description:
          "As search and AI overviews change, we expand authoritative pages and sharpen clarity around top queries.",
      },
    ],
    audienceTitle: "Ideal for brands planning ahead in search.",
    audienceLead:
      "If buyers research options, compare vendors, or ask technical questions before contacting you, clear AI-ready content gives you an edge.",
    audience: [
      "B2B manufacturers & industrial suppliers",
      "Service firms answering complex buyer queries",
      "Businesses already investing in SEO",
      "Software, consulting & education brands",
      "Companies serving Mumbai, Thane & pan-India",
      "Teams updating legacy websites for modern search",
    ],
    faqs: [
      {
        question: "Does GEO replace traditional SEO?",
        answer:
          "No. Strong technical SEO, fast load times, and helpful content remain the foundation. GEO and AIO build on top of that foundation so AI summaries and generative tools can interpret and surface your pages accurately.",
      },
      {
        question: "What kind of content performs best for AI Overviews?",
        answer:
          "Clear, factual, well-structured content that directly answers specific buyer questions — supported by consistent business details, real service depth, and logical internal linking.",
      },
      {
        question: "Can we combine GEO/AIO with an SEO retainer?",
        answer:
          "Yes. We routinely plan technical SEO, content updates, local visibility, and GEO/AIO improvements together in one cohesive roadmap.",
      },
    ],
    ctaEyebrow: "Ready for the next era of search?",
    ctaTitle: "Let’s make your brand clear to humans and",
    ctaHighlight: "AI.",
    ctaCopy:
      "Share your website URL and target services. We’ll review where structured content and GEO improvements can help most.",
  },
  {
    slug: "ppc-performance-marketing",
    icon: "MousePointerClick",
    title: "PPC & performance marketing",
    homeTitle: "PPC & performance marketing",
    tags: "Google Ads · Display · Paid social",
    summary:
      "Targeted search, display, and paid social campaigns built around clear budgets, landing pages, and measurable leads.",
    detail:
      "Capture high-intent demand faster with closely monitored advertising designed to deliver qualified enquiries rather than wasted clicks.",
    eyebrow: "PPC & performance marketing",
    heroHeading: "Paid campaigns focused on qualified",
    heroHighlight: "enquiries.",
    heroLead:
      "When you need immediate visibility for a service, product launch, or key market, focused paid campaigns put your message directly in front of buyers who are ready to act.",
    metaTitle: "PPC & Performance Marketing | SAHIL Multimedia",
    metaDescription:
      "Generate qualified leads with Google Search Ads, Display, remarketing, native ads, and social media advertising managed by SAHIL Multimedia.",
    whyEyebrow: "Why performance marketing matters",
    whyTitle: "Speed, control, and clear",
    whyHighlight: "accountability.",
    whyLead:
      "Unlike broad traditional advertising, performance campaigns let you control daily budgets, narrow down geography and buyer intent, and measure exactly which keywords and ads generate real enquiries.",
    benefits: [
      {
        icon: "Target",
        title: "High-intent buyer targeting",
        description:
          "Reach customers actively searching for your products and services across priority cities and regions.",
      },
      {
        icon: "Gauge",
        title: "Immediate market reach",
        description:
          "Launch visibility quickly for new services, seasonal offers, or markets where organic SEO is still growing.",
      },
      {
        icon: "BarChart3",
        title: "Transparent spend tracking",
        description:
          "Clear tracking connects ad spend to clicks, calls, form submissions, and ongoing optimization priorities.",
      },
      {
        icon: "Layers",
        title: "Ad & landing page alignment",
        description:
          "Because our web team works alongside marketing, ads land on fast, focused pages built to convert.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Paid media managed end to end.",
    deliverables: [
      {
        title: "Search Engine Marketing (Google Ads)",
        description:
          "Intent-based keyword grouping, negative keyword hygiene, compelling ad copy, and smart bid monitoring.",
      },
      {
        title: "Display & remarketing campaigns",
        description:
          "Stay top-of-mind with past website visitors and relevant audiences across the web.",
      },
      {
        title: "Social media advertising",
        description:
          "Targeted Instagram, Facebook, and LinkedIn lead-gen and awareness campaigns aligned with your offer.",
      },
      {
        title: "Native & awareness placements",
        description:
          "Expand reach thoughtfully to new customer segments with brand-safe messaging and creative testing.",
      },
      {
        title: "Landing page optimization",
        description:
          "Focused copy, clear enquiry forms, and mobile-first speed so paid clicks turn into real conversations.",
      },
      {
        title: "Conversion tracking & reporting",
        description:
          "Form, call, and event tracking paired with concise monthly summaries and clear next-step recommendations.",
      },
    ],
    processTitle: "How we manage your paid campaigns.",
    process: [
      {
        title: "Goals & budget setup",
        description:
          "We agree on target services, service locations, realistic monthly spend, and what counts as a quality lead.",
      },
      {
        title: "Campaign & page build",
        description:
          "We structure ad groups, write sharp copy, prepare creatives, and align conversion tracking and landing pages.",
      },
      {
        title: "Monitor & optimize",
        description:
          "We trim irrelevant search terms, test ad variations, and refine targeting based on real performance data.",
      },
      {
        title: "Report & scale",
        description:
          "We review results plainly each month, double down on what converts, and adjust budget toward top performers.",
      },
    ],
    audienceTitle: "Ideal for businesses seeking faster lead flow.",
    audienceLead:
      "Performance marketing works well alongside SEO when you want measurable enquiry volume and tight control over targeting.",
    audience: [
      "B2B suppliers & industrial brands",
      "Real estate & local service providers",
      "Ecommerce brands boosting product sales",
      "Education & training institutes",
      "Companies launching a new offer or city",
      "Businesses replacing underperforming ads",
    ],
    faqs: [
      {
        question: "How much budget do I need to start PPC ads?",
        answer:
          "Budgets depend on your industry competition, target locations, and lead goals. We recommend starting with a focused scope so spend gathers meaningful data quickly without spreading too thin.",
      },
      {
        question: "Why do dedicated landing pages matter for paid ads?",
        answer:
          "Sending paid traffic to a focused, fast page that matches the exact ad message improves relevance, reduces bounce rates, and makes it much easier for visitors to enquire.",
      },
      {
        question: "Can we pause or adjust campaigns as demand shifts?",
        answer:
          "Yes. Paid campaigns offer complete flexibility to adjust budgets, pause offers, or shift focus toward higher-performing services anytime.",
      },
    ],
    ctaEyebrow: "Want measurable enquiries faster?",
    ctaTitle: "Let’s plan smarter paid",
    ctaHighlight: "campaigns.",
    ctaCopy:
      "Tell us what you want to promote and where your customers are located. We’ll map a practical campaign approach.",
  },
  {
    slug: "social-media-marketing",
    icon: "Share2",
    title: "Social media & LinkedIn marketing",
    homeTitle: "Social media & LinkedIn",
    tags: "SMM · LinkedIn B2B · Content calendars",
    summary:
      "Consistent social media management and executive LinkedIn marketing that build authority, engagement, and trust.",
    detail:
      "Keep your brand active and memorable across Instagram, Facebook, and LinkedIn with planned content calendars, crisp creatives, and B2B positioning.",
    eyebrow: "Social & LinkedIn marketing",
    heroHeading: "Show up consistently where your audience",
    heroHighlight: "scrolls.",
    heroLead:
      "Before calling or buying, customers check your social presence to see if your brand feels active, credible, and relevant. We plan, design, and manage social media and LinkedIn programs built for real business outcomes.",
    metaTitle: "Social Media & LinkedIn Marketing | SAHIL Multimedia",
    metaDescription:
      "Build brand authority and B2B relationships with social media management, creative content calendars, and LinkedIn marketing from SAHIL Multimedia.",
    whyEyebrow: "Why social & LinkedIn matter",
    whyTitle: "Trust is built long before the first",
    whyHighlight: "call.",
    whyLead:
      "Thoughtful social content keeps your business recognizable between buying cycles, while strategic LinkedIn marketing connects B2B companies directly with decision-makers and partners.",
    benefits: [
      {
        icon: "Megaphone",
        title: "Consistent brand voice",
        description:
          "Cohesive visuals and messaging make your business instantly recognizable across every platform.",
      },
      {
        icon: "BriefcaseBusiness",
        title: "B2B authority on LinkedIn",
        description:
          "Company page and leadership profile management help you build credibility with buyers, clients, and peers.",
      },
      {
        icon: "Users",
        title: "Meaningful community engagement",
        description:
          "Balanced mixes of educational posts, product highlights, topical creatives, and updates keep followers interested.",
      },
      {
        icon: "BarChart3",
        title: "Planned around business goals",
        description:
          "Monthly calendars align campaigns with launches, events, hiring, and seasonal priorities — never random posting.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Strategy, creatives, and steady execution.",
    deliverables: [
      {
        title: "Social media strategy & calendars",
        description:
          "Structured monthly plans covering themes, formats, posting schedules, and key campaign moments.",
      },
      {
        title: "Custom static, carousel & reel creatives",
        description:
          "On-brand graphic design, short-form video direction, and sharp captions tailored to each platform.",
      },
      {
        title: "LinkedIn Company Page management",
        description:
          "Profile optimization, thought-leadership posts, case highlights, and consistent B2B visibility.",
      },
      {
        title: "Executive LinkedIn profile support",
        description:
          "Help founders and leaders sharpen their positioning, bio, and regular commentary to spark relevant conversations.",
      },
      {
        title: "Community & inbox guidance",
        description:
          "Timely comment tracking and clear escalation flows so enquiries from social channels get answered promptly.",
      },
      {
        title: "Monthly performance review",
        description:
          "Clear insights into reach, engagement, follower quality, and what content formats resonate most.",
      },
    ],
    processTitle: "How we run your social channels.",
    process: [
      {
        title: "Voice & audience audit",
        description:
          "We review your existing profiles, visual identity, competitors, and what your ideal buyers care about.",
      },
      {
        title: "Monthly content planning",
        description:
          "We share a clear calendar of post concepts, product spotlights, and topical ideas for quick approval.",
      },
      {
        title: "Design, write & publish",
        description:
          "Our creative and content team crafts polished visuals and captions and schedules everything consistently.",
      },
      {
        title: "Track & refine",
        description:
          "We review engagement patterns and audience feedback to keep sharpening upcoming content.",
      },
    ],
    audienceTitle: "Ideal for brands building recall and B2B trust.",
    audienceLead:
      "Whether you sell to consumers on Instagram or decision-makers on LinkedIn, consistent storytelling keeps your pipeline warm.",
    audience: [
      "B2B manufacturers & exporters on LinkedIn",
      "Growing D2C, retail & fashion brands",
      "Real estate developers & consultancies",
      "Education & training organizations",
      "Founders building personal authority",
      "Businesses needing reliable monthly creatives",
    ],
    faqs: [
      {
        question: "Which social platforms should our business focus on?",
        answer:
          "Rather than spreading effort everywhere, we focus on the platforms your buyers actually use — typically LinkedIn for B2B decision-makers and Instagram/Facebook for consumer or visual brands.",
      },
      {
        question: "Do we get to review posts before they go live?",
        answer:
          "Yes. Content calendars and creatives are shared for your review and feedback before scheduling so every post feels authentic to your brand.",
      },
      {
        question: "Can LinkedIn marketing support both company and founder profiles?",
        answer:
          "Yes. Pairing a strong Company Page with active, well-positioned leadership profiles typically creates stronger reach and trust than relying on either alone.",
      },
    ],
    ctaEyebrow: "Want a stronger social presence?",
    ctaTitle: "Let’s shape your brand’s",
    ctaHighlight: "voice.",
    ctaCopy:
      "Tell us which platforms matter most to your audience. We’ll put together a realistic monthly content approach.",
  },
  {
    slug: "mobile-app-development",
    icon: "Smartphone",
    title: "Mobile app development",
    homeTitle: "Mobile app development",
    tags: "Android · iOS · App UX & APIs",
    summary:
      "Dependable Android and iOS mobile apps designed from early prototype through launch, backend integration, and support.",
    detail:
      "Put your product, service, or internal workflow right in your users’ pockets with clean, responsive mobile experiences.",
    eyebrow: "Mobile app development",
    heroHeading: "Mobile apps designed for real everyday",
    heroHighlight: "use.",
    heroLead:
      "From customer-facing ordering apps to internal field-team utilities, we design and build mobile applications for Android and iOS that feel intuitive, dependable, and ready to grow.",
    metaTitle: "Mobile App Development | SAHIL Multimedia",
    metaDescription:
      "Build reliable Android, iOS, and cross-platform mobile apps with thoughtful UX, API integrations, testing, and ongoing support from SAHIL Multimedia.",
    whyEyebrow: "Why mobile apps matter",
    whyTitle: "Be closer to customers and field",
    whyHighlight: "teams.",
    whyLead:
      "A well-planned mobile app removes friction for repeat customers, unlocks faster service updates, and gives operations teams real-time tools wherever they work.",
    benefits: [
      {
        icon: "Smartphone",
        title: "Android & iOS reach",
        description:
          "Deliver consistent, smooth experiences across the phones and tablets your customers and staff use daily.",
      },
      {
        icon: "Layers",
        title: "Connected to your systems",
        description:
          "Link apps cleanly to your website, CRM, inventory, or custom APIs so information stays synchronized.",
      },
      {
        icon: "ShieldCheck",
        title: "Tested for stability",
        description:
          "Structured QA across screen sizes, network conditions, and real user flows keeps releases dependable.",
      },
      {
        icon: "Compass",
        title: "Guided from idea to store",
        description:
          "We help with wireframes, development, store readiness, and post-launch updates in clear stages.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "From first prototype to store launch.",
    deliverables: [
      {
        title: "Discovery & UX wireframing",
        description:
          "Map user journeys, key screens, and feature priorities before investing in full development.",
      },
      {
        title: "Android & iOS development",
        description:
          "Build responsive, clean mobile apps engineered for smooth navigation and dependable performance.",
      },
      {
        title: "Backend & API integration",
        description:
          "Connect authentication, catalogues, orders, notifications, and existing business databases securely.",
      },
      {
        title: "Ecommerce & booking apps",
        description:
          "Support product browsing, enquiries, repeat orders, scheduling, and customer updates inside one app.",
      },
      {
        title: "Testing & quality assurance",
        description:
          "Manual and flow-based QA covering usability, edge cases, and device compatibility prior to launch.",
      },
      {
        title: "Maintenance & feature upgrades",
        description:
          "Ongoing bug fixes, OS compatibility updates, and phased enhancements as your users grow.",
      },
    ],
    processTitle: "How we build your mobile app.",
    process: [
      {
        title: "Scope & user flows",
        description:
          "We define core problems the app solves, essential version-one features, and realistic milestones.",
      },
      {
        title: "Prototype & UI design",
        description:
          "We design clean, tap-friendly interfaces so you can preview how every screen works early on.",
      },
      {
        title: "Build & integrate",
        description:
          "We develop the app, connect backend APIs, and test features steadily across real devices.",
      },
      {
        title: "Release & support",
        description:
          "We assist with store submission, monitor early feedback, and plan future updates thoughtfully.",
      },
    ],
    audienceTitle: "Ideal for products, portals & repeat services.",
    audienceLead:
      "A mobile app makes the most sense when customers or staff interact with your business regularly from their phones.",
    audience: [
      "Brands with repeat ordering or loyalty flows",
      "Distributors enabling dealer or sales-team apps",
      "Service businesses managing bookings on the go",
      "Startups turning a validated concept into an app",
      "Companies pairing an app with business software",
      "Teams modernizing legacy mobile experiences",
    ],
    faqs: [
      {
        question: "Should we build a website first or a mobile app?",
        answer:
          "If your primary goal is getting discovered on search and capturing new enquiries, a fast mobile-friendly website usually comes first. An app shines when users return frequently, need offline/push convenience, or work in the field.",
      },
      {
        question: "Can we launch a simpler first version and expand later?",
        answer:
          "Yes. Starting with the essential core features gets a usable app into real hands faster and lets user feedback guide later additions.",
      },
      {
        question: "Do you support the app after launch?",
        answer:
          "Yes. We stay available for maintenance, OS compatibility updates, performance checks, and new feature releases.",
      },
    ],
    ctaEyebrow: "Have an app idea in mind?",
    ctaTitle: "Let’s turn your concept into a useful",
    ctaHighlight: "app.",
    ctaCopy:
      "Share what the app should help users do. We’ll help outline the smartest scope and development path.",
  },
  {
    slug: "video-creative-production",
    icon: "Video",
    title: "Video production & creative design",
    homeTitle: "Video & creative production",
    tags: "Corporate films · Shoots · Brand creatives",
    summary:
      "Corporate videos, product explainers, photoshoots, and brand creatives crafted to communicate your story clearly.",
    detail:
      "Stand out in crowded feeds and buyer presentations with sharp visual production aligned to your marketing goals.",
    eyebrow: "Video & creative services",
    heroHeading: "Visuals that make your brand easy to",
    heroHighlight: "remember.",
    heroLead:
      "Strong creative turns complex products and company strengths into stories people actually watch and remember. We support corporate films, product explainers, photoshoots, and everyday digital creatives.",
    metaTitle: "Video Production & Creative Design | SAHIL Multimedia",
    metaDescription:
      "Explore corporate videos, product explainers, commercial photoshoots, social reels, and brand creative design from SAHIL Multimedia.",
    whyEyebrow: "Why video & creative matter",
    whyTitle: "Show what makes you",
    whyHighlight: "different.",
    whyLead:
      "Buyers decide in seconds whether a business feels polished and trustworthy. Clear product photography, concise explainer videos, and cohesive graphic design lift the performance of every website, pitch, and ad.",
    benefits: [
      {
        icon: "Camera",
        title: "Stronger product presentation",
        description:
          "Crisp visuals and clear framing help buyers understand quality, scale, and detail immediately.",
      },
      {
        icon: "Megaphone",
        title: "Higher engagement across channels",
        description:
          "Short-form videos and purposeful graphics earn far more attention on websites, social feeds, and presentations.",
      },
      {
        icon: "Layers",
        title: "Consistent brand identity",
        description:
          "Unified typography, colour, and tone ensure brochures, ads, decks, and social posts all look like one strong brand.",
      },
      {
        icon: "Target",
        title: "Creative built for marketing",
        description:
          "Every asset is shaped around a real communication goal — not just aesthetics for their own sake.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Production and design for modern brands.",
    deliverables: [
      {
        title: "Corporate & company profile videos",
        description:
          "Showcase your capabilities, team, facility, and values for websites, trade shows, and buyer pitches.",
      },
      {
        title: "Product explainer videos & reels",
        description:
          "Break down features and benefits clearly in bite-sized formats suited for web pages, LinkedIn, and Instagram.",
      },
      {
        title: "Product & commercial photoshoots",
        description:
          "Clean photography ready for ecommerce catalogues, marketplaces, websites, and marketing campaigns.",
      },
      {
        title: "Brand identity & marketing collaterals",
        description:
          "Company profiles, brochures, pitch decks, digital flyers, and event banners crafted with clarity.",
      },
      {
        title: "Social media & ad creatives",
        description:
          "Scroll-stopping static graphics, carousels, and campaign visuals tailored for paid and organic channels.",
      },
      {
        title: "Presentation & UI visual support",
        description:
          "Cohesive visual assets that keep websites, landing pages, and sales decks sharp and persuasive.",
      },
    ],
    processTitle: "How we take creative from brief to final cut.",
    process: [
      {
        title: "Brief & concept",
        description:
          "We align on the message, target audience, formats needed, and where the assets will be used.",
      },
      {
        title: "Script, storyboard & design",
        description:
          "We plan key frames, copy, shot lists, or layout directions clearly before production begins.",
      },
      {
        title: "Shoot, design & edit",
        description:
          "We produce clean visuals, polish edits, refine layouts, and keep branding crisp across every frame.",
      },
      {
        title: "Deliver & repurpose",
        description:
          "Assets are exported in ready-to-use ratios for your website, social channels, marketplaces, and sales decks.",
      },
    ],
    audienceTitle: "Ideal for brands upgrading how they show up.",
    audienceLead:
      "Great visuals pay off everywhere — from your homepage hero and product catalogue to paid ads and client meetings.",
    audience: [
      "Manufacturers showcasing factories & products",
      "Ecommerce & retail brands launching collections",
      "B2B teams preparing sales & trade-show decks",
      "Businesses running social & paid ad campaigns",
      "Companies refreshing outdated catalogues",
      "Founders introducing a new product line",
    ],
    faqs: [
      {
        question: "Can one shoot or concept be adapted for multiple platforms?",
        answer:
          "Yes. Planning ahead lets us deliver landscape cuts for websites and YouTube alongside vertical edits and stills for Instagram, LinkedIn, and ads.",
      },
      {
        question: "Do you help with concepts and scripts as well as design?",
        answer:
          "Yes. We help clarify the story, key talking points, and visual structure before jumping into production.",
      },
      {
        question: "Can you pair creative production with our marketing campaigns?",
        answer:
          "Absolutely. Because creative and digital marketing sit together, visuals are built directly to support SEO, social, website, and PPC goals.",
      },
    ],
    ctaEyebrow: "Need sharper brand visuals?",
    ctaTitle: "Let’s bring your story to",
    ctaHighlight: "life.",
    ctaCopy:
      "Share whether you need a corporate film, product shoot, catalogue refresh, or campaign creatives. We’ll plan the right scope.",
  },
  {
    slug: "marketplace-management",
    icon: "ShoppingBag",
    title: "Marketplace management",
    homeTitle: "Marketplace management",
    tags: "Amazon · Catalogues · Storefront growth",
    summary:
      "Structured listing, catalogue, content, and storefront support to help products perform better on online marketplaces.",
    detail:
      "Turn busy marketplace listings into clear, discoverable, conversion-ready product pages that support steady sales.",
    eyebrow: "Marketplace management",
    heroHeading: "Stand out and sell better on online",
    heroHighlight: "marketplaces.",
    heroLead:
      "Listing products online is only step one. Clean catalogues, keyword-rich titles, clear imagery, and ongoing account hygiene help shoppers find and choose your products on Amazon and leading marketplaces.",
    metaTitle: "Marketplace Management | SAHIL Multimedia",
    metaDescription:
      "Improve visibility and conversions on Amazon and online marketplaces with catalogue setup, listing optimization, content, and monitoring from SAHIL Multimedia.",
    whyEyebrow: "Why marketplace management matters",
    whyTitle: "Clarity wins the click on crowded",
    whyHighlight: "shelves.",
    whyLead:
      "Online shoppers compare price, images, ratings, and details side by side in seconds. Well-structured listings help your products appear for relevant searches and answer buyer doubts before they bounce.",
    benefits: [
      {
        icon: "Search",
        title: "Better listing discoverability",
        description:
          "Relevant search terms in titles, bullets, and backend fields help your products match what buyers type.",
      },
      {
        icon: "PackageCheck",
        title: "Cleaner catalogue health",
        description:
          "Accurate specs, variations, pricing checks, and organized SKUs reduce errors and missed orders.",
      },
      {
        icon: "Camera",
        title: "Stronger product pages",
        description:
          "Clear descriptions, visuals, and enhanced content give shoppers confidence to buy.",
      },
      {
        icon: "BarChart3",
        title: "Focused ongoing optimization",
        description:
          "Regular reviews keep top-performing SKUs strong and spotlight opportunities to improve visibility.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Hands-on support for marketplace growth.",
    deliverables: [
      {
        title: "Account & catalogue setup",
        description:
          "Structured onboarding, category mapping, SKU organization, and variation setup for smooth selling.",
      },
      {
        title: "Product listing optimization",
        description:
          "Clear titles, benefit-led bullet points, accurate attributes, and search-friendly descriptions.",
      },
      {
        title: "Brand storefront & enhanced content",
        description:
          "Organized brand pages and richer product visuals that make your range feel trustworthy and cohesive.",
      },
      {
        title: "Inventory & hygiene monitoring",
        description:
          "Keep track of listing status, missing details, stock visibility, and catalogue updates cleanly.",
      },
      {
        title: "Marketplace ad coordination",
        description:
          "Support sponsored product visibility alongside organic listing optimization to boost priority SKUs.",
      },
      {
        title: "Performance summaries",
        description:
          "Clear monthly updates highlighting catalogue health, visibility trends, and practical next steps.",
      },
    ],
    processTitle: "How we optimize your marketplace presence.",
    process: [
      {
        title: "Catalogue audit",
        description:
          "We review your existing listings, imagery, keywords, categories, and gaps against top competitors.",
      },
      {
        title: "Optimize & organize",
        description:
          "We sharpen titles, bullets, specs, variations, and brand storefront layouts for clarity and search fit.",
      },
      {
        title: "Support visibility",
        description:
          "We coordinate visual upgrades, promotional readiness, and targeted ad priorities around hero products.",
      },
      {
        title: "Review & refine",
        description:
          "We track how listings perform and keep improving content, pricing hygiene, and SKU presentation.",
      },
    ],
    audienceTitle: "Ideal for product brands selling online.",
    audienceLead:
      "Consistent marketplace management helps brands scale their SKU range without losing quality or visibility.",
    audience: [
      "Retail & D2C consumer brands",
      "Manufacturers expanding to direct online sales",
      "Brands managing large multi-SKU catalogues",
      "Businesses launching on Amazon & marketplaces",
      "Teams pairing marketplaces with WhatsApp or web",
      "Sellers cleaning up inconsistent product listings",
    ],
    faqs: [
      {
        question: "Can you optimize our existing listings without rebuilding the whole catalogue?",
        answer:
          "Yes. We start with an audit of your current SKUs and prioritize upgrading the listings with the highest potential impact first.",
      },
      {
        question: "Do you also support our own ecommerce website alongside marketplaces?",
        answer:
          "Yes. Many brands sell on marketplaces while growing direct orders through their own website and WhatsApp catalogue — we can align all three cleanly.",
      },
      {
        question: "Can you help create product images and graphics for listings?",
        answer:
          "Yes. Our creative team can support clean product shoots, infographic callouts, and enhanced content graphics built for marketplace standards.",
      },
    ],
    ctaEyebrow: "Want cleaner, stronger product listings?",
    ctaTitle: "Let’s grow your marketplace",
    ctaHighlight: "presence.",
    ctaCopy:
      "Tell us how many SKUs you manage and which marketplaces you sell on. We’ll suggest a practical starting plan.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getOtherServices(slug: string): ServiceItem[] {
  return services.filter((service) => service.slug !== slug);
}
