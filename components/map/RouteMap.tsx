"use client";

import dynamic from "next/dynamic";
import type { MapPoint } from "./RouteMapInner";

export type { MapPoint };

const RouteMapInner = dynamic(() => import("./RouteMapInner"), {
  ssr: false,
  loading: () => (
    <div className="t-caption grid h-full w-full place-items-center bg-paper-deep text-ink-soft">
      Loading map…
    </div>
  ),
});

export function RouteMap({
  points,
  line = true,
  tone = "",
  className = "",
}: {
  points: MapPoint[];
  line?: boolean;
  tone?: string;
  className?: string;
}) {
  return (
    <div
      className={`frame ${className}`}
    >
      <RouteMapInner points={points} line={line} tone={tone} />
    </div>
  );
}
