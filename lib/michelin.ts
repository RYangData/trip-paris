import type { MichelinPlace } from "./types";

const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
// Michelin's own site blocks deep-linking by slug reliably, but its search
// endpoint always resolves to the restaurant's guide page.
const mg = (q: string) =>
  `https://guide.michelin.com/en/search?q=${encodeURIComponent(q)}`;

// Michelin Guide restaurants in & right around your district (10th),
// including the neighbouring 2nd/9th — all a short walk from l'Echiquier Opéra.
export const michelin: MichelinPlace[] = [
  {
    id: "eels",
    name: "Eels",
    distinction: "star1",
    cuisine: "Modern / creative — the eel signature",
    area: "10th · Rue Saint-Marthe side",
    walk: "~15 min",
    blurb:
      "One Michelin Star in your own arrondissement. Chef Adrien Ferrand's precise, produce-driven modern cooking — the smoked-eel dishes are the calling card.",
    maps: gmaps("Eels restaurant Paris 10"),
    michelinUrl: mg("Eels Paris"),
  },
  {
    id: "abri",
    name: "Abri",
    distinction: "bib",
    cuisine: "Modern bistro",
    area: "10th · Rue du Faubourg-Poissonnière",
    walk: "~8 min",
    blurb:
      "A Bib Gourmand favourite — a tiny, much-loved bistro doing a brilliant-value set menu. Book well ahead; it's one of the 10th's darlings.",
    maps: gmaps("Abri restaurant Paris 10"),
    michelinUrl: mg("Abri Paris"),
  },
  {
    id: "richer",
    name: "Le Richer",
    distinction: "selected",
    cuisine: "Modern bistro, no-booking",
    area: "9th/10th border · Rue Richer",
    walk: "~7 min",
    blurb:
      "In the Michelin selection — the walk-in sister to Louis. Sharp, seasonal small plates and natural wine, no reservations. Great value near the hotel.",
    maps: gmaps("Le Richer Paris"),
    michelinUrl: mg("Le Richer Paris"),
  },
  {
    id: "louis",
    name: "Louis",
    distinction: "star1",
    cuisine: "Gastronomic tasting menu",
    area: "9th · Rue de la Victoire",
    walk: "~12 min",
    blurb:
      "One Michelin Star — an intimate, elegant tasting-menu room from the Le Richer team. A refined special-occasion dinner a short walk south.",
    maps: gmaps("Louis restaurant Paris 9"),
    michelinUrl: mg("Louis Paris"),
  },
  {
    id: "fleur",
    name: "La Fleur de Pavé (nearby)",
    distinction: "star1",
    cuisine: "Modern French, vegetable-forward",
    area: "2nd · Rue du Louvre",
    walk: "~18 min",
    blurb:
      "One Star in the neighbouring 2nd — chef Sylvain Sendra's vivid, vegetable-led cooking. Worth the short hop for a memorable meal.",
    maps: gmaps("La Fleur de Pavé Paris"),
    michelinUrl: mg("La Fleur de Pave Paris"),
  },
  {
    id: "fief",
    name: "FIEF",
    distinction: "star1",
    cuisine: "Seasonal French (Fait Ici En France)",
    area: "11th · Rue de la Folie-Méricourt",
    walk: "~20 min",
    blurb:
      "One Star nearby in the 11th — chef Victor Mercier's all-French-produce tasting menu, playful and deeply seasonal. A short taxi/metro for something special.",
    maps: gmaps("FIEF restaurant Paris 11"),
    michelinUrl: mg("FIEF Paris"),
  },
];

export const distinctionMeta: Record<
  MichelinPlace["distinction"],
  { label: string; badge: string }
> = {
  star2: { label: "Two Stars", badge: "★★" },
  star1: { label: "One Star", badge: "★" },
  bib: { label: "Bib Gourmand", badge: "🍽" },
  selected: { label: "Michelin Selected", badge: "◆" },
};

export const michelinGuideDistrictUrl = mg("restaurants Paris 10e arrondissement");
