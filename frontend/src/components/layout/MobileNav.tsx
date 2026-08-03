"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { mobileNavLinks } from "@/lib/navLinks";
import { siteConfig } from "@/lib/siteConfig";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle navigation menu"
        className="rounded-lg p-2 text-primary-700 hover:bg-primary-50"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-slate-200 bg-white shadow-lg">
          <nav className="flex flex-col px-4 py-3">
            {mobileNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-700"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={siteConfig.phone.href}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-2 py-2.5 text-center text-sm font-bold text-primary-700"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteConfig.phone.display}
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-accent-500 px-2 py-2.5 text-center text-sm font-bold text-white hover:bg-accent-600"
            >
              Free Estimate
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
