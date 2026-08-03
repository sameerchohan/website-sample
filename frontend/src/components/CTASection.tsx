import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";

export function CTASection({
  title = "Ready for a Free Onsite Estimate?",
  subtitle = "No phone quotes, no maintenance contracts, no pressure. Just an honest, damage-free clean backed by our 5-year warranty.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-primary-700 text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-primary-100">{subtitle}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href={siteConfig.phone.href} variant="primary" size="lg">
            <Phone className="h-5 w-5" />
            Call {siteConfig.phone.display}
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost" size="lg">
            Request Your Free Estimate
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
