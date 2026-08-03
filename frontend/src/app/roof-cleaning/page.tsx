import type { Metadata } from "next";
import { Droplet, Leaf, ShieldCheck, XCircle, CheckCircle2, TrendingUp, HeartPulse, Zap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import { buildServiceJsonLd } from "@/lib/schema";

const serviceJsonLd = buildServiceJsonLd({
  name: "Roof Cleaning",
  description:
    "Low-pressure, ARMA-approved soft washing that removes black streaks (gloeocapsa magma) from composition shingle and tile roofs without voiding the manufacturer's warranty.",
  url: "/roof-cleaning",
});

export const metadata: Metadata = {
  title: "Roof Cleaning in Katy & Houston, TX | Black Streak Removal",
  description:
    "Damage-free roof cleaning in Katy and greater Houston. ARMA-approved, low-pressure soft washing removes black streaks (gloeocapsa magma) without voiding your shingle warranty. 5-year spot-free warranty.",
  alternates: { canonical: "/roof-cleaning" },
};

const savings = [
  {
    icon: TrendingUp,
    title: "Boosts curb appeal",
    detail:
      "A clean roof makes your home more appealing to friends, family, neighbors, and prospective buyers — helping it look like it has a new roof and sell faster.",
  },
  {
    icon: HeartPulse,
    title: "Supports a healthier home",
    detail: "Removing bacteria from your roof's environment supports a healthier lifestyle for your household.",
  },
  {
    icon: ShieldCheck,
    title: "Extends roof life",
    detail:
      "We remove gloeocapsa magma, the bacteria that feeds on limestone filler in shingles and causes granule loss as it degrades tile and asphalt roofs.",
  },
  {
    icon: Zap,
    title: "Lowers cooling costs",
    detail: "Removing heat-absorbing dark bacteria fungus keeps your roof from retaining and radiating extra heat.",
  },
];

const processSteps = [
  {
    title: "Protect your landscaping",
    detail:
      "We water any plants under the roofline being cleaned so they absorb water, not cleaning solution, and keep watering throughout the job to prevent overspray damage.",
  },
  {
    title: "Apply ARMA-approved solution at no pressure",
    detail:
      "Using a 12-volt or air pump, we apply chlorine-based roof cleaning solutions approved by the Asphalt Roofing Manufacturers Association (ARMA) — killing the bacteria fungus immediately, with zero pressure on your shingles or tile.",
  },
  {
    title: "Restore and neutralize",
    detail: "After cleaning, we restore your soil's pH and neutralize any roof cleaner runoff.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you use a pressure washer to clean my roof?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. We never use a pressure washer or a \"pitch witch\" on a roof — pressure destroys shingles and tile and is not ARMA-approved. Our soft-wash process uses a 12-volt or air pump to apply cleaning solution at no pressure.",
      },
    },
    {
      "@type": "Question",
      name: "Will roof cleaning void my shingle warranty?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pressure washing a composition roof can void the manufacturer's warranty because it strips the protective granules. Our process uses ARMA-approved chlorine-based solutions applied at no pressure, so your roof's warranty stays intact.",
      },
    },
  ],
};

export default function RoofCleaningPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow="Roof Cleaning"
        title="Remove Black Streaks & Roof Stains Without a Pressure Washer"
        subtitle="Black streaking on your roof is caused by gloeocapsa magma, a bacteria that feeds on the limestone filler in shingles. Left untreated, it holds moisture against your roof, leading to premature aging, rotting, and granule loss. Our damage-free soft-wash process kills it on contact."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Roof Cleaning", href: "/roof-cleaning" }]}
      />

      {/* Savings */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Roof Cleaning Saves You Money</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          The savings from roof cleaning pay for themselves within our Exclusive 5-Year Warranty:
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {savings.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="h-7 w-7 shrink-0 text-primary-600" aria-hidden="true" />
              <div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Our Roof Cleaning Procedure</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {processSteps.map((step, index) => (
              <div key={step.title} className="rounded-xl bg-white p-6 shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why not pressure washing */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-8">
            <XCircle className="h-8 w-8 text-red-500" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">What Our Competitors Do</h3>
            <p className="mt-2 text-sm text-slate-700">
              Companies that don&apos;t apply ARMA-approved chlorine-based solutions aren&apos;t killing the
              bacteria spores growing on your roof — they&apos;re just rinsing away what&apos;s visible. That sets
              you up for a maintenance contract, because the black streaks come right back. Never let anyone clean
              your roof with a pressure washer and a &ldquo;pitch witch&rdquo; — it destroys shingles and tile and
              voids your roof&apos;s warranty.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-success-500/30 bg-success-500/5 p-8">
            <CheckCircle2 className="h-8 w-8 text-success-500" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">The {siteConfig.shortName} Difference</h3>
            <p className="mt-2 text-sm text-slate-700">
              We use ARMA-approved, low-pressure soft washing exclusively, and we don&apos;t believe in maintenance
              contracts. Once the bacteria spores are killed, they don&apos;t come back for years — not months.
              Every roof we clean is backed by our Exclusive 5-Year Spot-Free Limited Warranty.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-primary-50">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Leaf className="mx-auto h-8 w-8 text-primary-600" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            ARMA-Compliant, Professionally Certified
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            {siteConfig.shortName}{" "}adheres to the Asphalt Roofing Manufacturers Association&apos;s technical
            bulletin for roof cleaning and is certified by the Roof Cleaning Institute of America, Power Washers of
            North America, and UAMCC.
          </p>
          <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-xl bg-white p-6 shadow-sm">
            <Droplet className="h-6 w-6 text-primary-600" aria-hidden="true" />
            <p className="text-left text-sm text-slate-700">
              We do not use a pressure washer, and we do not leave the yucky mold &amp; mildew sludge residue in
              your yard that some competitors do.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Get a Free Roof Cleaning Demonstration"
        subtitle="Call now for a free estimate — see the ARMA-approved, no-pressure process in action before you commit."
      />
    </>
  );
}
