import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  ShieldCheck,
  Droplets,
  Waves,
  AlertCircle,
  Bug,
  Clock,
  Home as HomeIcon,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustBadges } from "@/components/TrustBadges";
import { CTASection } from "@/components/CTASection";
import { ReviewLinks } from "@/components/ReviewLinks";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { VideoEmbed } from "@/components/VideoEmbed";
import { siteConfig } from "@/lib/siteConfig";
import { beforeAfterShowcase, videoLibrary } from "@/lib/content/gallery";

export const metadata: Metadata = {
  title: "Roof Cleaning, Power Washing & Pressure Washing in Katy & Houston, TX",
  description:
    "Low-pressure, damage-free roof cleaning, power washing, and pressure washing in Katy and the greater Houston area. Family-owned since 1994. Free onsite estimates, 5-year warranty.",
  alternates: { canonical: "/" },
};

const painPoints = [
  "Your HOA is sending you nasty letters",
  "Your drive, sidewalk, patio, or pool deck is black with mold",
  "Green mildew on your house is causing the paint to fail",
  "Mud daubers, wasps, and spiders keep nesting on your home",
  "Black streaks are degrading your roof",
  "You'd rather spend your weekend doing anything else",
];

const homeShowcase = beforeAfterShowcase.slice(0, 3);
const homeVideos = videoLibrary.slice(0, 2);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary-900">
        <Image src="/images/hero/roofline.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/96 via-primary-900/88 to-primary-800/70" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center text-white">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent-400">
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.tagline}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Houston&apos;s Oldest Roof Cleaning &amp; Power Washing Company
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-100">
              Family-owned and operating since {siteConfig.foundedYear}, {siteConfig.shortName}
              {" "}restores roofs, homes, and hardscapes with a low-pressure, damage-free clean, backed by a
              5-year warranty and free onsite estimates.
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

          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={siteConfig.owner.photo}
                alt={`${siteConfig.owner.name}, owner of ${siteConfig.shortName}`}
                fill
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 shadow-[inset_0_0_50px_20px_rgba(15,23,42,0.35)]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent px-5 pb-4 pt-16">
                <p className="text-xl font-extrabold text-white">{siteConfig.owner.name}</p>
                <p className="text-sm font-medium text-primary-100">Owner, {siteConfig.shortName}</p>
              </div>
            </div>
            <div className="p-6">
              <blockquote className="text-base font-semibold italic text-slate-700">
                &ldquo;{siteConfig.owner.quote}&rdquo;
              </blockquote>
              <p className="mt-3 text-sm text-slate-600">{siteConfig.owner.credential}.</p>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
              >
                Read my story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <TrustBadges />
      </section>

      {/* Sound familiar */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Sound Familiar?</h2>
            <p className="mt-2 text-slate-600">If any of this is going on at your house, we can help.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {painPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" aria-hidden="true" />
                <p className="text-sm text-slate-700">{point}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2 rounded-lg bg-success-500/10 px-4 py-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success-500" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-800">Help is on the way, and the estimate is free.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Our Services</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              Exterior cleaning services that make your roof, home, and property look their absolute best, while
              saving you money by making your roof and paint last longer.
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

      {/* Meet the owner */}
      <section className="bg-primary-900">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[auto_1fr] lg:items-center lg:px-8">
          <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-2xl border-2 border-white/20 shadow-xl lg:mx-0">
            <Image
              src={siteConfig.owner.photo}
              alt={`${siteConfig.owner.name}, owner of ${siteConfig.shortName}`}
              fill
              sizes="224px"
              className="object-cover"
            />
            <div className="absolute inset-0 shadow-[inset_0_0_40px_16px_rgba(15,23,42,0.35)]" />
          </div>
          <div className="text-center lg:text-left">
            <p className="text-sm font-bold uppercase tracking-wide text-accent-400">Not a Franchise. Not a Call Center.</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Hi, I&apos;m {siteConfig.owner.firstName}.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-primary-100 lg:mx-0">
              I&apos;ve been cleaning roofs and homes around Katy and Houston since {siteConfig.foundedYear}, and
              I&apos;m still the one who shows up to give your estimate and run your job. {siteConfig.owner.credential}.
            </p>
            <p className="mx-auto mt-3 max-w-2xl font-semibold text-accent-400 lg:mx-0">
              &ldquo;{siteConfig.owner.quote}&rdquo;
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white hover:underline"
            >
              Read my story <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Work */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Our Work</p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">See the Transformation</h2>
            <p className="mt-2 max-w-xl text-slate-600">
              Drag the slider to see real jobs, before and after. No stock photos, this is our actual work around
              Katy and Houston.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
          >
            View full portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {homeShowcase.map((item) => (
            <div key={item.title}>
              <BeforeAfterSlider beforeSrc={item.beforeSrc} afterSrc={item.afterSrc} title={item.title} />
              <p className="mt-3 text-sm font-semibold text-slate-900">{item.title}</p>
              <p className="text-xs text-slate-500">
                {item.category} &middot; {item.location}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {homeVideos.map((video) => (
            <VideoEmbed key={video.title} youtubeId={video.youtubeId} title={video.title} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
          {siteConfig.social.youtube && (
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-600 hover:underline"
            >
              Subscribe on YouTube &rarr;
            </a>
          )}
          {siteConfig.social.facebookPage && (
            <a
              href={siteConfig.social.facebookPage}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-600 hover:underline"
            >
              Follow on Facebook &rarr;
            </a>
          )}
        </div>
      </section>

      {/* Why us / reviews */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Our customers say we&apos;re the best in the business
              </h2>
              <p className="mt-4 text-slate-600">
                {siteConfig.name} is Houston, Texas&apos;s oldest (founded in {siteConfig.foundedYear}) and most
                experienced roof cleaning, power washing, and pressure washing company. We treat every property
                like it&apos;s our own, arrive on time, and approach each job with the professionalism that has
                made us the best in the Houston metro area.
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
                  No last-minute surprises. The quoted price is the price you pay.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500" aria-hidden="true" />
                  We do all work ourselves, never subcontracted.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500" aria-hidden="true" />
                  No maintenance contracts. Repeat customers get a discount instead.
                </li>
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
              >
                Request your free estimate <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lowest price warning */}
      <section className="bg-slate-900 text-slate-200">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Bug className="mx-auto h-8 w-8 text-accent-400" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Should You Hire Whoever Offers the Lowest Price?
          </h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            Maybe, but not always. The advertised low price may not be the price you pay once add-ons get pitched
            onsite. Contractors racing to be the lowest bidder often cut corners at your expense, and because
            startup costs are low, many roof cleaning and power washing companies come and go without ever joining
            a professional organization or investing in proper equipment, insurance, or training.
          </p>
          <p className="mt-4 font-semibold text-white">
            We&apos;re more than a decade older and more experienced than any other roof cleaning company in the
            Houston area. We&apos;re not learning on your roof.
          </p>
        </div>
      </section>

      {/* Warranty + certifications */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Clock className="h-8 w-8 text-primary-600" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {siteConfig.warranty.headline}
            </h2>
            <p className="mt-4 text-slate-600">{siteConfig.warranty.detail}</p>
            <p className="mt-4 text-slate-600">
              We&apos;re professionally certified by the Roof Cleaning Institute of America, Power Washers of North
              America, and UAMCC for mold and mildew removal on all types of exterior surfaces, using low-pressure,
              damage-free water and solutions designed specifically for residential cleaning.
            </p>
          </div>
          <div className="rounded-2xl bg-primary-50 p-8">
            <h3 className="text-lg font-bold text-slate-900">Certified &amp; Insured</h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.certifications.map((cert) => (
                <li key={cert.abbreviation} className="flex items-center gap-3 text-sm text-slate-700">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                  <span>
                    <span className="font-semibold">{cert.abbreviation}:</span> {cert.name}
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
