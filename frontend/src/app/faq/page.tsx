import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { faqCategories } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "FAQ | Roof Cleaning, Power Washing & Pressure Washing Questions",
  description:
    "Answers to common roof cleaning, power washing, and pressure washing questions — from black streak removal and warranties to why pressure washing can damage your home.",
  alternates: { canonical: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqCategories.flatMap((cat) =>
    cat.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Roof Cleaning, Power Washing & Pressure Washing FAQ"
        subtitle="Straight answers about our process, warranties, and why the method matters as much as the price."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ", href: "/faq" }]}
      />

      <section className="mx-auto max-w-4xl space-y-14 px-4 py-16 sm:px-6 lg:px-8">
        {faqCategories.map((category) => (
          <div key={category.slug} id={category.slug} className="scroll-mt-24">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">{category.category}</h2>
            <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {category.items.map((item) => (
                <details key={item.question} className="group px-6 py-4">
                  <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:content-none">
                    {item.question}
                  </summary>
                  <p className="mt-2 text-sm text-slate-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>

      <CTASection
        title="Still Have Questions?"
        subtitle="Call us or send a message — we're happy to walk through your specific job before you commit to anything."
      />
    </>
  );
}
