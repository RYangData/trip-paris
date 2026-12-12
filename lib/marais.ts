import type { RouteStop } from "./types";

const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// The romantic shopping walk from the hotel (10th) down to Le Marais.
// Ordered north → south, roughly the way you'd stroll it.
export const maraisRoute: (RouteStop & { lat: number; lng: number })[] = [
  {
    id: "hotel",
    name: "l'Echiquier Opéra (start)",
    kind: "poi",
    lat: 48.8721,
    lng: 2.348,
    blurb:
      "Home base. Head south-east — you're about a 25-min gentle walk from the heart of the Marais.",
    maps: gmaps("l'Echiquier Opéra Hotel Paris MGallery"),
  },
  {
    id: "faubourgstdenis",
    name: "Rue du Faubourg-Saint-Denis",
    kind: "cafe",
    lat: 48.8712,
    lng: 2.3527,
    blurb:
      "A buzzy foodie street to start on — coffee, bakeries and the pretty covered Passage Brady. Grab your morning flat white.",
    maps: gmaps("Rue du Faubourg-Saint-Denis Paris"),
  },
  {
    id: "portestdenis",
    name: "Porte Saint-Denis arch",
    kind: "poi",
    lat: 48.8695,
    lng: 2.3524,
    blurb:
      "A mini Arc de Triomphe from 1672 straddling the street — a nice photo as you head south.",
    maps: gmaps("Porte Saint-Denis Paris"),
  },
  {
    id: "grandcerf",
    name: "Passage du Grand-Cerf",
    kind: "shop",
    lat: 48.8646,
    lng: 2.349,
    blurb:
      "A gorgeous glass-roofed 19th-c. shopping arcade — jewellery, design and craft boutiques. Peak romantic-Paris covered passage.",
    maps: gmaps("Passage du Grand-Cerf Paris"),
  },
  {
    id: "montorgueil",
    name: "Rue Montorgueil",
    kind: "market",
    lat: 48.8646,
    lng: 2.3475,
    blurb:
      "The loveliest market street in central Paris — oysters, cheese, flowers, Stohrer (the oldest patisserie, 1730). Detour for a coffee.",
    maps: gmaps("Rue Montorgueil Paris"),
  },
  {
    id: "monthorgueilcafe",
    name: "Café Stohrer",
    kind: "cafe",
    lat: 48.8645,
    lng: 2.3479,
    blurb:
      "Founded 1730 by Louis XV's pastry chef — the birthplace of the rum baba. A sweet pause mid-walk.",
    maps: gmaps("Stohrer Paris"),
  },
  {
    id: "poleneStdenis",
    name: "Polène — flagship",
    kind: "shop",
    lat: 48.8641,
    lng: 2.3487,
    blurb:
      "★ Your target. Polène's sculptural leather bags — the flagship is right here in the 2nd/Marais fringe. Try the Numéro Un & Béri.",
    maps: gmaps("Polène store Paris 2e"),
  },
  {
    id: "coach",
    name: "Coach — BHV / Marais",
    kind: "shop",
    lat: 48.8574,
    lng: 2.3522,
    blurb:
      "★ Coach has a Marais presence and a counter in BHV Marais by the Hôtel de Ville — combine with the big department store.",
    maps: gmaps("Coach store Marais Paris"),
  },
  {
    id: "bhv",
    name: "BHV Marais",
    kind: "shop",
    lat: 48.8573,
    lng: 2.3527,
    blurb:
      "The grand Marais department store opposite Hôtel de Ville — fashion, homeware, a rooftop view. Good rainy-plan too.",
    maps: gmaps("BHV Marais Paris"),
  },
  {
    id: "ruerosiers",
    name: "Rue des Rosiers",
    kind: "food",
    lat: 48.8571,
    lng: 2.3599,
    blurb:
      "The historic Jewish quarter lane — falafel (L'As du Fallafel), delis, and the prettiest boutique-lined cobbles in the Marais.",
    maps: gmaps("Rue des Rosiers Paris"),
  },
  {
    id: "vieilledutemple",
    name: "Rue Vieille du Temple",
    kind: "shop",
    lat: 48.858,
    lng: 2.3615,
    blurb:
      "The Marais's best browsing street — indie fashion, candles, concept stores, wine bars. Wander with no plan.",
    maps: gmaps("Rue Vieille du Temple Paris"),
  },
  {
    id: "merci",
    name: "Merci concept store",
    kind: "shop",
    lat: 48.8615,
    lng: 2.3672,
    blurb:
      "The iconic red-car concept store — fashion, homeware and a lovely café. A must-browse even if you only look.",
    maps: gmaps("Merci concept store Paris"),
  },
  {
    id: "vosges",
    name: "Place des Vosges (finish)",
    kind: "poi",
    lat: 48.8556,
    lng: 2.3655,
    blurb:
      "End the walk in the oldest, most beautiful square in Paris. Sit under the arcades with your Polène bag and a coffee. 💕",
    maps: gmaps("Place des Vosges Paris"),
  },
];
