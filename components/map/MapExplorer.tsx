"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  spotsWithMaps,
  categoryLabels,
  arrondissements,
} from "@/lib/spots";
import type { Category } from "@/lib/types";
import { useStringSet } from "@/lib/useLocalStorage";
import { EVT } from "@/lib/nav";

// ssr:false dynamic import lives inside this "use client" wrapper.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="t-caption grid h-full w-full place-items-center bg-paper-deep text-ink-soft">
      Loading the map of Paris…
    </div>
  ),
});

const cats = Object.keys(categoryLabels) as Category[];

export function MapExplorer() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cat, setCat] = useState<Category | "all">("all");
  const [arr, setArr] = useState<string | "all">("all");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [showMe, setShowMe] = useState(false);
  const [myLocation, setMyLocation] = useState<[number, number] | null>(null);
  const [locError, setLocError] = useState<string | null>(null);

  const favs = useStringSet("paris:favs");
  const visited = useStringSet("paris:visited");
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = useMemo(() => {
    return spotsWithMaps.filter((s) => {
      if (cat !== "all" && s.category !== cat) return false;
      if (arr !== "all" && s.arr !== arr) return false;
      if (onlyFavs && !favs.has(s.id)) return false;
      return true;
    });
  }, [cat, arr, onlyFavs, favs]);

  // click pin → set active (the list scrolls to the matching row)
  const selectFromMap = (id: string) => setActiveId(id);

  // the search palette can open a place or the favourites filter
  useEffect(() => {
    const onSpot = (e: Event) => {
      setCat("all");
      setArr("all");
      setOnlyFavs(false);
      setActiveId((e as CustomEvent<string>).detail);
    };
    const onFavs = () => setOnlyFavs(true);
    window.addEventListener(EVT.spot, onSpot);
    window.addEventListener(EVT.favs, onFavs);
    return () => {
      window.removeEventListener(EVT.spot, onSpot);
      window.removeEventListener(EVT.favs, onFavs);
    };
  }, []);

  // keep the list in step with whichever spot is active
  useEffect(() => {
    const list = listRef.current;
    const el = activeId ? cardRefs.current[activeId] : null;
    if (list && el) {
      list.scrollTo({
        top: el.offsetTop - 8,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  // click list card → set active (map flies + opens popup)
  const selectFromList = (id: string) => setActiveId(id);

  const toggleLocation = () => {
    const next = !showMe;
    setShowMe(next);
    setLocError(null);
    if (next) {
      if (!navigator.geolocation) {
        setLocError("Geolocation isn't available on this device.");
        setShowMe(false);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          setMyLocation([pos.coords.latitude, pos.coords.longitude]),
        () => {
          setLocError("Couldn't get your location (permission denied?).");
          setShowMe(false);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setMyLocation(null);
    }
  };

  return (
    <div>
      {/* controls */}
      <div className="mb-5 space-y-4">
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            onClick={() => setCat("all")}
            aria-pressed={cat === "all"}
            className="chip"
          >
            All
          </button>
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className="chip"
            >
              {categoryLabels[c]}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Filter by arrondissement"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="t-label mr-1 text-roof">Arr.</span>
          <button
            onClick={() => setArr("all")}
            aria-pressed={arr === "all"}
            className="chip"
          >
            All
          </button>
          {arrondissements.map((a) => (
            <button
              key={a}
              onClick={() => setArr(a)}
              aria-pressed={arr === a}
              className="chip"
            >
              {a}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setOnlyFavs((v) => !v)}
            aria-pressed={onlyFavs}
            className="chip"
          >
            ★ Favourites{favs.size ? ` (${favs.size})` : ""}
          </button>
          <label className="chip cursor-pointer">
            <input
              type="checkbox"
              checked={showMe}
              onChange={toggleLocation}
              className="h-4 w-4 accent-roof"
            />
            My location
          </label>
        </div>
      </div>

      {locError && (
        <p role="alert" className="t-caption mb-3 text-wine">
          {locError}
        </p>
      )}

      <div className="card grid lg:grid-cols-[1fr_380px]">
        {/* map */}
        <div className="h-[420px] sm:h-[560px] lg:h-[640px]">
          <LeafletMap
            spots={filtered}
            activeId={activeId}
            onSelect={selectFromMap}
            favs={favs.has}
            visited={visited.has}
            onToggleFav={favs.toggle}
            onToggleVisited={visited.toggle}
            myLocation={myLocation}
          />
        </div>

        {/* synced list */}
        <div
          ref={listRef}
          className="thin-scroll relative max-h-[420px] overflow-y-auto border-t border-line sm:max-h-[560px] lg:max-h-[640px] lg:border-l lg:border-t-0"
        >
          {filtered.length === 0 && (
            <p className="t-caption p-8 text-center text-ink-soft">
              No spots match — try clearing the favourites filter.
            </p>
          )}
          {filtered.map((s) => {
            const isActive = s.id === activeId;
            const isFav = favs.has(s.id);
            const isVisited = visited.has(s.id);
            return (
              <button
                key={s.id}
                ref={(el) => {
                  cardRefs.current[s.id] = el;
                }}
                onClick={() => selectFromList(s.id)}
                aria-pressed={isActive}
                className={`row flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-paper ${
                  isActive ? "bg-paper-deep shadow-[inset_3px_0_0_var(--color-wine)]" : ""
                }`}
              >
                {s.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={s.photo}
                    alt=""
                    loading="lazy"
                    className="h-16 w-16 flex-none rounded-lg bg-paper-deep object-cover"
                  />
                )}
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="t-h3 truncate text-ink">{s.name}</span>
                    {isFav && (
                      <span className="text-brass" aria-label="Favourite">
                        ★
                      </span>
                    )}
                    {isVisited && (
                      <span className="text-roof" aria-label="Visited">
                        ✓
                      </span>
                    )}
                  </span>
                  <span className="t-caption mt-0.5 line-clamp-2 text-ink-soft">
                    {s.blurb}
                  </span>
                  <span className="t-label mt-1.5 block text-roof">
                    {categoryLabels[s.category]} · {s.arr}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
