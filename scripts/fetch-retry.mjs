import { readFile, writeFile } from "node:fs/promises";
const UA = "ParisBooTripApp/1.0 (personal trip companion; contact ryangdata)";
const RETRY = {
  orsay: "Musée d'Orsay",
  butteauxcailles: "Butte-aux-Cailles",
  bastille: "Place de la Bastille",
  batignolles: "Batignolles",
  butteschaumont: "Parc des Buttes-Chaumont",
  quartierasiatique: "Quartier asiatique de Paris",
};
const widths = [1280, 960, 500];
function normalizeThumb(t) {
  if (!t) return null;
  const m = t.match(/\/(\d+)px-/);
  if (m) return t.replace(/\/\d+px-/, `/${widths[0]}px-`);
  return t;
}
async function fetchSummary(title) {
  const url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g, "_"));
  const res = await fetch(url, { headers: { "User-Agent": UA, accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
const out = JSON.parse(await readFile(new URL("./photos.json", import.meta.url)));
for (const [key, title] of Object.entries(RETRY)) {
  try {
    const s = await fetchSummary(title);
    const thumb = s.thumbnail?.source || s.originalimage?.source || null;
    out[key] = { title, photo: normalizeThumb(thumb), extract: s.extract || "" };
    console.log(`ok  ${key.padEnd(16)} ${out[key].photo ? "📷" : "—"}`);
  } catch (e) {
    console.log(`ERR ${key.padEnd(16)} ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 4000));
}
await writeFile(new URL("./photos.json", import.meta.url), JSON.stringify(out, null, 2));
console.log("done");
