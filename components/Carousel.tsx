"use client";

import { useState } from "react";
import { Icon } from "./Icon";

// A compact image carousel for venue photos. `images` are self-hosted paths.
export function Carousel({
  images,
  alt,
  className = "",
}: {
  images: string[];
  alt: string;
  className?: string;
}) {
  const [i, setI] = useState(0);
  if (!images.length) return null;
  const n = images.length;
  const go = (d: number) => setI((p) => (p + d + n) % n);

  const arrow =
    "absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink shadow-sm transition-colors hover:text-wine after:absolute after:-inset-1";

  return (
    <div className={`relative overflow-hidden bg-paper-deep ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={images[i]}
        alt={`${alt} — photo ${i + 1} of ${n}`}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      {n > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label={`Previous photo of ${alt}`}
            className={`${arrow} left-2`}
          >
            <Icon name="left" size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label={`Next photo of ${alt}`}
            className={`${arrow} right-2`}
          >
            <Icon name="right" size={16} />
          </button>
          <div
            className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1"
            aria-hidden
          >
            {images.map((_, k) => (
              <span
                key={k}
                className={`h-1.5 rounded-full shadow-[0_0_2px_rgb(0_0_0/0.5)] transition-all ${
                  k === i ? "w-4 bg-white" : "w-1.5 bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
