import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  ShieldCheck,
  Droplets,
  Waves,
  CircleOff,
  Bug,
  Clock,
  Home as HomeIcon,
  CheckCircle2,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustBadges } from "@/components/TrustBadges";
import { CTASection } from "@/components/CTASection";
import { ReviewLinks } from "@/components/ReviewLinks";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Roof Cleaning, Power Washing & Pressure Washing in Katy & Houston, TX",
  description:
    "Low-pressure, damage-free roof cleaning, power washing, and pressure washing in Katy and the greater Houston area. Family-owned since 1994. Free onsite estimates, 5-year warranty.",
  alternates: { canonical: "/" },
};

const painPoints = [
  "Is your HOA sending you nasty letters?",
  "Is your drive, sidewalk, patio, or pool deck black with mold?",
  "Is green mildew on your house causing the paint to fail?",
  "Would you like to be free of the nests made by mud daubers, wasps, and spiders?",
  "Is your roof in need of cleaning because black streaks are degrading it?",
  "Do you wish you had more time to do the things you love?",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary-700">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center text-white">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent-400">
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.tagline}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Houston&apos;s Oldest Roof Cleaning &amp; Power Washing Company
            </h1>
            <p className="mt-5 max-w-xl text-lg text-primary-100">
              Family-owned and operating since {siteConfig.foundedYear}, {siteConfig.shortName} restores roofs,
              homes, and hardscapes with a low-pressure, damage-free clean &mdash; backed by a 5-year warranty and
              free onsite estimates.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={siteConfig.phone.href} size="lg">
                <Phone className="h-5 w-5" />
                Call {siteConfig.phone.display}
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost" size="lg">
                Get Your Free Estimate
              </ButtonLink>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4 rounded-2xl bg-white/5 p-6 backdrop-blur-sm">
            {painPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 text-primary-50">
                <CircleOff className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" aria-hidden="true" />
                <p className="text-sm sm:text-base">{point}</p>
              </div>
            ))}
            <p className="mt-2 text-sm font-semibold text-accent-400">Well, help is on the way.</p>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <TrustBadges />
      </section>

      {/* Services */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">Our Services</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              Exterior cleaning services that make your roof, home, and property look their absolute best &mdash;
              while saving you money by making your roof and paint last longer.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              icon={HomeIcon}
              title="Roof Cleaning"
              description="Damage-free removal of black streaks caused by gloeocapsa magma, using ARMA-approved solutions at no pressure. Backed by our 5-year spot-free warranty."
              href="/roof-cleaning"
            />
            <ServiceCard
              icon={Droplets}
              title="Power Washing"
              description="Low-pressure house washing that kills mold and mildew at the spore level without stripping paint. Safe for kids, pets, and plants."
              href="/power-washing"
            />
            <ServiceCard
              icon={Waves}
              title="Pressure Washing"
              description="High-pressure cleaning done right, reserved for what it's actually meant for: driveways, walkways, porches, and patios."
              href="/pressure-washing"
            />
          </div>
        </div>
      </section>

      {/* Why us / reviews */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Our customers say we&apos;re the best in the business
            </h2>
            <p className="mt-4 text-slate-600">
              {siteConfig.name} is Houston, Texas&apos;s oldest (founded in {siteConfig.foundedYear}) and most
              experienced roof cleaning, power washing, and pressure washing company. We treat every property like
              it&apos;s our own, arrive on time, and approach each job with the professionalism that has made us
              the best in the Houston metro area.
            </p>
            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold text-slate-500">See our reviews on:</p>
              <ReviewLinks />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <ShieldCheck className="h-8 w-8 text-primary-600" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-bold text-slate-900">{siteConfig.freeEstimate.headline}</h3>
            <p className="mt-2 text-sm text-slate-600">{siteConfig.freeEstimate.detail}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500" aria-hidden="true" />
                No last-minute surprises &mdash; the quoted price is the price you pay.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500" aria-hidden="true" />
                We do all work ourselves &mdash; never subcontracted.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500" aria-hidden="true" />
                No maintenance contracts &mdash; repeat customers get a discount instead.
              </li>
            </ul>
            <Link href="/contact" className="mt-6 inline-block text-sm font-semibold text-primary-600 hover:underline">
              Request your free estimate &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Lowest price warning */}
      <section className="bg-slate-900 text-slate-200">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Bug className="mx-auto h-8 w-8 text-accent-400" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
            Should You Hire Whoever Offers the Lowest Price?
          </h2>
          <p className="mt-4 text-slate-400">
            Maybe &mdash; but not always. The advertised low price may not be the price you pay once add-ons get
            pitched onsite. Contractors racing to be the lowest bidder often cut corners at your expense, and
            because startup costs are low, many roof cleaning and power washing companies come and go without ever
            joining a professional organization or investing in proper equipment, insurance, or training.
          </p>
          <p className="mt-4 font-semibold text-white">
            We&apos;re more than a decade older and more experienced than any other roof cleaning company in the
            Houston area &mdash; we&apos;re not learning on your roof.
          </p>
        </div>
      </section>

      {/* Warranty + certifications */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Clock className="h-8 w-8 text-primary-600" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {siteConfig.warranty.headline}
            </h2>
            <p className="mt-4 text-slate-600">{siteConfig.warranty.detail}</p>
            <p className="mt-4 text-slate-600">
              We&apos;re professionally certified by the Roof Cleaners Institute of America, Power Washers of North
              America, and UAMCC for mold and mildew removal on all types of exterior surfaces &mdash; using
              low-pressure, damage-free water and solutions designed specifically for residential cleaning.
            </p>
          </div>
          <div className="rounded-2xl bg-primary-50 p-8">
            <h3 className="text-lg font-bold text-slate-900">Certified &amp; Insured</h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.certifications.map((cert) => (
                <li key={cert.abbreviation} className="flex items-center gap-3 text-sm text-slate-700">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                  <span>
                    <span className="font-semibold">{cert.abbreviation}</span> &mdash; {cert.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
