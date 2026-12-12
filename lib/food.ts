import type { FoodPlace, FoodTier, Meal } from "./types";

const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const food: FoodPlace[] = [
  // FINE / MICHELIN-ish — for the nice dinner
  {
    id: "septime",
    name: "Septime",
    tier: "fine",
    meals: ["dinner"],
    area: "11th · Charonne",
    price: "€€€€ · tasting menu",
    blurb:
      "One Michelin star, endlessly on the World's 50 Best list. Modern, seasonal, relaxed. Books ~3 weeks ahead — try now for Saturday.",
    maps: gmaps("Septime restaurant Paris"),
    youtube: yt("Septime Paris restaurant"),
    booking: "https://www.septime-charonne.fr/",
  },
  {
    id: "clamato",
    name: "Clamato",
    tier: "fine",
    meals: ["dinner", "lunch"],
    area: "11th · Charonne",
    price: "€€€ · seafood, no booking",
    blurb:
      "Septime's walk-in seafood little sister. Oysters and small plates, natural wine. Arrive early, put your name down.",
    maps: gmaps("Clamato Paris"),
    youtube: yt("Clamato Paris seafood"),
  },
  {
    id: "verjus",
    name: "Verjus",
    tier: "fine",
    meals: ["dinner"],
    area: "1st · near Palais Royal",
    price: "€€€€ · tasting menu",
    blurb:
      "Intimate tasting-menu spot tucked behind the Palais Royal. A special-occasion dinner that isn't stuffy.",
    maps: gmaps("Verjus restaurant Paris"),
    booking: "https://verjusparis.com/",
  },
  // BISTRO
  {
    id: "bouillon",
    name: "Bouillon Chartier",
    tier: "bistro",
    meals: ["lunch", "dinner"],
    area: "9th · Grands Boulevards",
    price: "€ · classic, cheap, buzzy",
    blurb:
      "A 1896 belle-époque canteen 8 min from your hotel. French classics at gentle prices, no booking, shared tables. An experience.",
    maps: gmaps("Bouillon Chartier Grands Boulevards"),
    youtube: yt("Bouillon Chartier Paris"),
  },
  {
    id: "chezjanou",
    name: "Chez Janou",
    tier: "bistro",
    meals: ["lunch", "dinner"],
    area: "3rd · Marais",
    price: "€€ · Provençal bistro",
    blurb:
      "Bustling Provençal corner bistro near Place des Vosges — famous for the help-yourself chocolate mousse. Great Marais lunch.",
    maps: gmaps("Chez Janou Paris"),
    youtube: yt("Chez Janou Paris chocolate mousse"),
  },
  {
    id: "bistrotpaul",
    name: "Le Bistrot Paul Bert",
    tier: "bistro",
    meals: ["lunch", "dinner"],
    area: "11th · Faubourg",
    price: "€€€ · quintessential bistro",
    blurb:
      "The bistro everyone means when they say 'a proper Paris bistro' — steak-frites, blackboard menu, soufflé. Book ahead.",
    maps: gmaps("Le Bistrot Paul Bert Paris"),
    youtube: yt("Bistrot Paul Bert Paris"),
  },
  {
    id: "pinklunch",
    name: "Chez Prune / Marché St-Quentin",
    tier: "bistro",
    meals: ["lunch"],
    area: "10th · near the hotel",
    price: "€€ · quick lunch",
    blurb:
      "An easy work-day lunch close to base: Chez Prune's canal-side terrace for a salad & croque, or the covered Marché Saint-Quentin for a fast, tasty plate. Back at your laptop in no time.",
    maps: gmaps("Marché Saint-Quentin Paris 10"),
  },
  {
    id: "septime-cave",
    name: "Septime La Cave",
    tier: "bistro",
    meals: ["drinks", "dinner"],
    area: "11th · Charonne",
    price: "€€ · natural wine bar",
    blurb:
      "The dreamy little natural-wine bar from the Septime family — snug, candlelit, charcuterie & cheese with a glass of something lovely. A perfect romantic Friday-night start.",
    maps: gmaps("Septime La Cave Paris"),
    youtube: yt("Septime La Cave Paris wine bar"),
  },
  {
    id: "chezlami",
    name: "Chez l'Ami Jean",
    tier: "bistro",
    meals: ["dinner"],
    area: "7th · near Eiffel",
    price: "€€€ · Basque bistro",
    blurb:
      "Rowdy, generous Basque cooking — pair it with an Eiffel evening. The rice pudding is legendary.",
    maps: gmaps("Chez l'Ami Jean Paris"),
  },
  // CAFÉ
  {
    id: "holybelly",
    name: "Holybelly 5",
    tier: "cafe",
    meals: ["breakfast", "lunch"],
    area: "10th · Rue Lucien Sampaix",
    price: "€€ · brunch icon",
    blurb:
      "The 10th's famous all-day breakfast — fluffy pancakes with bacon & maple, great eggs and proper coffee. ~10 min from the hotel; perfect fuel before you log on Friday.",
    maps: gmaps("Holybelly 5 Rue Lucien Sampaix Paris"),
    youtube: yt("Holybelly Paris breakfast"),
  },
  {
    id: "bulot",
    name: "Café Bonne Nouvelle / local corner café",
    tier: "cafe",
    meals: ["breakfast", "drinks"],
    area: "10th · by the hotel",
    price: "€ · classic café",
    blurb:
      "For a quick Parisian start right by l'Echiquier — a croissant, an espresso or a tartine standing at the zinc. The everyday-Paris breakfast.",
    maps: gmaps("café Rue de l'Échiquier Paris 10"),
  },
  {
    id: "carettemarais",
    name: "Carette (Place des Vosges)",
    tier: "cafe",
    meals: ["breakfast", "lunch", "sweet"],
    area: "3rd · Place des Vosges",
    price: "€€ · grand café",
    blurb:
      "Elegant café under the arcades of Place des Vosges — hot chocolate, macarons, a perfect Marais pause on Friday.",
    maps: gmaps("Carette Place des Vosges Paris"),
  },
  {
    id: "cafedeflore",
    name: "Café de Flore",
    tier: "cafe",
    meals: ["breakfast", "drinks"],
    area: "6th · Saint-Germain",
    price: "€€€ · iconic terrace",
    blurb:
      "The literary café of Sartre & de Beauvoir. Overpriced and you go anyway — for the terrace and the people-watching.",
    maps: gmaps("Café de Flore Paris"),
  },
  {
    id: "tenbelles",
    name: "Ten Belles",
    tier: "cafe",
    meals: ["breakfast", "drinks"],
    area: "10th · Canal Saint-Martin",
    price: "€€ · specialty coffee",
    blurb:
      "Excellent flat whites by the Canal Saint-Martin, a short walk from your hotel. Great Sunday-morning start.",
    maps: gmaps("Ten Belles Paris canal"),
  },
  {
    id: "lependu",
    name: "Le Verre Volé",
    tier: "cafe",
    meals: ["dinner", "drinks"],
    area: "10th · Canal Saint-Martin",
    price: "€€€ · wine bar + bistro",
    blurb:
      "★ Friday-night pick. A cult natural-wine bar-bistro right on the canal, 10 min from the hotel — hundreds of bottles, a short blackboard of brilliant small plates. Cosy, buzzy, no club energy. Book ahead.",
    maps: gmaps("Le Verre Volé Paris"),
    youtube: yt("Le Verre Volé Paris wine bar"),
  },
  {
    id: "cravan",
    name: "Cravan",
    tier: "cafe",
    meals: ["drinks"],
    area: "6th / 16th · cocktail bar",
    price: "€€€ · cocktails",
    blurb:
      "★ For a nightcap. An elegant, art-deco Parisian cocktail bar — impeccable drinks, no thumping dancefloor. The grown-up, romantic end to a night out.",
    maps: gmaps("Cravan cocktail bar Paris"),
    youtube: yt("Cravan Paris cocktail bar"),
  },
  {
    id: "littleredoor",
    name: "Little Red Door",
    tier: "cafe",
    meals: ["drinks"],
    area: "3rd · Marais (World's 50 Best Bars)",
    price: "€€€ · cocktails",
    blurb:
      "One of the World's 50 Best Bars, on the Marais edge ~15 min away. Inventive, beautiful cocktails in an intimate low-lit room. Seated, sophisticated — never a club.",
    maps: gmaps("Little Red Door bar Paris"),
    youtube: yt("Little Red Door Paris cocktail bar"),
  },
  // PATISSERIE / SWEET / STREET
  {
    id: "cedric",
    name: "Cédric Grolet Opéra",
    tier: "patisserie",
    meals: ["sweet", "breakfast"],
    area: "9th · Opéra",
    price: "€€€ · pastry art",
    blurb:
      "The world's most famous pastry chef — hyper-real fruit sculptures. Queue early. Basically next door to you.",
    maps: gmaps("Cédric Grolet Opéra Paris"),
    youtube: yt("Cédric Grolet fruit pastry"),
  },
  {
    id: "dupaindesidees",
    name: "Du Pain et des Idées",
    tier: "patisserie",
    meals: ["breakfast", "sweet"],
    area: "10th · Canal Saint-Martin",
    price: "€ · bakery",
    blurb:
      "A gorgeous historic bakery near the canal — the escargot pistachio-chocolate and the pain des amis are famous. Closed weekends.",
    maps: gmaps("Du Pain et des Idées Paris"),
    youtube: yt("Du Pain et des Idées Paris"),
  },
  {
    id: "pierreherme",
    name: "Pierre Hermé",
    tier: "patisserie",
    meals: ["sweet"],
    area: "Multiple · 6th & Marais",
    price: "€€ · macarons",
    blurb:
      "The Picasso of macarons. Ispahan (rose-lychee-raspberry) is the one. Perfect edible gift to take home.",
    maps: gmaps("Pierre Hermé Paris"),
  },
  {
    id: "lasmalt",
    name: "L'As du Fallafel",
    tier: "patisserie",
    meals: ["lunch"],
    area: "4th · Marais",
    price: "€ · street food",
    blurb:
      "The Marais falafel institution on Rue des Rosiers — the takeaway queue moves fast. Perfect Friday shopping-day lunch.",
    maps: gmaps("L'As du Fallafel Paris"),
    youtube: yt("L'As du Fallafel Paris"),
  },
];

export const tierLabels: Record<FoodTier, string> = {
  fine: "Fine dining",
  bistro: "Bistros",
  cafe: "Cafés",
  patisserie: "Patisserie & street",
};

export const mealLabels: Record<Meal, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  drinks: "Coffee & drinks",
  sweet: "Something sweet",
};
