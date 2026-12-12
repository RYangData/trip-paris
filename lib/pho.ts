import type { PhoPlace } from "./types";

const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Paris's "Little Vietnam" is the Quartier Asiatique in the south of the 13th
// (around Avenue de Choisy, Avenue d'Ivry & the Olympiades). Belleville (19/20)
// has a second, grittier Chinatown. These are the pho picks.
export const phoPlaces: (PhoPlace & { lat: number; lng: number })[] = [
  {
    id: "pho14",
    name: "Pho 14",
    rank: 1,
    address: "129 Av. de Choisy, 13th",
    lat: 48.8258,
    lng: 2.3618,
    blurb:
      "The legend. Always a queue out the door — huge, deeply savoury bowls at honest prices. The benchmark bowl of pho in Paris.",
    maps: gmaps("Pho 14 Avenue de Choisy Paris"),
  },
  {
    id: "phobida",
    name: "Pho Bida Viet Nam",
    rank: 2,
    address: "36 Rue Nationale, 13th",
    lat: 48.828,
    lng: 2.3651,
    blurb:
      "A local favourite that regulars swear beats Pho 14 — clean, aromatic broth and generous rare beef. Cash-friendly, no fuss.",
    maps: gmaps("Pho Bida Viet Nam Rue Nationale Paris"),
  },
  {
    id: "photaibistrot",
    name: "Pho Tai",
    rank: 3,
    address: "13 Rue Philibert Lucot, 13th",
    lat: 48.8231,
    lng: 2.3599,
    blurb:
      "Tucked on a quiet street — many say the single best broth in the quartier. Small, so go early or off-peak.",
    maps: gmaps("Pho Tai Rue Philibert Lucot Paris"),
  },
  {
    id: "phomui",
    name: "Pho Mui (Le Bambou)",
    rank: 4,
    address: "70 Rue Baudricourt, 13th",
    lat: 48.8236,
    lng: 2.3627,
    blurb:
      "Le Bambou is a Chinatown institution — tiny, packed, brisk service and consistently excellent pho and bún. Expect to share a table.",
    maps: gmaps("Le Bambou Rue Baudricourt Paris"),
  },
  {
    id: "phodongtam",
    name: "Đồng Tâm",
    rank: 5,
    address: "Belleville · 19th/20th",
    lat: 48.8722,
    lng: 2.3776,
    blurb:
      "If you'd rather stay north, Belleville's Chinatown has its own great pho spots — a grittier, very local alternative to the 13th.",
    maps: gmaps("pho Belleville Paris"),
  },
];

export const quartierThingsToDo = [
  {
    title: "Les Olympiades",
    detail:
      "A retro-futurist 1970s concrete plaza on stilts, straight out of a film — bubble-tea shops, Asian supermarkets and a totally different Paris.",
    maps: gmaps("Les Olympiades Paris 13"),
  },
  {
    title: "Tang Frères supermarket",
    detail:
      "The vast pan-Asian grocery — wander for snacks, sauces, fresh lychees and gifts to take home. A sensory experience.",
    maps: gmaps("Tang Frères Paris 13"),
  },
  {
    title: "Rue de Tolbiac & Avenue d'Ivry",
    detail:
      "The main arteries — bánh mì stalls, bakeries, roast-duck windows and Vietnamese coffee (cà phê sữa đá) to cool down.",
    maps: gmaps("Avenue d'Ivry Paris 13"),
  },
  {
    title: "Street art on Boulevard Vincent Auriol",
    detail:
      "The 13th is Paris's open-air street-art gallery — giant murals by world-famous artists line the boulevard near Métro Nationale.",
    maps: gmaps("street art Boulevard Vincent Auriol Paris 13"),
  },
  {
    title: "La Butte-aux-Cailles",
    detail:
      "A 15-min walk west: a hidden cobbled village with ivy, murals and wine bars. Pair it with your pho trip for the full 13th.",
    maps: gmaps("Butte-aux-Cailles Paris"),
  },
];
