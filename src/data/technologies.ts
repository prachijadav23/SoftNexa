export interface TechCategory {
  category: string;
  description: string;
  items: {
    name: string;
    role: string;
  }[];
}

export const technologyCategories: TechCategory[] = [
  {
    category: "Frontend",
    description: "Fast, accessible, and responsive user interfaces built on modern web standards.",
    items: [
      { name: "React.js", role: "Interactive Component Architecture" },
      { name: "Next.js", role: "Full-Stack SSR & App Router" },
      { name: "HTML", role: "Semantic Web Structure" },
      { name: "CSS", role: "Modern Responsive Styling" },
      { name: "JavaScript", role: "Client & Full-Stack Logic" },
    ],
  },
  {
    category: "Backend",
    description: "Reliable APIs, business logic, and scalable server-side services.",
    items: [
      { name: "Node.js", role: "Event-Driven Runtime" },
      { name: "Express.js", role: "REST APIs & Middleware" },
      { name: "Python", role: "Automation, Data & AI Services" },
    ],
  },
  {
    category: "Database",
    description: "Structured relational and flexible document storage for business data.",
    items: [
      { name: "PostgreSQL", role: "Relational Enterprise Data" },
      { name: "MySQL", role: "Transactional Web & ERP Storage" },
      { name: "MongoDB", role: "Flexible Document Databases" },
      { name: "Supabase", role: "Managed Postgres, Auth & Realtime" },
    ],
  },
  {
    category: "AI & Machine Learning",
    description: "Practical intelligence integrated safely into business workflows.",
    items: [
      { name: "Python", role: "AI Pipelines & Data Processing" },
      { name: "Machine Learning", role: "Predictive & Classification Models" },
      { name: "LLMs", role: "Assistants, Summaries & Extraction" },
    ],
  },
  {
    category: "Automation",
    description: "Connecting tools, CRMs, ERPs, and messaging channels seamlessly.",
    items: [
      { name: "n8n", role: "Visual Workflow Orchestration" },
      { name: "APIs", role: "System-to-System Integration" },
      { name: "Webhooks", role: "Real-Time Event Triggers" },
    ],
  },
  {
    category: "Cloud",
    description: "Dependable hosting, global edge delivery, and scalable infrastructure.",
    items: [
      { name: "Vercel", role: "Next.js Edge & Production Hosting" },
      { name: "AWS", role: "Scalable Cloud Infrastructure" },
      { name: "Hostinger", role: "Managed Web & Business Hosting" },
    ],
  },
  {
    category: "Analytics",
    description: "Turning operational records into clear executive decisions.",
    items: [
      { name: "Power BI", role: "Executive Dashboards & BI" },
      { name: "Python", role: "Data Cleaning & Analysis" },
      { name: "SQL", role: "Structured Reporting Queries" },
    ],
  },
];
