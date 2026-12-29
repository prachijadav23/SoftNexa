import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for using the ${company.name} website and services.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`General terms governing the use of the ${company.name} website.`}
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-[#475569] sm:text-base">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600">
            Note: This terms template should be reviewed alongside final company registration details prior to production launch.
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing and using this website, you agree to comply with these Terms &amp; Conditions and applicable laws. If you do not agree, please discontinue use of the site.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              2. Services &amp; Project Agreements
            </h2>
            <p className="mt-2">
              Information on this website describes our capabilities in ERP, CRM, web development, AI automation, digital marketing, and consulting. Specific deliverables, timelines, pricing, and support arrangements are governed exclusively by signed project proposals or service agreements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All website content, branding, text, and architectural blueprints displayed on this site belong to {company.name} unless otherwise noted and may not be reproduced without prior written permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              4. Limitation of Liability
            </h2>
            <p className="mt-2">
              This website is provided on an &ldquo;as is&rdquo; basis for informational purposes. {company.name} is not liable for indirect or consequential damages arising from website access or temporary unavailability.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
