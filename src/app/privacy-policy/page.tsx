import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${company.name}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${company.name} handles inquiry data and website visitor information.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-[#000000] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-slate-300 sm:text-base">
          <div className="rounded-xl border border-blue-500/20 bg-[#080B14] p-4 text-xs text-slate-300">
            Note: This policy template should be reviewed alongside final company registration details prior to production launch.
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project inquiry on our website, we collect the details you voluntarily provide, such as your name, company name, email address, phone number, industry, service interest, and project description.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-white">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use submitted inquiry information solely to respond to your request, prepare project proposals or consultations, and communicate regarding requested services. We do not sell or rent your contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-white">
              3. Data Security &amp; Retention
            </h2>
            <p className="mt-2">
              We apply reasonable technical and organizational safeguards to protect inquiry submissions from unauthorized access. Information is retained only as long as necessary for business communication or legal compliance.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-white">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2">
              For questions or requests to update or delete your inquiry data, please contact us at{" "}
              <a href={`mailto:${company.contact.email}`} className="text-[#60A5FA] hover:underline">
                {company.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
