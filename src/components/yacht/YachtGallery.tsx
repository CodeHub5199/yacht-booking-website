"use client";

import Image from "next/image";
import { useState } from "react";
import type { Yacht } from "@/types";

/** Thumbnails the design shows under the main photo. Only the main photo exists so far (see TODO.md). */
const views = ["Deck", "Cabin", "Dining"] as const;

export function YachtGallery({ yacht }: { yacht: Yacht }) {
  const [view, setView] = useState<(typeof views)[number] | null>(null);

  return (
    <div>
      <div className="relative h-[480px] w-full overflow-hidden rounded-image-lg bg-ocean-100 max-mobile:h-[300px]">
        {view === null ? (
          <Image
            src={yacht.image}
            alt={yacht.imageAlt}
            fill
            priority
            sizes="(max-width: 1000px) 100vw, 720px"
            className="object-cover"
            style={{ objectPosition: yacht.imagePosition ?? "center" }}
          />
        ) : (
          <div
            role="img"
            aria-label={`${view} photo of ${yacht.name}, to be added`}
            className="flex h-full items-center justify-center p-4 text-center text-small text-ocean-600"
          >
            {view} photo: {yacht.name} (to be added)
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {views.map((v) => {
          const active = view === v;
          return (
            <button
              key={v}
              type="button"
              aria-pressed={active}
              aria-label={active ? `${v} (selected, press to return to main photo)` : `Show ${v}`}
              onClick={() => setView(active ? null : v)}
              className={`flex h-[140px] cursor-pointer items-center justify-center rounded-thumb bg-ocean-100 p-4 text-small text-ocean-600 max-mobile:h-[88px] ${
                active ? "outline-3 -outline-offset-3 outline-navy-900" : ""
              }`}
            >
              {v}
            </button>
          );
        })}
      </div>
    </div>
  );
}
