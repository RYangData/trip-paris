import type { IconName } from "@/components/Icon";

// The one-page guide's sections, grouped. Used by the nav and the palette.
export const navGroups: {
  name: string;
  icon: IconName;
  links: { id: string; label: string }[];
}[] = [
  {
    name: "Plan",
    icon: "plan",
    links: [
      { id: "map", label: "Map" },
      { id: "itinerary", label: "Itinerary" },
    ],
  },
  {
    name: "Ideas",
    icon: "ideas",
    links: [
      { id: "food", label: "Food" },
      { id: "shopping", label: "Marais walk" },
      { id: "neighbourhoods", label: "Neighbourhoods" },
      { id: "stay", label: "Where to stay" },
      { id: "pho", label: "Pho quest" },
    ],
  },
  {
    name: "Logistics",
    icon: "logistics",
    links: [
      { id: "travel", label: "Travel" },
      { id: "tickets", label: "Tickets" },
      { id: "essentials", label: "Essentials" },
    ],
  },
];

export const navLinks = navGroups.flatMap((g) =>
  g.links.map((l) => ({ ...l, group: g.name }))
);

// Small cross-component messages (palette → map / itinerary / nav).
export const EVT = {
  palette: "paris:palette",
  spot: "paris:spot",
  favs: "paris:favs",
  day: "paris:day",
} as const;

export function send(name: string, detail?: string) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}
