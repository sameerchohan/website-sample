import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us | Free Onsite Estimate",
  description:
    "Request a free onsite estimate for roof cleaning, power washing, or pressure washing in Katy and greater Houston, TX. Call (281) 392-2304 or send a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request Your Free Onsite Estimate"
        subtitle="We never quote roof cleaning, power washing, or pressure washing over the phone — a quick look at the property means the price we give is the price you pay. Call now or send the details below."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <a href={siteConfig.phone.href} className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-slate-500">Call or text</span>
                  <span className="block font-bold text-slate-900">{siteConfig.phone.display}</span>
                </span>
              </a>

              {siteConfig.email ? (
                <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-slate-500">Email</span>
                    <span className="block font-bold text-slate-900">{siteConfig.email}</span>
                  </span>
                </a>
              ) : (
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-slate-500">Email</span>
                    <span className="block text-sm text-slate-500">Use the form &mdash; direct email coming soon</span>
                  </span>
                </div>
              )}

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-slate-500">Based in</span>
                  <span className="block font-bold text-slate-900">
                    {siteConfig.address.locality}, {siteConfig.address.region}
                  </span>
                  <span className="block text-sm text-slate-500">Serving the greater Houston metro</span>
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-slate-500">Estimates</span>
                  <span className="block font-bold text-slate-900">Always free, always onsite</span>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
