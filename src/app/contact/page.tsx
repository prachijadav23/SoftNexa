import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle, Info } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactForm } from "@/components/forms/ContactForm";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project discussion with SoftNexa Technologies in Vadodara, Gujarat, India. Inquire about custom ERP, CRM, websites, AI automation, or consulting.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const hasWhatsapp = Boolean(company.contact.whatsappNumber);

  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="Let's Discuss Your Project."
        description="Share your operational goals or technical requirements. Our team will review your inquiry and respond with practical next steps."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-[#F8FAFC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Connect With SoftNexa
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Whether you are planning a custom ERP, CRM, corporate website, or AI automation workflow, we are happy to understand your business first.
                </p>

                <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F172A]">Location</div>
                      <div className="text-[#475569]">
                        {company.contact.city}, {company.contact.state}, {company.contact.country}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {company.contact.addressLine1}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F172A]">Email</div>
                      <a
                        href={`mailto:${company.contact.email}`}
                        className="text-[#2563EB] hover:underline"
                      >
                        {company.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F172A]">Phone</div>
                      <div className="text-[#475569]">{company.contact.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F172A]">Business Hours</div>
                      <div className="text-[#475569]">{company.contact.businessHours}</div>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Integration (shown when verified number is configured) */}
                <div className="mt-6 border-t border-slate-100 pt-6">
                  {hasWhatsapp ? (
                    <a
                      href={`https://wa.me/${company.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-slate-600">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>
                        {company.contact.notice} Direct WhatsApp chat will activate once the verified business number is configured in{" "}
                        <code className="font-mono text-[#0F172A]">src/data/company.ts</code>.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Project Inquiry Form
                </h2>
                <p className="mt-1.5 mb-6 text-sm text-[#475569]">
                  Fields marked with <span className="text-red-500">*</span> are required.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
