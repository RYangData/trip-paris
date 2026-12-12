"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "../Icon";

export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  label: string;
  blurb?: string;
  maps?: string;
  badge?: string; // number or emoji shown in the pin
}

function numberIcon(badge: string, tone: string) {
  return L.divIcon({
    className: "",
    html: `<div class="paris-pin ${tone}"><span>${badge}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

function Fit({ points }: { points: MapPoint[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length === 1) {
      map.setView([points[0].lat, points[0].lng], 14);
      return;
    }
    const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [points, map]);
  return null;
}

export default function RouteMapInner({
  points,
  line = true,
  tone = "",
}: {
  points: MapPoint[];
  line?: boolean;
  tone?: string;
}) {
  const center: [number, number] = points.length
    ? [points[0].lat, points[0].lng]
    : [48.8606, 2.3376];

  return (
    <MapContainer
      center={center}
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
      <Fit points={points} />
      {line && points.length > 1 && (
        <Polyline
          positions={points.map((p) => [p.lat, p.lng])}
          pathOptions={{
            color: "#6d2236",
            weight: 3,
            opacity: 0.85,
            dashArray: "2 8",
          }}
        />
      )}
      {points.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={numberIcon(p.badge ?? "•", tone)}
        >
          <Popup>
            <div className="p-4">
              <h3 className="t-h3 text-ink">{p.label}</h3>
              {p.blurb && (
                <p className="t-caption mt-1 text-ink-soft">{p.blurb}</p>
              )}
              {p.maps && (
                <a
                  href={p.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-1"
                >
                  Google Maps
                  <Icon name="out" size={14} />
                </a>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
