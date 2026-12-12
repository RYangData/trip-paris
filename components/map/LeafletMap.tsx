"use client";

import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  CircleMarker,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Spot } from "@/lib/types";
import { Carousel } from "../Carousel";
import { Icon } from "../Icon";

function pinIcon(emoji: string, cls: string) {
  return L.divIcon({
    className: "",
    html: `<div class="paris-pin ${cls}"><span>${emoji}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

const emojiFor: Record<string, string> = {
  landmark: "🗼",
  museum: "🖼️",
  romantic: "💗",
  park: "🌿",
  view: "🌅",
  neighbourhood: "🏘️",
  food: "🍽",
  cafe: "☕",
  bakery: "🥐",
  shop: "🛍",
  bar: "🍷",
};

// Imperatively fly to the active spot when it changes.
function FlyController({
  spot,
}: {
  spot: (Spot & { maps: string }) | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (spot) {
      map.flyTo([spot.lat, spot.lng], 15, { duration: 0.9 });
    }
  }, [spot, map]);
  return null;
}

// Plot the user's live location WITHOUT changing the zoom/view.
function LocationDot({ coords }: { coords: [number, number] | null }) {
  if (!coords) return null;
  return (
    <CircleMarker
      center={coords}
      radius={8}
      pathOptions={{
        color: "#2f6f8f",
        fillColor: "#2f6f8f",
        fillOpacity: 0.85,
        weight: 3,
      }}
    >
      <Popup>
        <p className="t-caption p-3 text-ink">You are here</p>
      </Popup>
    </CircleMarker>
  );
}

export default function LeafletMap({
  spots,
  activeId,
  onSelect,
  favs,
  visited,
  onToggleFav,
  onToggleVisited,
  myLocation,
}: {
  spots: (Spot & { maps: string; gallery?: string[] })[];
  activeId: string | null;
  onSelect: (id: string) => void;
  favs: (id: string) => boolean;
  visited: (id: string) => boolean;
  onToggleFav: (id: string) => void;
  onToggleVisited: (id: string) => void;
  myLocation: [number, number] | null;
}) {
  const active = spots.find((s) => s.id === activeId) ?? null;
  const markerRefs = useRef<Record<string, L.Marker | null>>({});

  // When the active spot changes (e.g. clicked in the list), open its popup.
  useEffect(() => {
    if (activeId && markerRefs.current[activeId]) {
      // open after the flyTo (~0.9s) settles so autoPan can nudge it into view
      const t = setTimeout(
        () => markerRefs.current[activeId]?.openPopup(),
        950
      );
      return () => clearTimeout(t);
    }
  }, [activeId]);

  return (
    <MapContainer
      center={[48.8606, 2.3376]}
      zoom={13}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        className="paris-tiles"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <FlyController spot={active} />
      <LocationDot coords={myLocation} />

      {spots.map((s) => {
        const isFav = favs(s.id);
        const isVisited = visited(s.id);
        const cls = isFav ? "is-fav" : isVisited ? "is-visited" : "";
        return (
          <Marker
            key={s.id}
            position={[s.lat, s.lng]}
            icon={pinIcon(emojiFor[s.category] ?? "📍", cls)}
            ref={(m) => {
              markerRefs.current[s.id] = m;
            }}
            eventHandlers={{ click: () => onSelect(s.id) }}
          >
            <Popup
              autoPan
              keepInView
              autoPanPadding={[24, 90]}
              maxWidth={248}
            >
              <div>
                {s.gallery && s.gallery.length > 0 ? (
                  <Carousel
                    images={s.gallery}
                    alt={s.name}
                    className="h-32 w-full"
                  />
                ) : (
                  s.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.photo}
                      alt={s.name}
                      className="h-28 w-full object-cover"
                      loading="lazy"
                    />
                  )
                )}
                <div className="p-4">
                  <h3 className="t-h3 text-ink">{s.name}</h3>
                  <p className="t-caption mt-1 text-ink-soft">{s.blurb}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => onToggleFav(s.id)}
                      aria-pressed={isFav}
                      className="chip"
                    >
                      {isFav ? "★ Saved" : "☆ Save"}
                    </button>
                    <button
                      onClick={() => onToggleVisited(s.id)}
                      aria-pressed={isVisited}
                      className="chip"
                    >
                      {isVisited ? "✓ Visited" : "Mark visited"}
                    </button>
                  </div>
                  <a
                    href={s.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-1"
                  >
                    Google Maps
                    <Icon name="out" size={14} />
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
