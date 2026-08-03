import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { GalleryImage } from "@/components/GalleryImage";
import { portfolioGroups, videoLibrary } from "@/lib/content/gallery";

export const metadata: Metadata = {
  title: "Gallery | Before & After Roof Cleaning and Power Washing Photos",
  description:
    "Browse our roof cleaning, power washing, and pressure washing portfolio — flatwork, houses, fences, roofs, and decks across Katy and greater Houston.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="See the Difference"
        subtitle="A sample of the surfaces we clean — flatwork, homes, fences, roofs, and decks. Photos below are placeholders; real before/after project photos are being added."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery", href: "/gallery" }]}
      />

      <section className="mx-auto max-w-6xl space-y-14 px-4 py-16 sm:px-6 lg:px-8">
        {portfolioGroups.map((group) => (
          <div key={group.category}>
            <h2 className="text-xl font-extrabold text-slate-900">{group.category}</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.items.map((item) => (
                <GalleryImage key={`${group.category}-${item}`} label={item} />
              ))}
            </div>
          </div>
        ))}

        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Videos</h2>
          <p className="mt-2 text-sm text-slate-600">
            Watch our low-pressure cleaning process in action. Video embeds coming soon.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {videoLibrary.map((title) => (
              <GalleryImage key={title} label={title} kind="video" />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want Results Like These?"
        subtitle="Request a free onsite estimate and see what a damage-free clean can do for your property."
      />
    </>
  );
}
