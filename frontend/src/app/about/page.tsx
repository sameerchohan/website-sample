import type { Metadata } from "next";
import { Award, ShieldCheck, Wrench, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { OwnerPhoto } from "@/components/OwnerPhoto";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `About ${siteConfig.owner.name} | Owner, ${siteConfig.shortName}`,
  description: `Meet ${siteConfig.owner.name}, owner-operator of ${siteConfig.shortName} and a ${siteConfig.owner.title.replace("Owner & ", "")}. Locally owned in Katy, TX.`,
  alternates: { canonical: "/about" },
};

const credentials = [
  {
    icon: Award,
    title: "Certified Specialist",
    detail: siteConfig.owner.credential,
  },
  {
    icon: ShieldCheck,
    title: "PWNA Certified & Insured",
    detail: "Certified by the Power Washers of North America and fully insured on every job.",
  },
  {
    icon: Wrench,
    title: "Hands-On, Every Job",
    detail: `${siteConfig.owner.firstName} and the crew do every job themselves. Nothing is ever subcontracted out.`,
  },
  {
    icon: Users,
    title: "Locally Owned",
    detail: `Serving Katy and the greater Houston metro since ${siteConfig.foundedYear}.`,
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
        <div className="grid gap-12 lg:grid-cols-[380px_1fr] lg:items-start">
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 shadow-md">
              <OwnerPhoto sizes="(min-width: 1024px) 380px, 90vw" priority />
            </div>
            <blockquote className="mt-5 border-l-2 border-accent-500 pl-4 text-lg font-semibold italic text-slate-700">
              &ldquo;{siteConfig.owner.quote}&rdquo;
            </blockquote>
            <p className="mt-2 text-sm text-slate-500">{siteConfig.owner.name}, Owner</p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Real Experience, Not a Sales Pitch
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {siteConfig.owner.name} founded {siteConfig.shortName} in {siteConfig.foundedYear}. He&apos;s a{" "}
              {siteConfig.owner.credential}, which means he doesn&apos;t just clean roofs. He trains other roof
              cleaners on how to do it without causing damage.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              That distinction matters. A lot of low-pressure &ldquo;soft washing&rdquo; companies are run by
              people learning on the job. {siteConfig.owner.firstName} has already seen every shortcut, every bad
              chemical, and every pressure-washer-shaped mistake that can ruin a roof, and built his process
              specifically to avoid all of them.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              He still gives every estimate in person, still runs every job himself, and still believes what he
              tells every customer: &ldquo;{siteConfig.quote}&rdquo;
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
        subtitle="No call centers, no sales reps. Request an estimate and you'll hear back from the person who'll actually be on your roof."
      />
    </>
  );
}
