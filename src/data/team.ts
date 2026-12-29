export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  bio: string;
  initials: string;
  linkedinUrl?: string;
  isPlaceholder: boolean;
}

/**
 * Editable placeholder team profiles until official leadership & team details are provided.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "leadership-strategy",
    name: "Leadership & Business Strategy",
    designation: "Founder / Principal Consultant (Placeholder)",
    bio: "Guides client discovery, operational diagnostics, and technology roadmaps to ensure every solution aligns with measurable business goals.",
    initials: "SN",
    isPlaceholder: true,
  },
  {
    id: "software-architecture",
    name: "Full-Stack & ERP Architecture",
    designation: "Lead Software Engineer (Placeholder)",
    bio: "Architects custom ERP, CRM, and web platforms using Next.js, Node.js, Python, and relational databases with a focus on reliability.",
    initials: "SE",
    isPlaceholder: true,
  },
  {
    id: "ai-automation",
    name: "AI & Process Automation",
    designation: "Automation & AI Engineer (Placeholder)",
    bio: "Designs n8n workflows, LLM assistants, and API integrations that eliminate repetitive manual tasks across sales and operations.",
    initials: "AI",
    isPlaceholder: true,
  },
  {
    id: "ui-ux-growth",
    name: "UI/UX & Digital Growth",
    designation: "Product Design & SEO Lead (Placeholder)",
    bio: "Crafts clean, accessible user interfaces and technical SEO strategies that help businesses build authority and convert inquiries.",
    initials: "UX",
    isPlaceholder: true,
  },
];
