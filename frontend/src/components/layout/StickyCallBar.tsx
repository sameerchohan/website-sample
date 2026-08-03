import Link from "next/link";
import { Phone, ClipboardList } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Fixed bottom action bar shown only on small screens. Most local-service
 * searches happen on mobile, and a persistent call/estimate CTA measurably
 * outperforms a hidden-in-the-header phone number for this kind of site.
 */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-slate-200 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.08)] md:hidden">
      <a
        href={siteConfig.phone.href}
        className="flex items-center justify-center gap-2 bg-primary-700 py-3.5 text-sm font-bold text-white"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Now
      </a>
      <Link
        href="/contact"
        className="flex items-center justify-center gap-2 bg-accent-500 py-3.5 text-sm font-bold text-white"
      >
        <ClipboardList className="h-4 w-4" aria-hidden="true" />
        Free Estimate
      </Link>
    </div>
  );
}
