// Precision-geocode researched spots via OpenStreetMap Nominatim.
// Rate-limited to 1 req/sec (their usage policy). Bounded to Paris.
import { readFile, writeFile } from "node:fs/promises";

const UA = "ParisBooTripApp/1.0 (personal trip companion; contact ryangdata)";
const spots = JSON.parse(
  await readFile(new URL("../scripts/new_spots.json", import.meta.url))
);

// Paris viewbox (lon,lat): left,top,right,bottom
const VIEWBOX = "2.24,48.91,2.42,48.80";

function stripParen(name) {
  return name.replace(/\s*\(.*?\)\s*/g, " ").trim();
}

async function geocode(q) {
  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=fr&bounded=1&viewbox=" +
    VIEWBOX +
    "&q=" +
    encodeURIComponent(q);
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!json.length) return null;
  return { lat: parseFloat(json[0].lat), lng: parseFloat(json[0].lon) };
}

// how far (deg) before we consider the model coord "wrong" and trust OSM
const DELTA = 0.006; // ~600m

const out = [];
let fixed = 0,
  kept = 0,
  miss = 0;
for (let i = 0; i < spots.length; i++) {
  const s = spots[i];
  const queries = [
    `${s.name}, ${s.arr} arrondissement, Paris`,
    `${stripParen(s.name)}, Paris`,
  ];
  let hit = null;
  for (const q of queries) {
    try {
      hit = await geocode(q);
    } catch {
      hit = null;
    }
    await new Promise((r) => setTimeout(r, 1100));
    if (hit) break;
  }
  let lat = s.lat,
    lng = s.lng,
    status = "kept";
  if (hit) {
    const d = Math.hypot(hit.lat - s.lat, hit.lng - s.lng);
    if (d > DELTA) {
      lat = +hit.lat.toFixed(5);
      lng = +hit.lng.toFixed(5);
      status = "fixed";
      fixed++;
    } else {
      // close enough — adopt the more precise OSM coord anyway
      lat = +hit.lat.toFixed(5);
      lng = +hit.lng.toFixed(5);
      kept++;
    }
  } else {
    miss++;
    status = "miss";
  }
  out.push({ ...s, lat, lng });
  console.log(
    `${status.padEnd(5)} ${s.arr.padEnd(4)} ${s.name.slice(0, 34).padEnd(35)} ${lat},${lng}`
  );
}

await writeFile(
  new URL("../scripts/new_spots.json", import.meta.url),
  JSON.stringify(out, null, 2)
);
console.log(
  `\nfixed(>600m): ${fixed}  refined: ${kept}  no-hit(kept model): ${miss}  total: ${out.length}`
);
