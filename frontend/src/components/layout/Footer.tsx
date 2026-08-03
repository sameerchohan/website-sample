import Link from "next/link";
import { Phone, Mail, ExternalLink, SquarePlay, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { serviceCities } from "@/lib/content/serviceAreas";
import { serviceLinks, secondaryNavLinks } from "@/lib/navLinks";

const siteLinks = [
  { href: "/", label: "Home" },
  ...serviceLinks.map(({ href, label }) => ({ href, label })),
  ...secondaryNavLinks,
  { href: "/coupon", label: "Coupon" },
  { href: "/equipment", label: "Equipment" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { label: "Facebook", url: siteConfig.social.facebookPage, icon: ExternalLink },
  { label: "Facebook Group", url: siteConfig.social.facebookGroup, icon: ExternalLink },
  { label: "YouTube", url: siteConfig.social.youtube, icon: SquarePlay },
].filter((s) => s.url);

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <blockquote className="border-l-2 border-accent-500 pl-4 text-sm italic text-slate-400">
          &ldquo;{siteConfig.quote}&rdquo;
        </blockquote>

        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">{siteConfig.shortName}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Serving Katy &amp; the greater Houston metro since {siteConfig.foundedYear}.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a href={siteConfig.phone.href} className="flex items-center gap-2 text-slate-300 hover:text-white">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.phone.display}
              </a>
              {siteConfig.email ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              ) : (
                <Link href="/contact" className="flex items-center gap-2 text-slate-300 hover:text-white">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Email Us
                </Link>
              )}
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-white"
                >
                  <s.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Site</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Service Areas</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {serviceCities.slice(0, 7).map((city) => (
                <li key={city}>
                  <Link href="/service-areas" className="text-slate-400 hover:text-white">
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
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Certified &amp; Insured</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {siteConfig.certifications.map((cert) => (
                <li key={cert.abbreviation}>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 text-slate-400 hover:text-white"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cert.name}</span>
                    </a>
                  ) : (
                    <span className="flex items-start gap-2 text-slate-400">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cert.name}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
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
