import { siteConfig } from "@/lib/siteConfig";
import { serviceCities } from "@/lib/content/serviceAreas";

/**
 * Shared `Service` JSON-LD builder for the three service pages — keeps the
 * provider/areaServed boilerplate in one place instead of repeated inline
 * per page.
 */
export function buildServiceJsonLd(options: { name: string; description: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: options.name,
    name: options.name,
    description: options.description,
    url: `${siteConfig.siteUrl}${options.url}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteConfig.legalName,
      telephone: siteConfig.phone.href.replace("tel:", ""),
      url: siteConfig.siteUrl,
    },
    areaServed: serviceCities.map((city) => ({
      "@type": "City",
      name: `${city}, TX`,
    })),
  };
}
