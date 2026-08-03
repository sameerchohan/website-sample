import type { Metadata } from "next";
import { Gauge, FlaskConical, Wind, ShieldOff } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Our Equipment | Low-Pressure Soft Washing Process",
  description:
    "The equipment and ARMA-approved solutions behind our damage-free roof cleaning and power washing process — no pressure washers, no pitch witches.",
  alternates: { canonical: "/equipment" },
};

const equipment = [
  {
    icon: Gauge,
    title: "12-Volt & Air Pump Sprayers",
    detail:
      "Cleaning solution is applied at no pressure — comparable to a garden hose hand sprayer — so shingles, tile, siding, and paint are never blasted or damaged.",
  },
  {
    icon: FlaskConical,
    title: "ARMA-Approved Cleaning Solutions",
    detail:
      "Chlorine-based roof cleaning solutions approved by the Asphalt Roofing Manufacturers Association (ARMA), plus green, pet- and plant-safe house wash solutions for power washing.",
  },
  {
    icon: Wind,
    title: "Landscape Protection Equipment",
    detail:
      "We pre-water and continuously water plants near the work area during cleaning to prevent overspray damage, then neutralize runoff and restore soil pH afterward.",
  },
  {
    icon: ShieldOff,
    title: "What We Don't Use",
    detail:
      "No pressure washers or \"pitch witches\" on roofs, no muriatic acid or sodium hydroxide, and no hot water — all of which risk damaging your roof, siding, or landscaping.",
  },
];

export default function EquipmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Equipment"
        title="The Right Tools for a Damage-Free Clean"
        subtitle="What separates a professional soft-wash company from a contractor with a rented pressure washer is the equipment and solutions used, not just the price quoted."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Equipment", href: "/equipment" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {equipment.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="h-7 w-7 shrink-0 text-primary-600" aria-hidden="true" />
              <div>
                <h2 className="font-bold text-slate-900">{title}</h2>
                <p className="mt-1 text-sm text-slate-600">{detail}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-slate-500">
          Have specific equipment or product questions for an HOA submission or insurance requirement? Ask us when
          you request your free estimate and we&apos;ll provide the details in writing.
        </p>
      </section>

      <CTASection />
    </>
  );
}
