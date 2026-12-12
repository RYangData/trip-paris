import type { DayPlan } from "./types";

const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const itinerary: DayPlan[] = [
  {
    id: "thu",
    date: "Thu 6 Aug",
    label: "Arrival night",
    title: "Eurostar in — settle into the 10th",
    summary:
      "Land at Gare du Nord at 23:19 and it's a short hop to the hotel. Keep tonight easy: drop the bags, grab a late bite or a nightcap near Opéra.",
    items: [
      {
        time: "23:19",
        title: "Arrive Gare du Nord",
        detail:
          "Off the Eurostar. It's ~10 min by taxi or a 20-min walk to l'Echiquier Opéra. Taxis queue on Rue de Dunkerque.",
        lat: 48.8809,
        lng: 2.3553,
        maps: gmaps("Gare du Nord Paris"),
      },
      {
        time: "23:50",
        title: "Check in — l'Echiquier Opéra MGallery",
        detail:
          "Home for 3 nights, 10th arrondissement. Drop everything and breathe.",
        lat: 48.8721,
        lng: 2.348,
        maps: gmaps("l'Echiquier Opéra Hotel Paris MGallery"),
      },
      {
        time: "00:15",
        title: "Late nightcap (optional)",
        detail:
          "If you're still up, the Grands Boulevards nearby have late bars. Or a crêpe on the way home to seal the arrival.",
      },
    ],
  },
  {
    id: "fri",
    date: "Fri 7 Aug",
    label: "Work day → date night",
    title: "London hours by day, a riverside walk to Girafe by night",
    summary:
      "We're on London time working today, so keep the daylight low-key — then the reward: a long romantic evening walk from the hotel down through Rue Montorgueil to the Seine, along the river at golden hour, over a beautiful bridge, and west toward the tower — ending with a late Michelin dinner at Girafe (10:30pm) with the Eiffel Tower right in front of us. 🗼",
    items: [
      {
        time: "08:30",
        title: "Breakfast near the hotel",
        detail:
          "Ease into the work day with coffee & a croissant right by l'Echiquier — or a 10-min stroll to Holybelly 5 for the 10th's famous pancakes if you fancy a treat. (See the Food tab.)",
        lat: 48.8721,
        lng: 2.3486,
        maps: gmaps("café Rue de l'Échiquier Paris 10"),
        photoId: "holybelly",
      },
      {
        time: "09:30",
        title: "Working — London hours",
        detail:
          "Heads down from the hotel (or a nearby café with wifi). London 09:00–17:30 is Paris 10:00–18:30. Line up calls and keep the evening clear.",
        lat: 48.8721,
        lng: 2.348,
        maps: gmaps("l'Echiquier Opéra Hotel Paris MGallery"),
      },
      {
        time: "13:00",
        title: "Quick lunch break",
        detail:
          "Grab something close so you're back at the laptop fast: Chez Prune's terrace or the covered Marché Saint-Quentin, both a few minutes away. (Food tab.)",
        lat: 48.8767,
        lng: 2.3577,
        maps: gmaps("Marché Saint-Quentin Paris 10"),
        photoId: "marchestquentin",
      },
      {
        time: "19:00",
        title: "Set off — down Rue Montorgueil",
        detail:
          "Log off and stroll ~12 min south to Rue Montorgueil — the loveliest market street in central Paris. Oysters, flowers and Stohrer (the 1730 patisserie). Grab an early apéro or a snack; dinner's late tonight.",
        lat: 48.8646,
        lng: 2.3475,
        maps: gmaps("Rue Montorgueil Paris"),
        photoId: "montorgueil",
      },
      {
        time: "19:25",
        title: "Bourse de Commerce — Pinault Collection 🎨",
        detail:
          "Tessie's pick, right on the way. Pause at the beautifully lit round former grain exchange — Tadao Ando's concrete cylinder inside the glass-domed rotunda. Lovely from outside at dusk even if you don't go in; the rooftop café has a view.",
        lat: 48.8626,
        lng: 2.3426,
        maps: gmaps("Bourse de Commerce Pinault Collection Paris"),
      },
      {
        time: "19:40",
        title: "Through the Louvre courtyards to the river",
        detail:
          "Wander down past Les Halles and the Palais-Royal into the Cour Napoléon — the Louvre pyramid glowing as the light drops. Out through the arch to the Seine.",
        lat: 48.8606,
        lng: 2.3376,
        maps: gmaps("Cour Napoléon Louvre Paris"),
      },
      {
        time: "20:10",
        title: "Cross the Pont des Arts",
        detail:
          "The romantic wooden pedestrian bridge — golden-hour views down the river both ways. Linger for a photo, then drop to the lower quays.",
        lat: 48.8583,
        lng: 2.3375,
        maps: gmaps("Pont des Arts Paris"),
      },
      {
        time: "20:30",
        title: "Walk the Right-Bank quays west",
        detail:
          "Follow the river past the Tuileries and Place de la Concorde — the whole city opening up along the water as it turns to dusk.",
        lat: 48.8635,
        lng: 2.3275,
        maps: gmaps("Jardin des Tuileries Seine bank Paris"),
      },
      {
        time: "21:00",
        title: "Pont Alexandre III — the sparkle",
        detail:
          "The most extravagant bridge in Paris: gilded cherubs and lamps, the Invalides dome behind, the Eiffel Tower off to the left catching its first sparkle at 21:00. Peak romance. 💫",
        lat: 48.8638,
        lng: 2.3134,
        maps: gmaps("Pont Alexandre III Paris"),
      },
      {
        time: "21:30",
        title: "Riverside toward the tower (or hop the metro)",
        detail:
          "Keep strolling the bank toward the tower for the full effect — or from Invalides take metro line 9 (Alma–Marceau → Trocadéro) so you arrive relaxed and unhurried. It's ~40 min on foot from here.",
        lat: 48.8617,
        lng: 2.3125,
        maps: gmaps("Esplanade des Invalides Paris"),
      },
      {
        time: "22:30",
        title: "Dinner — Girafe 🗼",
        detail:
          "Your booking. A Michelin-listed 1930s-style seafood spot on the Trocadéro terrace, the Eiffel Tower filling the window head-on — sparkling on the hour. Ask for the terrace. An unforgettable late, romantic dinner to end the day.",
        lat: 48.8624,
        lng: 2.2894,
        maps: gmaps("Girafe restaurant Trocadéro Paris"),
      },
    ],
  },
  {
    id: "sat",
    date: "Sat 8 Aug",
    label: "7th arr. morning → Versailles",
    title: "A morning in the 7th, then the Palace of Versailles (1:30pm)",
    summary:
      "Your château slot is 13:30, so we've got a gorgeous free morning first. The trick: spend it in the 7th arrondissement — Eiffel up close, the Rue Cler market, the Rodin garden — because the RER C to Versailles leaves right there from Champ de Mars–Tour Eiffel. Sightsee, then step straight onto the train. No backtracking. 🌸",
    items: [
      {
        time: "08:45",
        title: "Breakfast on Rue Cler (7th)",
        detail:
          "Start on the prettiest market street in the 7th — a café-crème and a warm croissant among the flower stalls, cheese shops and fruit sellers. Peak charming-Paris morning.",
        lat: 48.8556,
        lng: 2.3045,
        maps: gmaps("Rue Cler Paris"),
      },
      {
        time: "09:45",
        title: "Musée Rodin & gardens",
        detail:
          "A short walk away — one of the loveliest small museums in Paris, with The Thinker and The Kiss in a rose garden. You can buy a garden-only ticket if you just want the sculptures outdoors.",
        lat: 48.8553,
        lng: 2.3157,
        maps: gmaps("Musée Rodin Paris"),
      },
      {
        time: "10:45",
        title: "Eiffel Tower up close · Champ de Mars",
        detail:
          "Stroll to the foot of the Iron Lady and along the Champ de Mars lawns for the morning light — far calmer than the evening crowds.",
        lat: 48.8556,
        lng: 2.2986,
        maps: gmaps("Champ de Mars Paris"),
      },
      {
        time: "11:15",
        title: "🚆 Board RER C — Champ de Mars–Tour Eiffel",
        detail:
          "This is your Versailles departure station (on the map). Take RER C towards 'Versailles Château Rive Gauche' — a direct ~35-40 min ride. Buy a ticket to Versailles specifically (it's outside normal metro zones), and mind the summer security buffer.",
        lat: 48.8559,
        lng: 2.2895,
        maps: gmaps("Champ de Mars Tour Eiffel RER C station Paris"),
      },
      {
        time: "13:30",
        title: "Château entry (your booked slot)",
        detail:
          "Hall of Mirrors, the State Apartments, the King's & Queen's rooms. Have your timed ticket + passport-style ID ready.",
        lat: 48.8049,
        lng: 2.1204,
        maps: gmaps("Palace of Versailles"),
      },
      {
        time: "15:30",
        title: "Gardens & Grand Canal",
        detail:
          "The gardens are the best part in summer. Rent a rowing boat on the Grand Canal or a bike, and see the fountains.",
        lat: 48.8047,
        lng: 2.1155,
        maps: gmaps("Gardens of Versailles Grand Canal"),
      },
      {
        time: "19:30",
        title: "Back to Paris — dinner",
        detail:
          "Return on the RER C. Book somewhere lovely tonight (Food tab) — you'll have earned it.",
        lat: 48.8721,
        lng: 2.348,
        maps: gmaps("l'Echiquier Opéra Hotel Paris MGallery"),
      },
    ],
  },
  {
    id: "sun",
    date: "Sun 9 Aug",
    label: "Last day + Eurostar out",
    title: "One more neighbourhood, then Eurostar 21:12",
    summary:
      "Bags at the hotel, one final Paris morning. Start with Monet's Water Lilies at the Orangerie (loveliest at opening), then pick a local district or the pho pilgrimage — and be at Gare du Nord by 20:02. 🎨",
    items: [
      {
        time: "09:00",
        title: "Musée de l'Orangerie — Monet's Water Lilies",
        detail:
          "Be there for 9am opening to have the two oval Nymphéas rooms almost to yourselves. Small, serene and romantic (~1–1.5 hrs). Closed Tuesdays — a Sunday is perfect. Tip: pair it with the Musée d'Orsay, a 10-min walk across the Seine, for a full art morning.",
        lat: 48.8638,
        lng: 2.3226,
        maps: gmaps("Musée de l'Orangerie Paris"),
      },
      {
        time: "10:30",
        title: "Stroll the Tuileries",
        detail:
          "Wander back east through the Tuileries gardens — green chairs by the fountains, coffee, and the Louvre pyramid at the far end.",
        lat: 48.8635,
        lng: 2.3275,
        maps: gmaps("Jardin des Tuileries Paris"),
      },
      {
        time: "12:30",
        title: "Pick your local adventure",
        detail:
          "Option A: pho pilgrimage to the 13th (Asian quarter). Option B: one of the 5 local arrondissements in the Neighbourhoods tab.",
        lat: 48.8226,
        lng: 2.3607,
        maps: gmaps("Quartier Asiatique Paris 13"),
      },
      {
        time: "18:30",
        title: "Collect bags, head to Gare du Nord",
        detail:
          "Give yourself time. Ticket gates close 30 min before departure — be there by 20:42.",
        lat: 48.8809,
        lng: 2.3553,
        maps: gmaps("Gare du Nord Paris"),
      },
      {
        time: "21:12",
        title: "Eurostar 9063 → London",
        detail:
          "Coach 11, seats 32 & nearby. Arrives St Pancras 22:30. Au revoir, Paris.",
        lat: 48.8809,
        lng: 2.3553,
        maps: gmaps("Gare du Nord Paris Eurostar"),
      },
    ],
  },
];
