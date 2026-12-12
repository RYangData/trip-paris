const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export interface ArrPick {
  arr: string;
  name: string;
  blurb: string;
  highlights: string[];
  note?: string;
  maps: string;
}

export interface ArrTier {
  tier: string;
  label: string;
  accent: string; // tailwind bg class for the badge
  picks: ArrPick[];
}

// A traveller's tier-ranking of the best arrondissements to stay in.
export const arrTiers: ArrTier[] = [
  {
    tier: "S",
    label: "The absolute best",
    accent: "bg-gold text-white",
    picks: [
      {
        arr: "4th",
        name: "Le Marais & Île de la Cité",
        blurb:
          "The top pick — the historic heart of Paris, home to Notre-Dame and the buzzing Marais. Aim to stay within a 15-min walk of here.",
        highlights: [
          "Notre-Dame & the Île de la Cité",
          "The Marais: galleries, boutiques, falafel",
          "Superb walkability, history & safe streets",
          "Right by the river",
        ],
        maps: gmaps("Le Marais Paris 4th arrondissement"),
      },
    ],
  },
  {
    tier: "A",
    label: "Highly recommended",
    accent: "bg-rose-deep text-white",
    picks: [
      {
        arr: "1st",
        name: "Louvre & Palais-Royal",
        blurb:
          "Unavoidable for first-timers — the dead-centre of Paris, wrapped around the Louvre and the Tuileries.",
        highlights: [
          "The Louvre",
          "Palais-Royal gardens & arcades",
          "Jardin des Tuileries",
        ],
        maps: gmaps("Palais-Royal Paris 1st arrondissement"),
      },
      {
        arr: "5th",
        name: "The Latin Quarter",
        blurb:
          "A vibrant student quarter with a lively, affordable buzz and layers of history.",
        highlights: [
          "Affordable international eats",
          "The Panthéon",
          "Roman ruins (Arènes de Lutèce)",
        ],
        maps: gmaps("Latin Quarter Paris 5th arrondissement"),
      },
      {
        arr: "6th",
        name: "Saint-Germain-des-Prés",
        blurb:
          "The classic Left Bank favourite — elegant, romantic and endlessly strollable.",
        highlights: [
          "The gorgeous Luxembourg Gardens",
          "Lovely boutiques & independent cinemas",
          "Fantastic literary cafés",
        ],
        maps: gmaps("Saint-Germain-des-Prés Paris 6th arrondissement"),
      },
      {
        arr: "18th",
        name: "Montmartre",
        blurb:
          "Home to the Sacré-Cœur and Montmartre's charming hilltop lanes, with sweeping views over the city.",
        highlights: [
          "Sacré-Cœur basilica",
          "Charming cobbled streets & cafés",
          "Sweeping views of Paris",
        ],
        note: "Watch out for pickpockets near the main tourist corridors.",
        maps: gmaps("Montmartre Paris 18th arrondissement"),
      },
    ],
  },
];
