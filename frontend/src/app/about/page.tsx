import type { Metadata } from "next";
import Image from "next/image";
import { Award, ShieldCheck, Wrench, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Marcus Raif | Owner, Katy Memorial Roof Cleaning & Power Washing",
  description:
    "Meet Marcus Raif, owner-operator of Katy Memorial Roof Cleaning & Power Washing and a Master Certified Roof Cleaning Instructor for the Roof Cleaning Institute of America. Family-owned in Katy, TX since 1994.",
  alternates: { canonical: "/about" },
};

const credentials = [
  {
    icon: Award,
    title: "Master Certified Instructor",
    detail: siteConfig.owner.credential,
  },
  {
    icon: ShieldCheck,
    title: "PWNA Certified & Insured",
    detail: "One of only four power washing companies in the greater Houston metro certified by the Power Washers of North America.",
  },
  {
    icon: Wrench,
    title: "Hands-On, Every Job",
    detail: "Marcus and his crew do every job themselves — nothing is ever subcontracted out.",
  },
  {
    icon: Users,
    title: "Family-Owned Since 1994",
    detail: `Houston's oldest roof cleaning company, still run the same way it started ${siteConfig.foundedYear}.`,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={`Meet ${siteConfig.owner.firstName}`}
        subtitle="The owner-operator behind every estimate, every job, and every roof we clean."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:items-start">
          <div className="mx-auto w-full max-w-xs lg:mx-0">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <Image
                src={siteConfig.owner.photo}
                alt={`${siteConfig.owner.name}, owner of ${siteConfig.shortName}`}
                fill
                sizes="320px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/40 to-transparent" />
            </div>
            <blockquote className="mt-5 border-l-2 border-accent-500 pl-4 text-lg font-semibold italic text-slate-700">
              &ldquo;{siteConfig.owner.quote}&rdquo;
            </blockquote>
            <p className="mt-2 text-sm text-slate-500">&mdash; {siteConfig.owner.name}, Owner</p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Real Experience, Not a Sales Pitch
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {siteConfig.owner.name} founded {siteConfig.shortName} in {siteConfig.foundedYear}, back when
              &ldquo;roof cleaning&rdquo; still meant a garden hose and good intentions for most contractors. Over
              three decades later, he&apos;s a Master Certified Roof Cleaning Instructor for the Roof Cleaning
              Institute of America &mdash; meaning he doesn&apos;t just clean roofs, he trains other roof cleaners
              on how to do it without causing damage.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              That distinction matters. Most low-pressure &ldquo;soft washing&rdquo; companies in Houston have been
              around a few years. {siteConfig.shortName} has been around since before most of them were founded,
              which means {siteConfig.owner.firstName}
              {" "}has already seen every shortcut, every bad chemical, and
              every pressure-washer-shaped mistake that can ruin a roof &mdash; and built his process specifically
              to avoid all of them.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              He still gives every estimate in person, still runs every job himself, and still believes &mdash; as
              he puts it &mdash; that &ldquo;{siteConfig.quote}&rdquo;
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {credentials.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <Icon className="h-6 w-6 shrink-0 text-primary-600" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">{title}</p>
                    <p className="mt-1 text-sm text-slate-600">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={`Talk to ${siteConfig.owner.firstName} Directly`}
        subtitle="No call centers, no sales reps — request an estimate and you'll hear back from the person who'll actually be on your roof."
      />
    </>
  );
}
