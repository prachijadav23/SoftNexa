export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  content: string[];
  isEditorialDraft: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "when-growing-businesses-outgrow-spreadsheets-erp",
    title: "When Growing Businesses Outgrow Spreadsheets: Signs You Need a Custom ERP",
    category: "ERP & Operations",
    readTime: "5 min read",
    publishedLabel: "Editorial Guide",
    excerpt:
      "Recognize the operational bottlenecks—from stock discrepancies to delayed invoicing—that signal it is time for a unified ERP workflow.",
    content: [
      "Spreadsheets are an excellent starting point for early-stage operations. They are flexible, familiar, and require zero setup cost. However, as order volumes, SKUs, and team members grow, disconnected sheets quickly become a source of operational friction.",
      "Common warning signs include duplicate data entry between sales and accounts, inventory counts that never quite match warehouse reality, and leadership waiting days for basic margin or receivable summaries.",
      "A custom ERP does not have to be an overwhelming multi-year project. By starting with core modules—such as inventory, purchasing, sales billing, and role-based approvals—businesses can establish a single source of truth and expand incrementally.",
    ],
    isEditorialDraft: true,
  },
  {
    slug: "practical-ai-and-n8n-automation-for-smes",
    title: "Practical AI & n8n Automation: High-ROI Workflows for SMEs",
    category: "AI & Automation",
    readTime: "4 min read",
    publishedLabel: "Editorial Guide",
    excerpt:
      "Where business process automation actually saves time today—without overcomplicating your existing tools.",
    content: [
      "Automation delivers the strongest return when it targets repetitive, rule-based handoffs that happen dozens of times a day: routing website inquiries into a CRM, sending structured follow-up alerts, or extracting fields from incoming documents.",
      "Using orchestration platforms like n8n alongside modern APIs and webhooks, businesses can connect their website, email, WhatsApp, and internal databases without replacing their entire software stack.",
      "Adding LLMs selectively—for summarizing inquiries, drafting structured responses, or classifying support requests with human oversight—keeps automation reliable and predictable.",
    ],
    isEditorialDraft: true,
  },
  {
    slug: "building-a-b2b-website-that-generates-qualified-inquiries",
    title: "Why Your Corporate Website Should Be Engineered Like a Business System",
    category: "Web & Digital Growth",
    readTime: "4 min read",
    publishedLabel: "Editorial Guide",
    excerpt:
      "Moving beyond static brochure pages to fast, SEO-structured web platforms connected directly to your CRM.",
    content: [
      "A modern corporate website is often the first due-diligence check a prospective client performs. Slow load times, unclear service positioning, or broken mobile layouts quietly erode trust before a conversation even starts.",
      "Treating your website as an integrated business system means combining clean UX, semantic HTML, local and commercial SEO metadata, and validated inquiry forms that route leads directly to your sales team.",
    ],
    isEditorialDraft: true,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
