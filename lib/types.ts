export type Category =
  | "landmark"
  | "museum"
  | "romantic"
  | "park"
  | "view"
  | "neighbourhood"
  | "food"
  | "cafe"
  | "bakery"
  | "shop"
  | "bar";

export interface Spot {
  id: string;
  name: string;
  category: Category;
  arr: string; // arrondissement, e.g. "10th"
  lat: number;
  lng: number;
  blurb: string;
  photo: string | null;
  tip?: string;
}

export type FoodTier = "fine" | "bistro" | "cafe" | "patisserie";
export type Meal = "breakfast" | "lunch" | "dinner" | "drinks" | "sweet";

export interface FoodPlace {
  id: string;
  name: string;
  tier: FoodTier;
  meals: Meal[];
  area: string;
  blurb: string;
  price: string;
  maps: string;
  youtube?: string;
  booking?: string;
  michelin?: string; // e.g. "One Star", "Bib Gourmand", "Selected"
  michelinUrl?: string;
}

export interface MichelinPlace {
  id: string;
  name: string;
  distinction: "star1" | "star2" | "bib" | "selected";
  cuisine: string;
  area: string;
  walk: string;
  blurb: string;
  maps: string;
  michelinUrl: string;
}

export interface RouteStop {
  id: string;
  name: string;
  kind: "poi" | "cafe" | "shop" | "market" | "food";
  blurb: string;
  maps: string;
}

export interface PhoPlace {
  id: string;
  name: string;
  rank: number;
  address: string;
  blurb: string;
  maps: string;
}

export interface Neighbourhood {
  id: string;
  name: string;
  arr: string;
  side: string;
  photo: string | null;
  why: string;
  doThis: string[];
  maps: string;
  routeEmbed?: string; // Google Maps walking-route embed URL
  routeNote?: string; // one-line description of the walk
}

export interface DayPlan {
  id: string;
  date: string;
  label: string;
  title: string;
  summary: string;
  items: {
    time: string;
    title: string;
    detail: string;
    lat?: number;
    lng?: number;
    maps?: string;
    photoId?: string; // gallery key for a venue carousel
  }[];
}

export interface FaqItem {
  q: string;
  a: string;
}
