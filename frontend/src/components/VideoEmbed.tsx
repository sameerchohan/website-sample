"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * "Lite" YouTube embed: renders just a thumbnail + play button until
 * clicked, then swaps in the real iframe. Avoids loading YouTube's player
 * JS (and its network/CPU cost) for every video on a page that isn't being
 * watched — meaningfully better for Core Web Vitals than embedding
 * <iframe> directly for each one.
 */
export function VideoEmbed({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (!youtubeId) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 text-center">
        <Play className="h-8 w-8 text-slate-400" aria-hidden="true" />
        <span className="px-4 text-xs font-medium text-slate-500">Video coming soon</span>
        <span className="px-4 text-sm font-semibold text-slate-700">{title}</span>
      </div>
    );
  }

  if (playing) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl bg-black">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900"
      aria-label={`Play video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- external YouTube-hosted thumbnail, not a local asset */}
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-60"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white shadow-lg transition-transform group-hover:scale-110">
          <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" aria-hidden="true" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 to-transparent px-3 pb-2 pt-6 text-left text-sm font-semibold text-white">
        {title}
      </span>
    </button>
  );
}
