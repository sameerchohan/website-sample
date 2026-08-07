import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { serviceCities, serviceCounties, serviceSubdivisions } from "@/lib/content/serviceAreas";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Service Areas | Roof Cleaning & Power Washing Near You",
  description: `${siteConfig.name} serves Katy, Houston, and the surrounding metro, including Cypress, Fulshear, Sugar Land, Richmond, Rosenberg, Spring, The Woodlands, and more.`,
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Where We Work"
        title="Roof Cleaning & Power Washing Across Greater Houston"
        subtitle="Based in Katy, TX, we provide roof cleaning, power washing, and pressure washing throughout the City of Houston, surrounding towns, and the counties and subdivisions listed below. Don't see your neighborhood? Call us, we likely still cover it."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Service Areas", href: "/service-areas" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <MapPin className="h-5 w-5 text-primary-600" aria-hidden="true" />
              Cities &amp; Towns
            </h2>
            <ul className="mt-4 space-y-2">
              {serviceCities.map((city) => (
                <li key={city} className="text-sm text-slate-600">
                  {city}, TX
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <MapPin className="h-5 w-5 text-primary-600" aria-hidden="true" />
              Counties
            </h2>
            <ul className="mt-4 space-y-2">
              {serviceCounties.map((county) => (
                <li key={county} className="text-sm text-slate-600">
                  {county}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <MapPin className="h-5 w-5 text-primary-600" aria-hidden="true" />
              Subdivisions
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {serviceSubdivisions.map((sub) => (
                <li key={sub} className="text-sm text-slate-600">
                  {sub}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        title="Serving Your Neighborhood"
        subtitle="Whether you're in Cinco Ranch, Nottingham Forest, or anywhere in between, request a free onsite estimate and we'll confirm coverage right away."
      />
    </>
  );
}
