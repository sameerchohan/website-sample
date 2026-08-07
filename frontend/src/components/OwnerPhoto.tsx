import Image from "next/image";
import { User } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Drop-in replacement for a `fill`-mode next/image of the owner's photo.
 * Falls back to a plain placeholder avatar when `siteConfig.owner.photo`
 * is empty (the default in this template) so the layout never breaks
 * waiting on a real photo. Always place inside a `position: relative`,
 * sized container — same usage pattern as `<Image fill />`.
 */
export function OwnerPhoto({
  sizes,
  className = "object-cover",
  priority,
}: {
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  if (!siteConfig.owner.photo) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-primary-100">
        <User className="h-1/3 w-1/3 text-primary-300" aria-hidden="true" strokeWidth={1.25} />
      </div>
    );
  }

  return (
    <Image
      src={siteConfig.owner.photo}
      alt={`${siteConfig.owner.name}, owner of ${siteConfig.shortName}`}
      fill
      sizes={sizes}
      className={className}
      priority={priority}
    />
  );
}
