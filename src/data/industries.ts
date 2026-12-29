export interface IndustryItem {
  id: string;
  name: string;
  icon: string;
  summary: string;
  solutions: string[];
  keyFocus: string;
}

export const industries: IndustryItem[] = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "Factory",
    summary:
      "End-to-end production tracking, raw material inventory, bill of materials, and shop-floor reporting.",
    solutions: ["Custom ERP", "Inventory & BOM", "Quality & Dispatch Tracking"],
    keyFocus: "Real-time visibility from raw material procurement to finished goods.",
  },
  {
    id: "petroleum-energy",
    name: "Petroleum & Energy",
    icon: "Fuel",
    summary:
      "Operational compliance, fleet & depot logistics, automated invoicing, and multi-site reporting.",
    solutions: ["Operations ERP", "Automated Reporting", "Fleet & Dispatch Workflows"],
    keyFocus: "Accurate volume tracking, safety compliance logs, and billing automation.",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: "HeartPulse",
    summary:
      "Patient inquiry management, appointment scheduling, billing workflows, and secure digital portals.",
    solutions: ["Patient CRM", "WhatsApp Reminders", "Clinic Management Portals"],
    keyFocus: "Streamlined front-desk coordination and responsive patient communication.",
  },
  {
    id: "retail",
    name: "Retail",
    icon: "Store",
    summary:
      "Multi-store inventory synchronization, POS integration, supplier purchasing, and loyalty CRM.",
    solutions: ["Inventory ERP", "Customer Loyalty CRM", "Automated Reordering"],
    keyFocus: "Unified stock control and faster checkout across retail locations.",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    icon: "ShoppingBag",
    summary:
      "High-converting storefronts, order fulfillment automation, payment integration, and retention marketing.",
    solutions: ["E-commerce Platforms", "Order & Stock Sync", "SEO & Performance Ads"],
    keyFocus: "Fast shopping experiences connected seamlessly to back-office fulfillment.",
  },
  {
    id: "education",
    name: "Education",
    icon: "GraduationCap",
    summary:
      "Admissions lead pipelines, student communication automation, fee management, and institutional websites.",
    solutions: ["Admissions CRM", "Automated Inquiry Bots", "Institutional Web Portals"],
    keyFocus: "Organized counselor follow-ups and transparent parent/student portals.",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    summary:
      "Property showcase portals, site-visit scheduling, broker/lead CRM, and automated WhatsApp follow-ups.",
    solutions: ["Real Estate CRM", "Property Web Portals", "Lead Nurturing Automation"],
    keyFocus: "Zero missed buyer inquiries and clear visibility into project inventories.",
  },
  {
    id: "logistics",
    name: "Logistics",
    icon: "Truck",
    summary:
      "Shipment tracking dashboards, vendor coordination, rental/fleet management, and automated billing.",
    solutions: ["Dispatch & Rental ERP", "Webhook Integrations", "Operations Analytics"],
    keyFocus: "Reducing manual coordination across dispatchers, drivers, and clients.",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    icon: "Briefcase",
    summary:
      "Client onboarding workflows, proposal & project tracking, executive dashboards, and authority websites.",
    solutions: ["Client Portals", "CRM & Pipeline", "Document Automation"],
    keyFocus: "Turning consultations into structured, repeatable client engagements.",
  },
  {
    id: "startups-smes",
    name: "Startups & SMEs",
    icon: "Rocket",
    summary:
      "Lean MVPs, scalable web platforms, foundational CRM/ERP systems, and AI workflow automation.",
    solutions: ["MVP Engineering", "Growth Websites", "n8n & AI Automation"],
    keyFocus: "Practical, budget-conscious technology that scales as traction grows.",
  },
];
