export type ProjectCategory = "ERP" | "CRM" | "Websites" | "AI Automation" | "Business Analytics";
export type ProjectStatus = "Demo Concept" | "In Development" | "Completed";

export interface ProjectItem {
  slug: string;
  title: string;
  industry: string;
  category: ProjectCategory;
  status: ProjectStatus;
  isPlaceholder: boolean;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  expectedOutcomes: string[];
  accentColor: string;
  imageUrl: string;
  demoVideoUrl?: string;
}

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "ERP",
  "CRM",
  "Websites",
  "AI Automation",
  "Business Analytics",
];

/**
 * Editable demo project placeholders until actual approved client case studies are supplied.
 * Statuses clearly distinguish Demo Concept vs In Development vs Completed.
 */
export const projects: ProjectItem[] = [
  {
    slug: "modular-manufacturing-erp-blueprint",
    title: "Modular Manufacturing & Inventory ERP",
    industry: "Manufacturing",
    category: "ERP",
    status: "Demo Concept",
    isPlaceholder: true,
    shortDescription:
      "Unified ERP architecture connecting raw material inventory, production orders, sales billing, and executive reporting.",
    overview:
      "A reference ERP platform designed for small-to-midsize manufacturing units replacing fragmented spreadsheets with role-based operational workflows.",
    challenge:
      "Disconnected stock sheets, delayed purchase approvals, and manual GST/invoice reconciliation often create inventory blind spots and dispatch delays.",
    solution:
      "A modular web-based ERP featuring real-time stock ledgers, Bill of Materials (BOM) tracking, purchase-to-pay approvals, and automated financial summaries.",
    features: [
      "Multi-warehouse inventory & low-stock alerts",
      "Bill of Materials (BOM) & production batch tracking",
      "Sales quotations, purchase orders & automated invoicing",
      "Role-based access control & audit logs",
      "Exportable financial & operational reports",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    expectedOutcomes: [
      "Single source of truth across procurement, production, and dispatch",
      "Faster order-to-invoice turnaround with fewer manual entry errors",
      "Clear visibility into unit costs and stock valuation",
    ],
    accentColor: "#2563EB",
    imageUrl: "/images/project-erp.jpg",
  },
  {
    slug: "b2b-sales-pipeline-crm-system",
    title: "B2B Lead & Sales Pipeline CRM",
    industry: "Real Estate & Services",
    category: "CRM",
    status: "Demo Concept",
    isPlaceholder: true,
    shortDescription:
      "Structured CRM workspace with automated lead capture, stage-by-stage follow-up reminders, and conversion tracking.",
    overview:
      "A clean, customizable CRM blueprint built for sales teams that need fast lead response times without enterprise software bloat.",
    challenge:
      "Inquiries arriving from websites, WhatsApp, and referrals frequently slip through the cracks when tracked in personal phones or static sheets.",
    solution:
      "Centralized lead inbox with automatic round-robin or territory assignment, scheduled follow-up tasks, and visual pipeline stage analytics.",
    features: [
      "Unified lead capture from web forms & webhooks",
      "Customizable Kanban & table pipeline views",
      "Automated follow-up reminders & activity timeline",
      "Quotation status & sales rep performance tracking",
      "Instant search & segmented customer tagging",
    ],
    technologies: ["React.js", "Next.js", "Supabase", "PostgreSQL", "n8n"],
    expectedOutcomes: [
      "Consistent inquiry response workflows across the sales team",
      "Transparent visibility into active deals and bottlenecks",
      "Structured historical record of every customer interaction",
    ],
    accentColor: "#2563EB",
    imageUrl: "/images/about-1.jpg",
  },
  {
    slug: "ai-whatsapp-workflow-automation-suite",
    title: "AI Inquiry & n8n Workflow Automation",
    industry: "Healthcare & Education",
    category: "AI Automation",
    status: "In Development",
    isPlaceholder: true,
    shortDescription:
      "Automated lead qualification, WhatsApp response routing, document extraction, and scheduled management summaries.",
    overview:
      "An intelligent automation architecture combining n8n orchestration with LLM-assisted classification to reduce repetitive front-desk and back-office work.",
    challenge:
      "Teams spend hours every day answering repetitive FAQ inquiries, copying form submissions into CRMs, and compiling daily status reports.",
    solution:
      "Event-driven automation pipelines triggered via webhooks that classify inquiries, route qualified leads to staff, and generate structured summaries.",
    features: [
      "n8n multi-step workflow orchestration across APIs",
      "Context-aware AI assistant with strict human handoff rules",
      "Automated document & invoice data extraction",
      "Scheduled daily/weekly operational summary reports",
      "Error logging & retry safeguards",
    ],
    technologies: ["Python", "n8n", "LLMs", "APIs", "Webhooks", "PostgreSQL"],
    expectedOutcomes: [
      "Significant reduction in manual copy-paste data entry",
      "Faster initial response times for incoming inquiries",
      "Reliable audit trail for every automated workflow run",
    ],
    accentColor: "#3B82F6",
    imageUrl: "/images/project-ai.jpg",
  },
  {
    slug: "corporate-digital-flagship-platform",
    title: "High-Conversion Corporate Web Platform",
    industry: "Professional Services",
    category: "Websites",
    status: "Demo Concept",
    isPlaceholder: true,
    shortDescription:
      "Modern, SEO-engineered corporate website architecture with interactive service explorers and integrated lead capture.",
    overview:
      "A performance-first corporate web template engineered for credibility, Core Web Vitals, technical SEO, and seamless CRM integration.",
    challenge:
      "Outdated, slow websites fail to communicate domain expertise and lose qualified prospects before they ever submit an inquiry.",
    solution:
      "Server-rendered Next.js architecture with structured schema markup, accessible UI components, and validated multi-step inquiry routing.",
    features: [
      "Sub-second page transitions & optimized asset delivery",
      "Technical SEO, Open Graph & JSON-LD structured data",
      "Interactive service & portfolio filtering",
      "Server-validated inquiry forms with spam protection",
      "Mobile-first responsive layout across all viewports",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Vercel"],
    expectedOutcomes: [
      "Stronger first impression and brand authority",
      "Improved search engine crawlability and semantic structure",
      "Higher inquiry completion rates across mobile and desktop",
    ],
    accentColor: "#1D4ED8",
    imageUrl: "/images/project-web.jpg",
  },
  {
    slug: "executive-operations-analytics-hub",
    title: "Executive Operations & BI Analytics Hub",
    industry: "Logistics & Retail",
    category: "Business Analytics",
    status: "Demo Concept",
    isPlaceholder: true,
    shortDescription:
      "Centralized SQL & Power BI reporting layer transforming raw operational data into clear leadership dashboards.",
    overview:
      "An analytics and KPI monitoring solution designed to unify sales, inventory, and operational metrics into actionable visual reports.",
    challenge:
      "Leadership teams often wait days for manual spreadsheet reports to understand cash flow, margins, or regional performance.",
    solution:
      "Automated SQL data pipelines feeding interactive Power BI and web-based executive dashboards with drill-down capability.",
    features: [
      "Automated ETL pipelines from ERP and CRM databases",
      "Revenue, margin, and inventory turnover KPIs",
      "Regional & branch-level performance comparisons",
      "Scheduled executive summary exports",
      "Role-filtered dashboard views",
    ],
    technologies: ["Power BI", "SQL", "Python", "PostgreSQL", "Next.js"],
    expectedOutcomes: [
      "Faster, evidence-based operational decision-making",
      "Elimination of manual weekly report compilation",
      "Consistent KPI definitions across departments",
    ],
    accentColor: "#0284C7",
    imageUrl: "/images/about-4.jpg",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
