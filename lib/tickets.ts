export interface Ticket {
  leg: "Outbound" | "Return";
  date: string;
  from: string;
  to: string;
  depart: string;
  arrive: string;
  train: string;
  coach: string;
  // Personal values are not kept in this file (hidden for privacy); the page
  // shows them as deliberately hidden. Originals are in /_private, not deployed.
  qr: string | null; // not included in the public repo
}

export interface Traveller {
  id: string;
  name: string;
  emoji: string;
  tickets: Ticket[];
}

export const travellers: Traveller[] = [
  {
    id: "richard",
    name: "Richard",
    emoji: "🧑",
    tickets: [
      {
        leg: "Outbound",
        date: "Thu 6 Aug 2026",
        from: "London St Pancras Int'l",
        to: "Paris Gare du Nord",
        depart: "20:01",
        arrive: "23:19",
        train: "9054",
        coach: "",
        qr: null,
      },
      {
        leg: "Return",
        date: "Sun 9 Aug 2026",
        from: "Paris Gare du Nord",
        to: "London St Pancras Int'l",
        depart: "21:12",
        arrive: "22:30",
        train: "9063",
        coach: "",
        qr: null,
      },
    ],
  },
  {
    id: "tessie",
    name: "Tessie",
    emoji: "👩",
    tickets: [
      {
        leg: "Outbound",
        date: "Thu 6 Aug 2026",
        from: "London St Pancras Int'l",
        to: "Paris Gare du Nord",
        depart: "20:01",
        arrive: "23:19",
        train: "9054",
        coach: "",
        qr: null,
      },
      {
        leg: "Return",
        date: "Sun 9 Aug 2026",
        from: "Paris Gare du Nord",
        to: "London St Pancras Int'l",
        depart: "21:12",
        arrive: "22:30",
        train: "9063",
        coach: "",
        qr: null,
      },
    ],
  },
];
