import type { Metadata } from "next";
import { Tag, Gift } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Coupons & Specials | Roof Cleaning and Power Washing Discounts",
  description:
    "Current coupons and repeat-customer discounts for roof cleaning, power washing, and pressure washing in Katy and greater Houston.",
  alternates: { canonical: "/coupon" },
};

export default function CouponPage() {
  return (
    <>
      <PageHero
        eyebrow="Coupon"
        title="Current Offers"
        subtitle="We don't lock customers into maintenance contracts — instead, repeat customers get a discount. Mention this page when you call or submit a request."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Coupon", href: "/coupon" }]}
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-dashed border-accent-500 bg-accent-500/5 p-8 text-center">
          <Gift className="mx-auto h-9 w-9 text-accent-600" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">{siteConfig.freeEstimate.headline}</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">{siteConfig.freeEstimate.detail}</p>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-6">
          <Tag className="mt-0.5 h-6 w-6 shrink-0 text-primary-600" aria-hidden="true" />
          <p className="text-sm text-slate-600">
            Seasonal coupons and promo codes will be posted here. Check back soon, or call{" "}
            <a href={siteConfig.phone.href} className="font-semibold text-primary-600 hover:underline">
              {siteConfig.phone.display}
            </a>{" "}
            to ask about current specials.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
