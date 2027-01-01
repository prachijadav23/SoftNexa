import type { Metadata } from "next";
import { Inter, Manrope, Geist_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileDock } from "@/components/layout/MobileDock";
import {
  ScrollProgress,
  PageTransitionWrapper,
} from "@/components/motion/MotionPrimitives";
import { company } from "@/data/company";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.seo.siteUrl),
  title: {
    default: company.seo.defaultTitle,
    template: `%s | ${company.name}`,
  },
  description: company.seo.defaultDescription,
  keywords: [...company.seo.keywords],
  authors: [{ name: company.name }],
  creator: company.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: company.seo.siteUrl,
    siteName: company.name,
    title: company.seo.defaultTitle,
    description: company.seo.defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: company.seo.defaultTitle,
    description: company.seo.defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: company.name,
    description: company.seo.defaultDescription,
    url: company.seo.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.contact.city,
      addressRegion: company.contact.state,
      addressCountry: "IN",
    },
    areaServed: ["Vadodara", "Gujarat", "India", "Global"],
    serviceType: [
      "Custom ERP Development",
      "CRM Software Development",
      "Business Website Development",
      "AI & Business Process Automation",
      "Digital Marketing",
      "Business Management Consulting",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-[#2563EB]/40 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <Navbar />
          <PageTransitionWrapper>{children}</PageTransitionWrapper>
          <Footer />
          <MobileDock />
        </MotionConfig>
      </body>
    </html>
  );
}
