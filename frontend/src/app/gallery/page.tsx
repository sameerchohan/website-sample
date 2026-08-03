import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { GalleryImage } from "@/components/GalleryImage";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { VideoEmbed } from "@/components/VideoEmbed";
import { siteConfig } from "@/lib/siteConfig";
import { portfolioGroups, videoLibrary, beforeAfterShowcase } from "@/lib/content/gallery";

export const metadata: Metadata = {
  title: "Our Work | Before & After Roof Cleaning and Power Washing Photos",
  description:
    "Real before-and-after roof cleaning, power washing, and pressure washing projects around Katy and greater Houston, plus video of our low-pressure cleaning process.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our Work"
        subtitle="Real jobs, before and after — drag the slider to see the difference. This is our actual work around Katy and Houston, not stock photography."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work", href: "/gallery" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-xl font-extrabold tracking-tight text-slate-900">Before &amp; After</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {beforeAfterShowcase.map((item) => (
            <div key={item.title}>
              <BeforeAfterSlider beforeSrc={item.beforeSrc} afterSrc={item.afterSrc} title={item.title} />
              <p className="mt-3 text-sm font-semibold text-slate-900">{item.title}</p>
              <p className="text-xs text-slate-500">
                {item.category} &middot; {item.location}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900">Videos</h2>
          <p className="mt-2 text-sm text-slate-600">Watch our low-pressure cleaning process in action.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videoLibrary.map((video) => (
              <VideoEmbed key={video.title} youtubeId={video.youtubeId} title={video.title} />
            ))}
          </div>
          {siteConfig.social.youtube && (
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm font-semibold text-primary-600 hover:underline"
            >
              See more on our YouTube channel &rarr;
            </a>
          )}
        </div>

        {portfolioGroups.some((g) => g.items.length > 0) && (
          <div className="mt-16 space-y-12">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">More Project Categories</h2>
            {portfolioGroups
              .filter((g) => g.items.length > 0)
              .map((group) => (
                <div key={group.category}>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">{group.category}</h3>
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {group.items.map((item) => (
                      <GalleryImage key={`${group.category}-${item}`} label={item} />
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </section>

      <CTASection
        title="Want Results Like These?"
        subtitle="Request a free onsite estimate and see what a damage-free clean can do for your property."
      />
    </>
  );
}
