import foodPhotos from "../scripts/food-photos.json";

const raw = foodPhotos as Record<string, string[]>;

// Some venues appear under different ids in the food guide / shopping walk /
// map vs. the photo folder. Alias those ids to the folder that holds the photos.
const alias: Record<string, string> = {
  // food guide → folders
  bistrotpaul: "paulbert",
  "septime-cave": "septimecave",
  pinklunch: "chezprune",
  lependu: "verrevole",
  cedric: "grolet",
  lasmalt: "asfallafel",
  // shopping-walk stops → folders
  ruerosiers: "asfallafel",
  coach: "bhv", // Coach has a counter inside BHV Marais
  vosges: "placevosges",
};

export function gallery(id: string): string[] {
  const key = alias[id] ?? id;
  return raw[key] ?? raw[id] ?? [];
}
