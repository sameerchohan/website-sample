import Link from "next/link";
import { Phone, Mail, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { serviceCities } from "@/lib/content/serviceAreas";

const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/roof-cleaning", label: "Roof Cleaning" },
  { href: "/power-washing", label: "Power Washing" },
  { href: "/pressure-washing", label: "Pressure Washing" },
  { href: "/equipment", label: "Equipment" },
  { href: "/coupon", label: "Coupon" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const facebookLinks = [
    { label: "Facebook — Houston", url: siteConfig.social.facebookHouston },
    { label: "Facebook — Katy", url: siteConfig.social.facebookKaty },
  ].filter((f) => f.url);

  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <blockquote className="border-l-4 border-accent-500 pl-4 text-sm italic text-slate-400">
          &ldquo;{siteConfig.quote}&rdquo;
        </blockquote>

        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">{siteConfig.shortName}</h3>
            <p className="mt-3 text-sm text-slate-400">
              Serving Katy &amp; the greater Houston metro since {siteConfig.foundedYear}.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <a href={siteConfig.phone.href} className="flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {siteConfig.phone.display}
              </a>
              {siteConfig.email ? (
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              ) : (
                <Link href="/contact" className="flex items-center gap-2 hover:text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Us
                </Link>
              )}
              {facebookLinks.map((f) => (
                <a
                  key={f.label}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {f.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Site</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Service Areas</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {serviceCities.slice(0, 7).map((city) => (
                <li key={city}>
                  <Link href="/service-areas" className="hover:text-white">
                    {city}, TX
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas" className="font-semibold text-accent-400 hover:text-accent-300">
                  See all areas &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Certifications</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.certifications.map((cert) => (
                <li key={cert.abbreviation}>{cert.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {siteConfig.foundedYear}&ndash;{new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <Link href="/privacy-policy" className="hover:text-white">
            Privacy &amp; Security Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
