export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const navigation = {
  main: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "Industries", href: "/industries" },
    { label: "Projects", href: "/projects" },
    { label: "Technologies", href: "/technologies" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  cta: {
    label: "Let's Talk",
    href: "/contact",
  },
  footerQuickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Technologies", href: "/technologies" },
    { label: "Insights & Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  footerLegalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
