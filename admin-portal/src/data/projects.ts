export type CreativeCategory =
  | "Web Design"
  | "Brand Creative"
  | "Social Media"
  | "Video & Reel"
  | "Ecommerce"
  | "Software & App"
  | "Campaign";

export interface CreativeProject {
  slug: string;
  title: string;
  clientName: string;
  category: CreativeCategory;
  summary: string;
  description: string;
  accent: "purple" | "orange" | "plum";
  tags: string[];
  deliverables: string[];
  imageUrl?: string;
  projectUrl?: string;
  featured: boolean;
  publishedDate: string;
  status?: "published" | "draft";
  createdAt?: string;
  updatedAt?: string;
}

export const creativeCategories: CreativeCategory[] = [
  "Web Design",
  "Brand Creative",
  "Social Media",
  "Video & Reel",
  "Ecommerce",
  "Software & App",
  "Campaign",
];

export const defaultCreatives: CreativeProject[] = [
  {
    slug: "costa-ups-power",
    title: "Costa UPS Power Website Experience",
    clientName: "Costa UPS Power",
    category: "Web Design",
    summary:
      "Product-focused digital presence showcasing industrial UPS batteries with clear navigation and straightforward enquiry paths.",
    description:
      "Structured website experience helping buyers explore battery options, specifications, and contact pathways clearly across desktop and mobile devices.",
    accent: "purple",
    tags: ["Website", "Industrial", "B2B"],
    deliverables: [
      "Responsive website design",
      "Product & specification presentation",
      "Enquiry flow structure",
    ],
    projectUrl: "https://www.upsbatteriesindia.com/",
    featured: true,
    publishedDate: "2026",
    status: "published",
  },
  {
    slug: "costa-power-industries",
    title: "Costa Power Industries Digital Presence",
    clientName: "Costa Power Industries Pvt. Ltd.",
    category: "Brand Creative",
    summary:
      "Supporting industrial power capabilities with structured digital presentation and practical online visibility.",
    description:
      "Focused communication assets designed to present technical offerings clearly to corporate and industrial buyers.",
    accent: "orange",
    tags: ["Power", "B2B", "Brand"],
    deliverables: [
      "Company profile presentation",
      "Digital brand assets",
      "Ongoing digital support",
    ],
    featured: false,
    publishedDate: "2026",
    status: "published",
  },
  {
    slug: "kalyani-switchgears",
    title: "Kalyani SwitchGears Digital Showcase",
    clientName: "Kalyani SwitchGears",
    category: "Web Design",
    summary:
      "Clear, dependable digital positioning built for electrical and switchgear buyers evaluating reliable partners.",
    description:
      "Organized presentation emphasizing clarity, product discoverability, and trust for B2B enquiries.",
    accent: "plum",
    tags: ["Switchgears", "Electrical", "Web"],
    deliverables: [
      "Structured digital presence",
      "Mobile-ready layout",
      "Business enquiry integration",
    ],
    featured: false,
    publishedDate: "2026",
    status: "published",
  },
  {
    slug: "ophais-electric-india",
    title: "Ophais Electric India Support",
    clientName: "Ophais Electric India Pvt. Ltd.",
    category: "Campaign",
    summary:
      "Practical digital support strengthening market reach and credibility across electrical and industrial audiences.",
    description:
      "Cohesive digital communication aligned with business growth and buyer trust.",
    accent: "purple",
    tags: ["Electric", "B2B", "Digital"],
    deliverables: [
      "Digital visibility support",
      "Structured service messaging",
      "Responsive consultation",
    ],
    featured: false,
    publishedDate: "2026",
    status: "published",
  },
  {
    slug: "garud-and-associates",
    title: "Garud & Associates Advisory Presence",
    clientName: "Garud & Associates",
    category: "Brand Creative",
    summary:
      "Clean, professional presentation designed for a service-led advisory firm focused on credibility and clarity.",
    description:
      "Thoughtful visual hierarchy helping prospective clients understand core services quickly.",
    accent: "orange",
    tags: ["Consulting", "Professional", "Brand"],
    deliverables: [
      "Professional digital identity",
      "Service overview structure",
      "Clear contact pathways",
    ],
    featured: false,
    publishedDate: "2026",
    status: "published",
  },
  {
    slug: "mil-india",
    title: "Mil India Digital Solutions",
    clientName: "Mil India",
    category: "Software & App",
    summary:
      "Practical digital and business solution support helping streamline communication and everyday operations.",
    description:
      "Tailored implementation supporting organized workflows and dependable online presence.",
    accent: "plum",
    tags: ["Business", "Solutions", "Support"],
    deliverables: [
      "Practical digital setup",
      "Workflow alignment",
      "Ongoing guidance",
    ],
    featured: false,
    publishedDate: "2026",
    status: "published",
  },
];
