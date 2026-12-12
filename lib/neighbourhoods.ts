import type { Neighbourhood } from "./types";
import photos from "../scripts/photos.json";

const P = photos as Record<string, { photo: string | null }>;
const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Build a Google Maps *walking* route embed from a list of stops (start → … → end).
// Uses the keyless directions-embed endpoint (renders inside an iframe), same as
// the Canal Saint-Martin map. First stop = origin, last = destination, rest = waypoints.
const route = (stops: string[]) => {
  const enc = (s: string) => encodeURIComponent(`${s}, Paris, France`);
  const saddr = enc(stops[0]);
  const mid = stops.slice(1, -1).map(enc).join("+to:");
  const daddr = enc(stops[stops.length - 1]);
  const to = mid ? `${mid}+to:${daddr}` : daddr;
  return `https://maps.google.com/maps?saddr=${saddr}&daddr=${to}&dirflg=w&output=embed`;
};

// Five "locals only" arrondissements/quarters to explore, beyond the tourist core.
export const neighbourhoods: (Neighbourhood & { lat: number; lng: number })[] = [
  {
    id: "canalstmartin",
    name: "Canal Saint-Martin & the 10th",
    arr: "10th",
    side: "Right Bank",
    lat: 48.8709,
    lng: 2.3658,
    photo: P.canalstmartin.photo,
    why: "Your own arrondissement's coolest side — iron footbridges over the canal where young Parisians picnic with wine at dusk. Amélie was filmed here.",
    doThis: [
      "Picnic on the canal banks at golden hour",
      "Coffee at Ten Belles, pastries at Du Pain et des Idées",
      "Browse indie boutiques on Rue de Marseille & Rue Beaurepaire",
    ],
    maps: gmaps("Canal Saint-Martin Paris"),
  },
  {
    id: "butteauxcailles",
    name: "Butte-aux-Cailles",
    arr: "13th",
    side: "Left Bank",
    lat: 48.8277,
    lng: 2.3497,
    photo: P.butteauxcailles.photo,
    why: "A secret cobbled village on a hill — ivy-covered houses, street art and rowdy wine bars, with almost no tourists. Pair it with the pho quarter next door.",
    doThis: [
      "Wine & terrace-hop on Rue de la Butte-aux-Cailles",
      "Hunt the murals and mosaic street art",
      "Swim in the 1924 art-deco Piscine de la Butte-aux-Cailles",
    ],
    maps: gmaps("Butte-aux-Cailles Paris"),
    routeNote:
      "A ~25-min cobbled loop: Place d'Italie → the mosaic-and-mural lanes → wine bars on Rue de la Butte-aux-Cailles → the art-deco pool.",
    routeEmbed: route([
      "Place d'Italie",
      "Rue Bobillot",
      "Rue de la Butte-aux-Cailles",
      "Piscine de la Butte-aux-Cailles",
    ]),
  },
  {
    id: "batignolles",
    name: "Les Batignolles",
    arr: "17th",
    side: "Right Bank",
    lat: 48.8877,
    lng: 2.3199,
    photo: P.batignolles.photo,
    why: "The 'village' the media set actually live in — a leafy square, an organic market, and a big new park. Feels like a small town inside Paris.",
    doThis: [
      "Sunday organic market (Marché Biologique des Batignolles)",
      "Relax in Square des Batignolles & Parc Martin Luther King",
      "Café-crawl the Rue des Batignolles & Rue des Dames",
    ],
    maps: gmaps("Les Batignolles Paris"),
    routeNote:
      "A ~20-min village stroll: Place de Clichy → café-lined Rue des Batignolles → the leafy Square des Batignolles → the big new Parc Martin Luther King.",
    routeEmbed: route([
      "Place de Clichy",
      "Rue des Batignolles",
      "Square des Batignolles",
      "Parc Martin Luther King",
    ]),
  },
  {
    id: "belleville",
    name: "Belleville & Ménilmontant",
    arr: "20th",
    side: "Right Bank",
    lat: 48.8722,
    lng: 2.3843,
    photo: P.belleville.photo,
    why: "Multicultural, artsy and unpolished — the best street art in Paris, a second Chinatown, and a hilltop park with a skyline view rivalling Sacré-Cœur, minus the crowds.",
    doThis: [
      "Sunset over the city from Parc de Belleville",
      "Street-art wander around Rue Dénoyez",
      "Cheap, brilliant dumplings & pho in the Belleville Chinatown",
    ],
    maps: gmaps("Belleville Paris"),
    routeNote:
      "A ~30-min uphill wander: Belleville métro → street-art on Rue Dénoyez → up Rue de Belleville → sunset skyline from Parc de Belleville.",
    routeEmbed: route([
      "Métro Belleville",
      "Rue Dénoyez",
      "Rue de Belleville",
      "Parc de Belleville",
    ]),
  },
  {
    id: "butteschaumont",
    name: "Buttes-Chaumont & the 19th",
    arr: "19th",
    side: "Right Bank",
    lat: 48.8809,
    lng: 2.3826,
    photo: P.butteschaumont.photo,
    why: "Parisians' favourite escape — a wild, hilly park with cliffs, a waterfall, a suspended bridge and a temple on a crag. Bring a picnic and a blanket.",
    doThis: [
      "Climb to the Temple de la Sibylle for the view",
      "Drinks at Rosa Bonheur, the park's cult guinguette bar",
      "Walk down to the Bassin de la Villette for canal life",
    ],
    maps: gmaps("Parc des Buttes-Chaumont Paris"),
    routeNote:
      "A ~30-min green walk: enter the park → up to the Temple de la Sibylle viewpoint → out to Rosa Bonheur → down to the Bassin de la Villette.",
    routeEmbed: route([
      "Parc des Buttes-Chaumont, 75019",
      "Rosa Bonheur, 2 Allée de la Cascade, 75019",
      "Bassin de la Villette, 75019",
    ]),
  },
];
