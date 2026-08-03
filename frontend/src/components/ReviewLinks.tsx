import { Star } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export function ReviewLinks({ className }: { className?: string }) {
  const withLinks = siteConfig.reviewProfiles.filter((p) => p.url);
  const pending = siteConfig.reviewProfiles.filter((p) => !p.url);

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-3">
        {withLinks.map((profile) => (
          <a
            key={profile.key}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-primary-500 hover:text-primary-600"
          >
            <Star className="h-4 w-4 fill-accent-500 text-accent-500" aria-hidden="true" />
            {profile.name}
          </a>
        ))}
      </div>
      {withLinks.length === 0 && pending.length > 0 && (
        <p className="text-sm text-slate-500">
          Review profile links coming soon: {pending.map((p) => p.name).join(", ")}.
        </p>
      )}
    </div>
  );
}
