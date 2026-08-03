import Link from "next/link";
import { Phone, Droplets, ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { serviceLinks, secondaryNavLinks } from "@/lib/navLinks";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Droplets className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              {siteConfig.shortName}
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Est. {siteConfig.foundedYear}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          <Link
            href="/"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
          >
            Home
          </Link>

          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
            >
              Services
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="w-64 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                {serviceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-700"
                  >
                    <span className="block font-semibold">{link.label}</span>
                    <span className="block text-xs font-normal text-slate-500">{link.description}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {secondaryNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.phone.href}
            className="hidden items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-primary-700 transition-colors hover:border-primary-400 hover:bg-primary-50 xl:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phone.display}
          </a>
          <Link
            href="/contact"
            className="hidden items-center rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-accent-600/20 transition-all hover:-translate-y-px hover:bg-accent-600 hover:shadow-lg hover:shadow-accent-600/25 lg:inline-flex"
          >
            Free Estimate
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
