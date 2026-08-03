import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, XCircle, ThermometerSun } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { buildServiceJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pressure Washing in Katy & Houston, TX | Driveways & Concrete",
  description:
    "Professional pressure washing for driveways, walkways, and patios in Katy and greater Houston. We explain why pressure washing should never be used on roofs, siding, or brick.",
  alternates: { canonical: "/pressure-washing" },
};

const serviceJsonLd = buildServiceJsonLd({
  name: "Pressure Washing",
  description:
    "High-pressure cleaning for concrete flatwork — driveways, walkways, porches, and patios — in Katy and greater Houston.",
  url: "/pressure-washing",
});

const goodUses = ["Driveways", "Walkways", "Porches", "Patios"];

const badUses = [
  {
    title: "Composition & tile roofs",
    detail: "Blows protective granules off shingles, shortens roof life, and voids the manufacturer's warranty.",
  },
  {
    title: "Wood, siding & brick",
    detail:
      "Wood, paint, and brick are softer than you'd think — high pressure scars wood, strips paint, and can crack older or poorly mortared brick.",
  },
  {
    title: "Stucco",
    detail: "High-pressure water can blast stucco right off the house.",
  },
];

export default function PressureWashingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <PageHero
        eyebrow="Pressure Washing"
        title="Pressure Washing Should Only Be Used on Concrete"
        subtitle="Many inexperienced contractors lean on pressure washing to clean an entire house — that's the wrong method. Pressure washing blasts away visible mold and algae without killing the spores underneath, so it grows right back, and it can force water behind siding where mold problems you can't see or clean take hold."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pressure Washing", href: "/pressure-washing" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border-2 border-success-500/30 bg-success-500/5 p-8">
            <CheckCircle2 className="h-8 w-8 text-success-500" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold text-slate-900">What Pressure Washing Is Good For</h2>
            <p className="mt-2 text-sm text-slate-700">
              High-pressure water is the right tool for flatwork — concrete surfaces that can take the force
              without damage.
            </p>
            <ul className="mt-4 space-y-2">
              {goodUses.map((use) => (
                <li key={use} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                  <CheckCircle2 className="h-4 w-4 text-success-500" aria-hidden="true" />
                  {use}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-8">
            <XCircle className="h-8 w-8 text-red-500" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold text-slate-900">What It Damages</h2>
            <p className="mt-2 text-sm text-slate-700">
              Using pressure on the wrong surface can cause thousands of dollars in damage. Contractors who don&apos;t
              use professional-grade cleaning solutions have to rely on brute-force pressure instead — at your
              home&apos;s expense.
            </p>
            <div className="mt-4 space-y-3">
              {badUses.map((item) => (
                <div key={item.title}>
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fraud warning */}
      <section className="bg-slate-900 text-slate-200">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <ThermometerSun className="mt-1 h-8 w-8 shrink-0 text-accent-400" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Watch Out for the &ldquo;Hot Water Cleans Better&rdquo; Claim
              </h2>
              <p className="mt-3 text-slate-400">
                Hot water should not be used to clean residential homes. It can damage asphalt shingles and wood
                and warp vinyl siding, and it can harm your yard and landscaping. This kind of claim is a desperate
                sales tactic — hot water is mainly used for removing bubble gum and tar from commercial properties,
                not for washing houses.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <AlertTriangle className="mx-auto h-8 w-8 text-accent-500" aria-hidden="true" />
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Not Sure Which Service You Need?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          If it&apos;s concrete, it&apos;s pressure washing. If it&apos;s your roof, siding, wood, or brick, it&apos;s
          power washing (low pressure). Not sure? Tell us what&apos;s dirty and we&apos;ll tell you the right,
          damage-free way to clean it — free of charge.
        </p>
      </section>

      <CTASection
        title="Free Onsite Pressure Washing Estimate"
        subtitle="Driveway, walkway, or patio looking dark and dingy? We'll assess it in person and give you one honest, all-in price."
      />
    </>
  );
}
