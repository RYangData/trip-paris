// Fetch Wikipedia REST summary photos for standout researched spots.
// Maps spot id -> Wikipedia article title. Rate-limited ~1.2s.
import { writeFile } from "node:fs/promises";

const UA = "ParisBooTripApp/1.0 (personal trip companion; contact ryangdata)";
const widths = [1280, 960, 500];

// id -> Wikipedia (en) article title
const TITLES = {
  legrandvefour1: "Le Grand Véfour",
  edehillerin1: "E. Dehillerin",
  squareduvertgalant1: "Square du Vert-Galant",
  frenchie2: "Frenchie (restaurant)",
  ruemontorgueil2: "Rue Montorgueil",
  galerievivienne2: "Galerie Vivienne",
  marchdesenfantsrouge3: "Marché des Enfants Rouges",
  ruedesrosiers4: "Rue des Rosiers",
  latourdargent5: "La Tour d'Argent",
  ruemouffetard5: "Rue Mouffetard",
  jardindesplantes5: "Jardin des plantes",
  pierrehermbonaparte6: "Pierre Hermé",
  cafdeflore6: "Café de Flore",
  jardinduluxembourg6: "Jardin du Luxembourg",
  champdemars7: "Champ de Mars",
  ladureechampselysees8: "Ladurée",
  avenuemontaigne8: "Avenue Montaigne",
  parcmonceau8: "Parc Monceau",
  galerieslafayettehau9: "Galeries Lafayette",
  dupainetdesides10: "Du Pain et des Idées",
  marchdaligre12: "Marché d'Aligre",
  couleverterendumont12: "Coulée verte René-Dumont",
  parcmontsouris14: "Parc Montsouris",
  lacoupole14: "La Coupole (brasserie)",
  jardinsdutrocadero16: "Trocadéro",
  squaredesbatignolles17: "Square des Batignolles",
  cafdesdeuxmoulins18: "Café des Deux Moulins",
  ruedesabbesses18: "Rue des Abbesses",
  parcdesbutteschaumon19: "Parc des Buttes-Chaumont",
  parcdebelleville20: "Parc de Belleville",
  marchbastille11: "Marché Bastille",
  parcgeorgesbrassens15: "Parc Georges-Brassens",
};

function normalize(t) {
  if (!t) return null;
  const m = t.match(/\/(\d+)px-/);
  if (m) return t.replace(/\/\d+px-/, `/${widths[0]}px-`);
  return t;
}

async function summary(title) {
  const url =
    "https://en.wikipedia.org/api/rest_v1/page/summary/" +
    encodeURIComponent(title.replace(/ /g, "_"));
  const res = await fetch(url, {
    headers: { "User-Agent": UA, accept: "application/json" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const out = {};
const ids = Object.keys(TITLES);
for (let i = 0; i < ids.length; i++) {
  const id = ids[i];
  try {
    const s = await summary(TITLES[id]);
    const thumb = s.thumbnail?.source || s.originalimage?.source || null;
    out[id] = normalize(thumb);
    console.log(`${out[id] ? "ok " : "—  "} ${id.padEnd(24)} ${TITLES[id]}`);
  } catch (e) {
    out[id] = null;
    console.log(`ERR ${id.padEnd(24)} ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 1300));
}

await writeFile(
  new URL("./spot-photos.json", import.meta.url),
  JSON.stringify(out, null, 2)
);
console.log("\nWrote scripts/spot-photos.json");
