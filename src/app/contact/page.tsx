import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle, Info } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactForm } from "@/components/forms/ContactForm";
import { FadeIn } from "@/components/motion/MotionPrimitives";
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

      <section className="bg-[#000000] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Details */}
            <FadeIn className="lg:col-span-5 space-y-6">
              <div className="glass-card-dark rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-white">
                  Connect With SoftNexa
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Whether you are planning a custom ERP, CRM, corporate website, or AI automation workflow, we are happy to understand your business first.
                </p>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Location</div>
                      <div className="text-slate-300">
                        {company.contact.city}, {company.contact.state}, {company.contact.country}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {company.contact.addressLine1}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Email</div>
                      <a
                        href={`mailto:${company.contact.email}`}
                        className="text-[#60A5FA] hover:underline"
                      >
                        {company.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Phone</div>
                      <div className="text-slate-300">{company.contact.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Business Hours</div>
                      <div className="text-slate-300">{company.contact.businessHours}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-6">
                  {hasWhatsapp ? (
                    <a
                      href={`https://wa.me/${company.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-xl border border-blue-500/20 bg-white/[0.03] p-3.5 text-xs text-slate-300">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                      <span>
                        {company.contact.notice} Direct WhatsApp chat will activate once the verified business number is configured in{" "}
                        <code className="font-mono text-white">src/data/company.ts</code>.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </FadeIn>

            {/* Right Inquiry Form */}
            <FadeIn delay={0.1} className="lg:col-span-7">
              <div className="glass-card-dark rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-white">
                  Project Inquiry Form
                </h2>
                <p className="mt-1 mb-6 text-sm text-slate-400">
                  Fill in the details below and we&apos;ll get back to you within one business day.
                </p>
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
