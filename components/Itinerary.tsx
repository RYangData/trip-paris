"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { itinerary } from "@/lib/itinerary";
import { EVT } from "@/lib/nav";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Carousel } from "./Carousel";
import { ExtLink } from "./ExtLink";
import { gallery } from "@/lib/galleries";

export function Itinerary() {
  const [active, setActive] = useState(itinerary[1].id); // default to the Marais day
  const day = itinerary.find((d) => d.id === active)!;

  // the search palette can switch the day
  useEffect(() => {
    const onDay = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (itinerary.some((d) => d.id === id)) setActive(id);
    };
    window.addEventListener(EVT.day, onDay);
    return () => window.removeEventListener(EVT.day, onDay);
  }, []);

  const points: MapPoint[] = day.items
    .filter((i) => i.lat != null && i.lng != null)
    .map((i, idx) => ({
      id: `${day.id}-${idx}`,
      lat: i.lat!,
      lng: i.lng!,
      label: i.title,
      blurb: `${i.time} · ${i.detail}`,
      maps: i.maps,
      badge: String(idx + 1),
    }));

  return (
    <div>
      {/* day switcher */}
      <div
        role="group"
        aria-label="Choose a day"
        className="thin-scroll -mx-4 mb-8 flex overflow-x-auto border-b border-line px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-4 md:overflow-visible"
      >
        {itinerary.map((d) => {
          const on = d.id === active;
          return (
            <button
              key={d.id}
              onClick={() => setActive(d.id)}
              aria-pressed={on}
              className={`w-40 flex-none border-b-2 px-1 py-3 text-left transition-colors md:w-auto md:px-3 ${
                on
                  ? "border-wine text-wine"
                  : "border-transparent text-ink hover:border-line hover:text-wine"
              }`}
            >
              <span className="t-h3 block">{d.date}</span>
              <span className="t-caption block text-ink-soft">{d.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={day.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid gap-6 lg:grid-cols-[1fr_1.05fr]"
        >
          {/* timeline */}
          <div className="card card-pad">
            <h3 className="t-h2 text-ink">{day.title}</h3>
            <p className="t-body mt-2 text-ink-soft">{day.summary}</p>
            <ol className="mt-6 space-y-5">
              {day.items.map((it, idx) => (
                <li key={idx} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="num">
                      {it.lat != null ? idx + 1 : "·"}
                    </span>
                    {idx < day.items.length - 1 && (
                      <span className="mt-1 w-px flex-1 bg-line" />
                    )}
                  </div>
                  <div className="min-w-0 pb-1">
                    <p className="t-label text-roof">{it.time}</p>
                    <h4 className="t-h3 mt-1 text-ink">{it.title}</h4>
                    <p className="t-caption mt-1 text-ink-soft">{it.detail}</p>
                    {it.photoId && gallery(it.photoId).length > 0 && (
                      <Carousel
                        images={gallery(it.photoId)}
                        alt={it.title}
                        className="mt-3 h-36 w-full max-w-sm rounded-lg"
                      />
                    )}
                    {it.maps && (
                      <ExtLink href={it.maps}>Open in Google Maps</ExtLink>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* per-day map */}
          <div className="min-h-[380px]">
            {points.length > 0 ? (
              <RouteMap
                points={points}
                className="h-[380px] lg:sticky lg:top-24 lg:h-[560px]"
              />
            ) : (
              <div className="frame t-caption grid h-[380px] place-items-center text-ink-soft">
                A quiet evening — no map needed.
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
