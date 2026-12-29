export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface Advantage {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const company = {
  name: "SoftNexa Technologies",
  shortName: "SoftNexa",
  tagline: "Technology That Moves Business Forward.",
  heroSupportingText:
    "We help businesses simplify operations, strengthen their digital presence, and unlock new growth opportunities through customized software, intelligent automation, and innovative digital solutions.",
  trustHeading: "Your Business Deserves Smarter Technology.",
  trustIntro:
    "From managing everyday operations to embracing intelligent automation, we create digital solutions designed around the way your business works.",
  aboutHeading: "Technology Meets Business Understanding.",
  aboutParagraphs: [
    "SoftNexa is a business technology and digital solutions company dedicated to transforming the way organizations operate and grow. We combine software development, intelligent automation, and digital innovation to deliver solutions that align with real business objectives.",
    "Our expertise spans customized ERP and CRM systems, professional website development, AI-driven automation, and digital business management solutions. We focus on creating connected, scalable, and efficient systems that help organizations improve productivity, make informed decisions, and build stronger business foundations.",
  ],
  vision:
    "To become a trusted global technology and business solutions partner, helping organizations innovate, operate smarter, and grow sustainably.",
  mission:
    "To transform business challenges into practical digital solutions through customized software, intelligent automation, and innovative technology.",
  philosophy:
    "Technology should simplify business, solve real problems, and create meaningful impact.",
  coreValues: [
    {
      title: "Innovation",
      description: "Applying modern engineering and practical AI where it creates measurable operational clarity.",
      icon: "Sparkles",
    },
    {
      title: "Quality",
      description: "Clean architecture, reliable testing, and maintainable systems built for everyday business use.",
      icon: "ShieldCheck",
    },
    {
      title: "Trust",
      description: "Honest recommendations, realistic timelines, and dependable long-term technical stewardship.",
      icon: "Handshake",
    },
    {
      title: "Transparency",
      description: "Clear communication across scope, architecture, milestones, and project execution.",
      icon: "Eye",
    },
    {
      title: "Commitment",
      description: "Dedicated ownership from initial discovery through deployment and ongoing support.",
      icon: "Target",
    },
    {
      title: "Client Success",
      description: "Measuring every feature against whether it simplifies workflows and supports business growth.",
      icon: "TrendingUp",
    },
    {
      title: "Continuous Growth",
      description: "Evolving systems alongside your organization as operations, teams, and markets expand.",
      icon: "Layers",
    },
  ] as CoreValue[],
  advantages: [
    {
      number: "01",
      title: "Customized Business Solutions",
      description: "We develop solutions around individual business workflows and requirements.",
    },
    {
      number: "02",
      title: "One Partner for Multiple Technology Needs",
      description: "ERP, CRM, websites, AI automation, and digital marketing under one roof.",
    },
    {
      number: "03",
      title: "Intelligent AI & Business Automation",
      description: "We identify opportunities to reduce repetitive work and improve productivity.",
    },
    {
      number: "04",
      title: "Simple & User-Friendly Technology",
      description: "We focus on clean interfaces and practical functionalities.",
    },
    {
      number: "05",
      title: "Scalable & Future-Ready Solutions",
      description: "Our solutions are designed to evolve with business requirements.",
    },
    {
      number: "06",
      title: "Transparent Communication",
      description: "We maintain clear communication throughout project execution.",
    },
    {
      number: "07",
      title: "Ongoing Support & Maintenance",
      description: "We aim to provide assistance and improvements under agreed support arrangements.",
    },
    {
      number: "08",
      title: "Practical & Budget-Conscious Solutions",
      description: "We recommend solutions aligned with business needs and budgets.",
    },
  ] as Advantage[],
  processSteps: [
    {
      step: "01",
      title: "Understanding Requirements",
      description:
        "We map your current operations, bottlenecks, team workflows, and business goals before writing a single line of code.",
      deliverable: "Discovery Brief & Scope Matrix",
    },
    {
      step: "02",
      title: "Planning & Strategy",
      description:
        "We architect the system structure, data models, integrations, and phased delivery milestones aligned with your budget.",
      deliverable: "System Architecture & Roadmap",
    },
    {
      step: "03",
      title: "UI/UX & Design",
      description:
        "We design clean, intuitive interfaces tailored to the staff, managers, and customers who will use the platform daily.",
      deliverable: "Interactive Prototypes & Design System",
    },
    {
      step: "04",
      title: "Development",
      description:
        "Our engineering team builds modular, secure software, automation pipelines, and responsive web experiences.",
      deliverable: "Production-Ready Application Modules",
    },
    {
      step: "05",
      title: "Testing & Deployment",
      description:
        "We conduct functional, security, and performance verification prior to launching on reliable cloud infrastructure.",
      deliverable: "QA Sign-Off & Live Deployment",
    },
    {
      step: "06",
      title: "Support & Maintenance",
      description:
        "Post-launch monitoring, iterative enhancements, and responsive assistance under agreed support arrangements.",
      deliverable: "Ongoing SLA & System Evolution",
    },
  ] as ProcessStep[],
  contact: {
    // Editable placeholders until official company details are confirmed
    email: "contact@softnexa.example",
    phone: "+91 00000 00000",
    whatsappNumber: "", // Add verified E.164 digits without '+' (e.g. "9198XXXXXXXX") to enable WhatsApp link
    addressLine1: "Business Technology Center (Address Pending Final Confirmation)",
    city: "Vadodara",
    state: "Gujarat",
    country: "India",
    businessHours: "Monday – Saturday, 9:30 AM – 6:30 PM IST",
    notice: "Contact details shown are editable placeholders pending final company confirmation.",
  },
  social: {
    linkedin: "",
    github: "",
    x: "",
    instagram: "",
  },
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://softnexa.example",
    defaultTitle: "SoftNexa Technologies | Technology That Moves Business Forward",
    defaultDescription:
      "SoftNexa Technologies in Vadodara, Gujarat, India provides Custom ERP Development, CRM Software, Business Websites, AI & Business Process Automation, Digital Marketing, and Management Consulting.",
    keywords: [
      "ERP Software Development Company",
      "Custom ERP Solutions",
      "CRM Software Development",
      "AI Automation Services",
      "Business Process Automation",
      "Website Development Company",
      "Digital Transformation Solutions",
      "Business Management Software",
      "IT Solutions Company in Vadodara",
    ],
  },
} as const;
