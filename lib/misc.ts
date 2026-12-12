import type { FaqItem } from "./types";

const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const faq: FaqItem[] = [
  {
    q: "Money & currency",
    a: "France uses the euro (€). Cards (contactless / Apple Pay) work almost everywhere — carry ~€30-50 cash for markets, small cafés and the pho spots in the 13th. Notify your bank you're travelling.",
  },
  {
    q: "Tipping",
    a: "Service is included by law (service compris) — you don't need to tip. It's normal to round up or leave a few euros for good service: €1-2 at a café, ~5% at a nice dinner. Never feel obliged.",
  },
  {
    q: "Metro & the Navigo",
    a: "The metro is the fastest way around. Buy a Navigo Easy card or use contactless on your phone (single tickets are ~€2.15). For a 3-day trip, a Navigo Easy loaded with a carnet of tickets is simplest. Versailles needs an RER C ticket (a zoned fare), not a normal metro ticket.",
  },
  {
    q: "Getting to Versailles (Saturday)",
    a: "Take RER C towards 'Versailles Château Rive Gauche' (the closest station, ~10-min walk to the palace). ~45 min from central Paris. Buy a ticket to Versailles specifically — a standard metro ticket won't cover the zone. Leave a big time buffer for summer security queues.",
  },
  {
    q: "Plugs & power",
    a: "France uses Type E plugs, 230V. UK devices need a UK→EU adapter (bring two). Most phone/laptop chargers handle 230V automatically — check the label says 100-240V.",
  },
  {
    q: "Etiquette",
    a: "Always open with 'Bonjour' before asking anything — it's the golden rule and unlocks much friendlier service. Say 'Bonsoir' in the evening. A quiet 'Pardon' to pass, and 'Au revoir, merci' on the way out. Speaking a little French, however clumsy, is warmly received.",
  },
  {
    q: "Safety & pickpockets",
    a: "Paris is safe but pickpockets work the tourist crush — Eiffel, Louvre, metro line 1, Gare du Nord. Keep bags zipped and in front, ignore 'petition' and 'gold ring' scammers, and be alert on crowded platforms.",
  },
  {
    q: "August in Paris",
    a: "It'll be warm (often 25-32°C) and many locals are away, so some smaller shops/restaurants close for les vacances — check opening hours the day before. Upside: the city is calmer and the light is beautiful. Carry water and sun cream.",
  },
];

export const phrases: { fr: string; en: string }[] = [
  { fr: "Bonjour / Bonsoir", en: "Hello / Good evening" },
  { fr: "S'il vous plaît", en: "Please" },
  { fr: "Merci (beaucoup)", en: "Thank you (very much)" },
  { fr: "Au revoir", en: "Goodbye" },
  { fr: "Pardon / Excusez-moi", en: "Sorry / Excuse me" },
  { fr: "Parlez-vous anglais ?", en: "Do you speak English?" },
  { fr: "L'addition, s'il vous plaît", en: "The bill, please" },
  { fr: "Une table pour deux", en: "A table for two" },
  { fr: "Deux pho, s'il vous plaît", en: "Two pho, please" },
  { fr: "C'est délicieux !", en: "It's delicious!" },
  { fr: "Je t'aime", en: "I love you 💕" },
  { fr: "Où sont les toilettes ?", en: "Where are the toilets?" },
];

export const packing: { group: string; items: string[] }[] = [
  {
    group: "Documents",
    items: [
      "Passports",
      "Eurostar tickets (Apple/Google Wallet)",
      "Versailles timed ticket (Sat 13:30)",
      "Hotel booking confirmation",
      "Travel insurance / EHIC-GHIC",
      "Two bank cards",
    ],
  },
  {
    group: "Tech",
    items: [
      "Phones + chargers",
      "UK→EU plug adapters (×2)",
      "Power bank",
      "Headphones",
    ],
  },
  {
    group: "Summer clothes",
    items: [
      "Comfortable walking shoes (lots of steps!)",
      "One smart outfit each for a nice dinner",
      "Light layers for cooler evenings",
      "Sunglasses & sun cream",
      "Small day bag (zips shut)",
      "Reusable water bottle",
    ],
  },
  {
    group: "Little extras",
    items: [
      "A book for the Eurostar",
      "Blister plasters",
      "Foldable tote for Marais shopping",
      "Umbrella / light rain layer (just in case)",
    ],
  },
];

export const travelLegs = [
  {
    id: "out",
    dir: "Outbound",
    date: "Thu 6 Aug 2026",
    train: "Eurostar",
    from: "London St Pancras Int'l",
    to: "Paris Gare du Nord",
    depart: "20:01",
    arrive: "23:19",
    note: "Train 9054 · arrive at St Pancras ~75 min before for check-in & security. Coach 13.",
    maps: gmaps("London St Pancras International"),
  },
  {
    id: "ret",
    dir: "Return",
    date: "Sun 9 Aug 2026",
    train: "Eurostar 9063",
    from: "Paris Gare du Nord",
    to: "London St Pancras Int'l",
    depart: "21:12",
    arrive: "22:30",
    note: "Train 9063 · be at Gare du Nord by 20:42 — ticket gates close 30 min before departure. Coach 11.",
    maps: gmaps("Gare du Nord Paris"),
  },
];

export const airportInfo = [
  {
    id: "gdn",
    name: "Gare du Nord ↔ hotel",
    detail:
      "Your Eurostar station. The hotel is ~1.5km away: a 10-min taxi (~€12-15), or metro line 4/5, or a 20-min walk. Taxi rank is on Rue de Dunkerque.",
    maps: gmaps("Gare du Nord Paris"),
  },
  {
    id: "cdg",
    name: "From CDG airport (if you ever fly)",
    detail:
      "Charles de Gaulle → central Paris: RER B (~35 min, ~€11.80) to Gare du Nord (your line), or the Roissybus to Opéra, or a fixed-price taxi (~€56 to the Right Bank).",
    maps: gmaps("Paris Charles de Gaulle Airport"),
  },
  {
    id: "orly",
    name: "From Orly airport",
    detail:
      "Orly → central Paris: the new Metro line 14 direct (~€10.30), the OrlyBus to Denfert-Rochereau, or a fixed-price taxi (~€44 to the Right Bank).",
    maps: gmaps("Paris Orly Airport"),
  },
];
