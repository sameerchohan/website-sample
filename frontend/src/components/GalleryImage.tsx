import { ImageIcon, PlayCircle } from "lucide-react";

/**
 * Placeholder tile standing in for a real before/after photo or video
 * thumbnail. Once real project media is available, swap the contents for a
 * `next/image` (or a video embed) using this same aspect-ratio wrapper.
 */
export function GalleryImage({ label, kind = "photo" }: { label: string; kind?: "photo" | "video" }) {
  const Icon = kind === "video" ? PlayCircle : ImageIcon;
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-primary-50 to-slate-100">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-primary-400">
        <Icon className="h-8 w-8" aria-hidden="true" />
        <span className="px-3 text-center text-xs font-medium text-slate-500">Photo coming soon</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-slate-900/70 px-3 py-2">
        <span className="text-xs font-semibold text-white">{label}</span>
      </div>
    </div>
  );
}
