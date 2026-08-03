import Link from "next/link";
import { Phone, Droplets } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { navLinks } from "@/lib/navLinks";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="relative z-50 border-b border-slate-200 bg-white">
      <div className="bg-primary-700 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <span className="hidden sm:inline">{siteConfig.tagline}</span>
          <a href={siteConfig.phone.href} className="ml-auto flex items-center gap-1.5 font-semibold">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.phone.display}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Droplets className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-slate-900">{siteConfig.shortName}</span>
            <span className="block text-xs font-medium text-slate-500">Roof Cleaning &amp; Power Washing</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-primary-50 hover:text-primary-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-600 md:inline-flex"
          >
            Free Estimate
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
