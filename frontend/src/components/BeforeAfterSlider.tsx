"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  title,
}: {
  beforeSrc: string;
  afterSrc: string;
  title: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-xl bg-slate-200">
      <Image src={afterSrc} alt={`After: ${title}`} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />

      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image's `fill` mode
            forbids a custom `width` style, which this clip effect requires. */}
        <img
          src={beforeSrc}
          alt={`Before: ${title}`}
          className="absolute inset-0 h-full max-w-none object-cover"
          style={{ width: `${10000 / Math.max(position, 1)}%` }}
        />
      </div>

      <div
        className="absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary-700 shadow-md">
          <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Before/after comparison slider for ${title}`}
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
      />

      <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-slate-900/70 px-2 py-1 text-xs font-bold text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-accent-500 px-2 py-1 text-xs font-bold text-white">
        After
      </span>
    </div>
  );
}
