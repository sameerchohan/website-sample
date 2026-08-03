import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy & Security Policy",
  description: `Privacy and security policy for ${siteConfig.name}.`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy & Security Policy"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy & Security Policy", href: "/privacy-policy" }]}
      />

      <section className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
          <strong>Placeholder content.</strong> This is a standard boilerplate policy covering the data this site
          collects today (contact form submissions). Have it reviewed by a licensed attorney before the site goes
          live, especially if the business&apos;s data handling changes (e.g. adding analytics, a CRM, or SMS marketing).
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">Information We Collect</h2>
          <p className="mt-2">
            When you submit our contact form, we collect the name, email address, phone number (optional), and
            message details you provide, along with the service you&apos;re interested in. We use this information
            solely to respond to your request for a free estimate.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">How We Use Your Information</h2>
          <p className="mt-2">
            Contact form submissions are used only to schedule and provide roof cleaning, power washing, and
            pressure washing services. We do not sell or share your information with third parties for marketing
            purposes.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">Data Security</h2>
          <p className="mt-2">
            We take reasonable technical measures to protect the information you submit, including transmitting
            form data over an encrypted connection (HTTPS) in production.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">Contact Us</h2>
          <p className="mt-2">
            Questions about this policy can be directed to us via the{" "}
            <a href="/contact" className="font-semibold text-primary-600 hover:underline">
              contact page
            </a>{" "}
            or by calling {siteConfig.phone.display}.
          </p>
        </div>

        <p className="text-xs text-slate-400">Last updated: placeholder — set a real date once finalized.</p>
      </section>
    </>
  );
}
