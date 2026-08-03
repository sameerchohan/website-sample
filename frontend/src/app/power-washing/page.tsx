import type { Metadata } from "next";
import { ShieldCheck, Sparkles, CalendarClock, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { faqCategories } from "@/lib/content/faq";
import { siteConfig } from "@/lib/siteConfig";
import { buildServiceJsonLd } from "@/lib/schema";

const serviceJsonLd = buildServiceJsonLd({
  name: "Power Washing",
  description:
    "Low-pressure exterior house washing that kills mold and mildew at the spore level on hardi plank, stucco, brick, vinyl, and wood siding without stripping paint.",
  url: "/power-washing",
});

export const metadata: Metadata = {
  title: "Power Washing in Katy & Houston, TX | Low-Pressure House Washing",
  description:
    "PWNA-certified, low-pressure power washing for houses, hardi plank, stucco, brick, and vinyl siding in Katy and greater Houston. Kills mold and mildew at the spore level without stripping paint.",
  alternates: { canonical: "/power-washing" },
};

const powerWashingFaq = faqCategories.find((c) => c.slug === "power-washing")!;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: powerWashingFaq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function PowerWashingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow="Power Washing"
        title="Low-Pressure Power Washing for Mold & Mildew Removal"
        subtitle="Power washing uses low-pressure — about what a garden hose hand sprayer puts out — combined with professional-strength, green cleaning solutions to remove black mold and mildew from your home. No paint is stripped, and your siding's color is restored."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Power Washing", href: "/power-washing" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              The Best Method for House Washing
            </h2>
            <p className="mt-4 text-slate-600">
              Power wash cleaning is the only professional way to remove black mold and mildew from residential
              homes. Many low-dollar power washing companies use muriatic acid, sodium hydroxide, or other harsh
              cleaners that are harmful to your home and plants. Paying less up front for a power wash job can cost
              you far more in the long run once cheap cleansers damage your home.
            </p>
            <p className="mt-4 text-slate-600">
              Our house wash solutions are green products formulated for the highest level of cleaning, yet 100%
              safe — they won&apos;t harm your children, plants, pets, or the environment. We don&apos;t use the
              box-store cleaners sold at hardware stores; we use professional-strength solutions designed
              specifically for removing mildew.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <ShieldCheck className="h-7 w-7 shrink-0 text-primary-600" aria-hidden="true" />
              <div>
                <h3 className="font-bold text-slate-900">PWNA Certified &amp; Insured</h3>
                <p className="mt-1 text-sm text-slate-600">
                  One of only four power washing companies in the greater Houston metro certified by the Power
                  Washers of North America. We attend PWNA&apos;s yearly conferences to stay current on techniques
                  and cleaning solutions.
                </p>
              </div>
            </div>
            <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Users className="h-7 w-7 shrink-0 text-primary-600" aria-hidden="true" />
              <div>
                <h3 className="font-bold text-slate-900">Never Subcontracted</h3>
                <p className="mt-1 text-sm text-slate-600">
                  We do all power washing ourselves and never sub the work out — your home is never used to train
                  someone else&apos;s crew.
                </p>
              </div>
            </div>
            <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Sparkles className="h-7 w-7 shrink-0 text-primary-600" aria-hidden="true" />
              <div>
                <h3 className="font-bold text-slate-900">Paint-Safe, Damage-Free</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Our deep-pore, no-pressure solution kills mildew and mold at the spore level without harming
                  windows, siding, or paint.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequency */}
      <section className="bg-primary-50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <CalendarClock className="mx-auto h-8 w-8 text-primary-600" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            How Often Should You Power Wash Your Home?
          </h2>
          <p className="mt-4 text-slate-600">
            For optimum results and long-term benefits, we recommend power washing every 18 months on all painted
            exterior surfaces — hardi plank, wood, brick, stucco, vinyl siding, aluminum, or pressed wood. Once the
            mold and mildew spores are killed, they don&apos;t come back for at least 18 months.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Power Washing Questions &amp; Answers</h2>
        <p className="mt-2 text-slate-600">The questions that will make or break your experience with a power washing contractor.</p>
        <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {powerWashingFaq.items.map((item) => (
            <details key={item.question} className="group px-6 py-4">
              <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:content-none">
                {item.question}
              </summary>
              <p className="mt-2 text-sm text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">
          See our full <a href="/faq" className="font-semibold text-primary-600 hover:underline">FAQ page</a> for
          roof cleaning and pressure washing answers too.
        </p>
      </section>

      <CTASection
        title="Free Onsite Power Washing Estimate"
        subtitle={`Call ${siteConfig.phone.display} — we'll never quote a power washing job over the phone, because seeing the property first means no surprises for you.`}
      />
    </>
  );
}
