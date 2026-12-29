export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: string;
  offerings: string[];
  benefits: string[];
  workflow: {
    step: string;
    detail: string;
  }[];
  idealFor: string;
}

export const services: ServiceItem[] = [
  {
    slug: "erp-development",
    title: "ERP Development",
    shortTitle: "ERP Systems",
    tagline: "Unified operational control tailored to your exact workflows.",
    description:
      "Custom enterprise resource planning platforms that connect inventory, sales, purchasing, manufacturing, accounting, and reporting in one reliable system.",
    icon: "Database",
    offerings: [
      "Custom ERP Software",
      "Inventory Management",
      "Sales & Purchase Management",
      "Accounting & Finance",
      "Manufacturing Management",
      "Rental & Service Management",
      "Reporting & Analytics",
    ],
    benefits: [
      "Eliminate disconnected spreadsheets and duplicate manual data entry.",
      "Gain real-time visibility across stock levels, orders, and receivables.",
      "Enforce role-based approvals and clean audit trails across departments.",
      "Scale modules incrementally as your business expands.",
    ],
    workflow: [
      { step: "Process Mapping", detail: "Audit existing departmental workflows, approvals, and bottlenecks." },
      { step: "Modular Architecture", detail: "Design database schemas and role permissions around your operations." },
      { step: "Iterative Rollout", detail: "Build and validate core modules like inventory and billing first." },
      { step: "Team Onboarding", detail: "Data migration, staff training, and structured post-launch support." },
    ],
    idealFor: "Growing manufacturers, distributors, rental operators, and multi-branch enterprises.",
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    shortTitle: "CRM Platforms",
    tagline: "Structured pipelines and automated follow-ups that convert leads.",
    description:
      "Purpose-built customer relationship management systems designed to capture inquiries, organize sales pipelines, automate follow-ups, and track team performance.",
    icon: "Users",
    offerings: [
      "Lead Management",
      "Customer Management",
      "Sales Pipeline",
      "Follow-up Automation",
      "Customer Communication",
      "Sales Performance Tracking",
    ],
    benefits: [
      "Ensure zero missed inquiries with centralized lead capture and assignment.",
      "Track every quote, call, and milestone across custom pipeline stages.",
      "Automate timely reminders and follow-up sequences for sales teams.",
      "Measure conversion rates and revenue forecasts with clarity.",
    ],
    workflow: [
      { step: "Pipeline Design", detail: "Define lead sources, qualification stages, and sales handoffs." },
      { step: "Channel Integration", detail: "Connect website forms, email, and messaging touchpoints." },
      { step: "Automation Rules", detail: "Configure assignment, reminders, and follow-up triggers." },
      { step: "Analytics Setup", detail: "Deploy team performance and conversion dashboards." },
    ],
    idealFor: "B2B sales teams, service providers, real estate firms, and high-touch agencies.",
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Websites",
    tagline: "Fast, credible digital storefronts engineered to convert.",
    description:
      "Modern, responsive corporate websites, e-commerce platforms, and high-converting landing pages built with clean architecture and technical SEO.",
    icon: "Globe",
    offerings: [
      "Corporate Websites",
      "Business Websites",
      "E-commerce Websites",
      "Portfolio Websites",
      "Landing Pages",
      "Website Redesign",
    ],
    benefits: [
      "Build immediate brand credibility with polished, modern UI/UX.",
      "Deliver fast page loads and responsive layouts across all devices.",
      "Improve organic search discoverability with semantic HTML and structured metadata.",
      "Capture qualified leads through integrated inquiry and CRM flows.",
    ],
    workflow: [
      { step: "Content & UX Strategy", detail: "Structure messaging, navigation, and conversion paths." },
      { step: "Visual Design", detail: "Craft a responsive design system aligned with your brand identity." },
      { step: "Modern Engineering", detail: "Develop with Next.js, TypeScript, and performance best practices." },
      { step: "SEO & Launch", detail: "Verify Core Web Vitals, metadata, and analytics before go-live." },
    ],
    idealFor: "Established businesses upgrading their presence and ambitious startups launching online.",
  },
  {
    slug: "ai-business-automation",
    title: "AI & Business Automation",
    shortTitle: "AI & Automation",
    tagline: "Practical intelligence that removes repetitive manual work.",
    description:
      "Intelligent chatbots, n8n workflow orchestration, document processing, WhatsApp automation, and AI assistants integrated directly into your business tools.",
    icon: "Cpu",
    offerings: [
      "AI Chatbots",
      "Workflow Automation",
      "WhatsApp Automation",
      "Automated Reporting",
      "AI Business Assistants",
      "Document Processing",
      "AI-Powered Business Analytics",
      "n8n Automation",
    ],
    benefits: [
      "Automate repetitive data transfers between CRM, ERP, email, and spreadsheets.",
      "Respond to customer inquiries faster with context-aware AI assistants.",
      "Extract structured data from invoices, forms, and operational documents.",
      "Generate scheduled management summaries without manual compilation.",
    ],
    workflow: [
      { step: "Automation Audit", detail: "Identify high-volume, repetitive tasks with clear ROI." },
      { step: "Workflow Orchestration", detail: "Connect APIs, webhooks, and n8n pipelines reliably." },
      { step: "AI Guardrails", detail: "Configure LLM prompts, validation, and human-in-the-loop checks." },
      { step: "Monitoring", detail: "Track execution logs, error alerts, and time saved." },
    ],
    idealFor: "Operations-heavy teams looking to scale output without proportional headcount growth.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    tagline: "Consistent visibility and qualified demand generation.",
    description:
      "Data-informed SEO, content marketing, social media management, and targeted digital campaigns built to attract and convert your ideal business audience.",
    icon: "Megaphone",
    offerings: [
      "SEO",
      "Social Media Management",
      "Digital Advertising",
      "Content Marketing",
      "Brand Development",
      "Lead Generation",
    ],
    benefits: [
      "Strengthen search rankings for high-intent commercial keywords.",
      "Maintain a cohesive, authoritative brand voice across digital channels.",
      "Align ad spend and landing pages around measurable inquiry quality.",
      "Connect marketing campaigns directly to CRM lead tracking.",
    ],
    workflow: [
      { step: "Market & Audit", detail: "Review current search presence, competitors, and audience intent." },
      { step: "Channel Strategy", detail: "Plan SEO, content pillars, and paid acquisition priorities." },
      { step: "Campaign Execution", detail: "Publish optimized assets and manage targeted campaigns." },
      { step: "Reporting & Tuning", detail: "Refine messaging and targeting based on conversion data." },
    ],
    idealFor: "Businesses seeking steady inbound leads and stronger regional or national visibility.",
  },
  {
    slug: "business-management-solutions",
    title: "Business & Management Solutions",
    shortTitle: "Consulting",
    tagline: "Aligning operations, analytics, and technology with strategy.",
    description:
      "Practical business process optimization, digital transformation consulting, and executive analytics that turn operational data into clear decisions.",
    icon: "LineChart",
    offerings: [
      "Business Process Optimization",
      "Business Consulting",
      "Operational Automation",
      "Business Analytics",
      "Performance Monitoring",
      "Digital Transformation Consulting",
    ],
    benefits: [
      "Identify operational friction before investing in custom software.",
      "Establish clear KPIs and executive dashboards using Power BI and SQL.",
      "Standardize SOPs across departments and growing teams.",
      "Create a realistic, budget-conscious technology roadmap.",
    ],
    workflow: [
      { step: "Operational Diagnostic", detail: "Evaluate workflows, tools, and reporting gaps." },
      { step: "Roadmap Definition", detail: "Prioritize quick wins alongside long-term system upgrades." },
      { step: "KPI & BI Modeling", detail: "Structure reliable data pipelines for leadership visibility." },
      { step: "Advisory Support", detail: "Guide implementation and team adoption across milestones." },
    ],
    idealFor: "Founders and leadership teams modernizing legacy operations and decision-making.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
