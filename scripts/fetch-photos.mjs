// Fetch real Wikimedia Commons / Wikipedia REST summary thumbnails.
// Rate-limited ~1.5s between calls. Prefers safe thumb widths (1280/960/500).
import { writeFile } from "node:fs/promises";

const UA = "ParisBooTripApp/1.0 (personal trip companion; contact ryangdata)";

// key -> Wikipedia article title (en) used for REST summary
const TITLES = {
  eiffel: "Eiffel Tower",
  louvre: "Louvre",
  notredame: "Notre-Dame de Paris",
  sacrecoeur: "Sacré-Cœur, Paris",
  orsay: "Musée d'Orsay",
  arc: "Arc de Triomphe",
  pontalexandre: "Pont Alexandre III",
  saintechapelle: "Sainte-Chapelle",
  luxembourg: "Jardin du Luxembourg",
  opera: "Palais Garnier",
  canalstmartin: "Canal Saint-Martin",
  champs: "Champs-Élysées",
  placevosges: "Place des Vosges",
  versailles: "Palace of Versailles",
  marais: "Le Marais",
  latin: "Latin Quarter, Paris",
  tuileries: "Tuileries Garden",
  montmartre: "Montmartre",
  seine: "Seine",
  pantheon: "Panthéon",
  // neighbourhoods / food areas
  belleville: "Belleville, Paris",
  butteauxcailles: "Butte-aux-Cailles",
  canalourcq: "Bassin de la Villette",
  bastille: "Place de la Bastille",
  batignolles: "Batignolles",
  butteschaumont: "Parc des Buttes-Chaumont",
  quartierasiatique: "Quartier Asiatique, Paris",
};

const widths = [1280, 960, 500];

async function fetchSummary(title) {
  const url =
    "https://en.wikipedia.org/api/rest_v1/page/summary/" +
    encodeURIComponent(title.replace(/ /g, "_"));
  const res = await fetch(url, { headers: { "User-Agent": UA, accept: "application/json" } });
  if (!res.ok) throw new Error(`${title}: HTTP ${res.status}`);
  const json = await res.json();
  return json;
}

// try to coerce a commons/upload thumb URL to a preferred width
function normalizeThumb(thumbUrl, originalUrl) {
  if (!thumbUrl) return originalUrl || null;
  // upload URLs look like .../thumb/x/xx/File.jpg/NNNpx-File.jpg
  const m = thumbUrl.match(/\/(\d+)px-/);
  if (m) {
    for (const w of widths) {
      const candidate = thumbUrl.replace(/\/\d+px-/, `/${w}px-`);
      return candidate; // first preferred width
    }
  }
  return thumbUrl;
}

const out = {};
const keys = Object.keys(TITLES);
for (let i = 0; i < keys.length; i++) {
  const key = keys[i];
  const title = TITLES[key];
  try {
    const s = await fetchSummary(title);
    const thumb = s.thumbnail?.source || s.originalimage?.source || null;
    out[key] = {
      title,
      photo: normalizeThumb(thumb, s.originalimage?.source),
      extract: s.extract || "",
    };
    console.log(`ok  ${key.padEnd(16)} ${out[key].photo ? "📷" : "—"}`);
  } catch (e) {
    out[key] = { title, photo: null, extract: "", error: String(e.message) };
    console.log(`ERR ${key.padEnd(16)} ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 1500));
}

await writeFile(
  new URL("./photos.json", import.meta.url),
  JSON.stringify(out, null, 2)
);
console.log("\nWrote scripts/photos.json");
