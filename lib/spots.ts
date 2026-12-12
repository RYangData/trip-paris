import type { Spot } from "./types";
import photos from "../scripts/photos.json";
import { researchedSpots } from "./researchedSpots";
import foodPhotos from "../scripts/food-photos.json";

const galleries = foodPhotos as Record<string, string[]>;

const P = photos as Record<string, { photo: string | null; extract: string }>;
const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Hand-verified coordinates (lat, lng) for Paris must-sees + everything
// mentioned across the app (food, cafés, shops, bars, pho, neighbourhoods).
export const spots: Spot[] = [
  // ── Icons & sights ──
  {
    id: "eiffel",
    name: "Eiffel Tower",
    category: "landmark",
    arr: "7th",
    lat: 48.8584,
    lng: 2.2945,
    blurb:
      "The iron lady. Go at dusk to catch the golden hour, then wait for the sparkle show that runs 5 minutes on the hour after dark.",
    photo: P.eiffel.photo,
    tip: "Trocadéro across the river is the classic photo spot — arrive before sunset.",
  },
  {
    id: "trocadero",
    name: "Trocadéro (Eiffel viewpoint)",
    category: "view",
    arr: "16th",
    lat: 48.8619,
    lng: 2.2886,
    blurb:
      "The postcard view of the Eiffel Tower. Fountains, wide terraces and the best sunset framing in the city.",
    photo: P.eiffel.photo,
    tip: "Come early morning for a near-empty tower shot.",
  },

  // ── Eiffel-view dining (Michelin-listed) ──
  {
    id: "julesverne",
    name: "Le Jules Verne",
    category: "food",
    arr: "7th",
    lat: 48.8582,
    lng: 2.2945,
    blurb:
      "🗼 ★ 1 Michelin Star — inside the Tower itself, on the 2nd floor. Sweeping, elevated panoramas over Paris with your dinner. The ultimate Eiffel-view splurge.",
    photo: null,
    tip: "Book far ahead; ask for a window table. Private lift from the south pillar.",
  },
  {
    id: "oiseaublanc",
    name: "L'Oiseau Blanc",
    category: "food",
    arr: "16th",
    lat: 48.8698,
    lng: 2.2925,
    blurb:
      "🗼 ★★ 2 Michelin Stars — rooftop of The Peninsula Paris. Aviation-themed fine dining with high, head-on tower views. Request the terrace.",
    photo: null,
  },
  {
    id: "toutparis",
    name: "Le Tout-Paris",
    category: "food",
    arr: "1st",
    lat: 48.8586,
    lng: 2.3406,
    blurb:
      "🗼 ★ 1 Michelin Star — 7th-floor contemporary brasserie at Cheval Blanc Paris with a big terrace over the Seine toward the tower.",
    photo: null,
  },
  {
    id: "lesombres",
    name: "Les Ombres",
    category: "food",
    arr: "7th",
    lat: 48.8614,
    lng: 2.2977,
    blurb:
      "🗼 Michelin-listed — glass-roof rooftop of the Musée du Quai Branly, right at the base of the tower for dramatic, front-row views.",
    photo: null,
  },
  {
    id: "girafe",
    name: "Girafe",
    category: "food",
    arr: "16th",
    lat: 48.8624,
    lng: 2.2894,
    blurb:
      "🗼 Michelin-listed — a 1930s-style seafood spot at the Cité de l'Architecture with a Trocadéro terrace facing the tower head-on.",
    photo: null,
    tip: "The terrace is the whole point — request it when booking.",
  },
  {
    id: "cafedelhomme",
    name: "Café de l'Homme",
    category: "food",
    arr: "16th",
    lat: 48.8626,
    lng: 2.2884,
    blurb:
      "🗼 Michelin-listed — on the Trocadéro plaza terrace, with the classic unobstructed, symmetrical postcard view across the gardens.",
    photo: null,
  },
  {
    id: "monsieurbleu",
    name: "Monsieur Bleu",
    category: "food",
    arr: "16th",
    lat: 48.8642,
    lng: 2.2965,
    blurb:
      "🗼 Michelin-listed — inside the Palais de Tokyo, with a spacious Seine-side terrace looking across to the tower. Chic riverbank elegance.",
    photo: null,
  },
  {
    id: "chezfrancis",
    name: "Chez Francis",
    category: "food",
    arr: "8th",
    lat: 48.8646,
    lng: 2.3009,
    blurb:
      "🗼 Michelin-listed — a traditional brasserie on Place de l'Alma with a straight line-of-sight down the avenue to the tower. Classic French fare.",
    photo: null,
  },
  {
    id: "langosteria",
    name: "Langosteria Paris",
    category: "food",
    arr: "1st",
    lat: 48.8586,
    lng: 2.3406,
    blurb:
      "🗼 Michelin-listed — high-end Italian seafood on the 7th floor of Cheval Blanc Paris, sharing the same panoramic rooftop skyline.",
    photo: null,
  },
  {
    id: "ducassesurseine",
    name: "Ducasse sur Seine",
    category: "food",
    arr: "16th",
    lat: 48.8646,
    lng: 2.2872,
    blurb:
      "🗼 Michelin-listed — Alain Ducasse's all-electric dinner cruiser that glides silently past the illuminated tower. Boards near Pont de l'Alma.",
    photo: null,
    tip: "Time a sailing around dusk to catch the on-the-hour sparkle from the water.",
  },
  {
    id: "louvre",
    name: "Louvre Museum",
    category: "museum",
    arr: "1st",
    lat: 48.8606,
    lng: 2.3376,
    blurb:
      "The world's most-visited museum. The glass pyramid courtyard is free to wander and glorious at night.",
    photo: P.louvre.photo,
    tip: "Book a timed slot online. Even if you skip inside, the Cour Napoléon lit up after dark is a must.",
  },
  {
    id: "orsay",
    name: "Musée d'Orsay",
    category: "museum",
    arr: "7th",
    lat: 48.86,
    lng: 2.3266,
    blurb:
      "Impressionist heaven in a beaux-arts former railway station — Monet, Van Gogh, Renoir, Degas. Smaller and lovelier than the Louvre.",
    photo: P.orsay.photo,
    tip: "The giant golden station clock on the 5th floor is the photo everyone wants.",
  },
  {
    id: "boursedecommerce",
    name: "Bourse de Commerce — Pinault Collection",
    category: "museum",
    arr: "1st",
    lat: 48.8626,
    lng: 2.3426,
    blurb:
      "★ Tessie's pick. François Pinault's contemporary-art museum inside a beautifully restored round former grain exchange, reimagined by Tadao Ando — a concrete cylinder dropped inside the historic glass-domed rotunda. Bold, striking and very of-the-moment.",
    photo:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Bourse_Commerce_-_Paris_I_%28FR75%29_-_2021-06-05_-_1.jpg/1280px-Bourse_Commerce_-_Paris_I_%28FR75%29_-_2021-06-05_-_1.jpg",
    tip: "Right by Les Halles, a short walk from the Louvre. Closed Tuesdays; the rooftop café has a lovely view.",
  },
  {
    id: "orangerie",
    name: "Musée de l'Orangerie",
    category: "museum",
    arr: "1st",
    lat: 48.8638,
    lng: 2.3226,
    blurb:
      "Monet's eight vast Water Lilies wrapped around two oval rooms — serene, immersive and gloriously romantic. A small, calm museum at the Tuileries' west corner.",
    photo: P.orangerie.photo,
    tip: "Go right at 9am opening to have the Nymphéas rooms almost to yourselves. Closed Tuesdays.",
  },
  {
    id: "notredame",
    name: "Notre-Dame de Paris",
    category: "landmark",
    arr: "4th",
    lat: 48.853,
    lng: 2.3499,
    blurb:
      "The great Gothic cathedral on the Île de la Cité, reopened after its restoration. Free to enter; the façade is breathtaking.",
    photo: P.notredame.photo,
    tip: "Walk around the back for the flying buttresses and the little garden.",
  },
  {
    id: "saintechapelle",
    name: "Sainte-Chapelle",
    category: "landmark",
    arr: "1st",
    lat: 48.8554,
    lng: 2.345,
    blurb:
      "A jewel-box chapel with 15m stained-glass walls that glow like a kaleidoscope on a sunny afternoon.",
    photo: P.saintechapelle.photo,
    tip: "Go on a bright day, early afternoon, for the best light through the glass.",
  },
  {
    id: "sacrecoeur",
    name: "Sacré-Cœur",
    category: "view",
    arr: "18th",
    lat: 48.8867,
    lng: 2.3431,
    blurb:
      "The white basilica crowning Montmartre with the widest free view over Paris. Steps out front fill with people at sunset.",
    photo: P.sacrecoeur.photo,
    tip: "Take the funicular up if the stairs feel like too much in the heat.",
  },
  {
    id: "montmartre",
    name: "Montmartre village",
    category: "romantic",
    arr: "18th",
    lat: 48.8865,
    lng: 2.3387,
    blurb:
      "Cobbled lanes, artists on Place du Tertre, ivy-clad cafés and the vineyard. The most romantic wander in Paris.",
    photo: P.montmartre.photo,
    tip: "Lose the crowds on Rue de l'Abreuvoir and around the pink café La Maison Rose.",
  },
  {
    id: "arc",
    name: "Arc de Triomphe",
    category: "landmark",
    arr: "8th",
    lat: 48.8738,
    lng: 2.295,
    blurb:
      "Napoleon's triumphal arch at the top of the Champs-Élysées. Climb the 284 steps for a star-shaped view of twelve avenues.",
    photo: P.arc.photo,
    tip: "Use the pedestrian tunnel — do NOT try to cross the roundabout.",
  },
  {
    id: "champs",
    name: "Champs-Élysées",
    category: "landmark",
    arr: "8th",
    lat: 48.8698,
    lng: 2.3079,
    blurb:
      "The grand avenue of cafés, flagship stores and cinemas running from the Arc down to Concorde.",
    photo: P.champs.photo,
  },
  {
    id: "pontalexandre",
    name: "Pont Alexandre III",
    category: "romantic",
    arr: "8th",
    lat: 48.8638,
    lng: 2.3134,
    blurb:
      "The most extravagant bridge in Paris — gilded cherubs, lamps and nymphs, with the Invalides dome behind. Peak romance.",
    photo: P.pontalexandre.photo,
    tip: "Golden hour here is unreal. Steps down to the quay for a riverside moment.",
  },
  {
    id: "tuileries",
    name: "Jardin des Tuileries",
    category: "park",
    arr: "1st",
    lat: 48.8635,
    lng: 2.3275,
    blurb:
      "Formal gardens between the Louvre and Concorde. Green metal chairs by the fountains are made for an afternoon pause.",
    photo: P.tuileries.photo,
    tip: "A summer funfair usually runs along the Rue de Rivoli side in August.",
  },
  {
    id: "luxembourg",
    name: "Jardin du Luxembourg",
    category: "park",
    arr: "6th",
    lat: 48.8462,
    lng: 2.3372,
    blurb:
      "Parisians' favourite garden — sailboats on the pond, tree-lined alleys, the Medici fountain. Grab a chair and do nothing.",
    photo: P.luxembourg.photo,
    tip: "The hidden Medici Fountain on the east side is the most romantic corner.",
  },
  {
    id: "opera",
    name: "Palais Garnier (Opéra)",
    category: "landmark",
    arr: "9th",
    lat: 48.8719,
    lng: 2.3316,
    blurb:
      "The opulent opera house that inspired Phantom — grand staircase, Chagall ceiling, gold everywhere. It's a 6-minute walk from your hotel.",
    photo: P.opera.photo,
    tip: "You can tour the interior by day; the grand foyer rivals Versailles.",
  },
  {
    id: "placevosges",
    name: "Place des Vosges",
    category: "romantic",
    arr: "4th",
    lat: 48.8556,
    lng: 2.3655,
    blurb:
      "The oldest square in Paris and the elegant heart of Le Marais — symmetrical red-brick arcades around a leafy garden.",
    photo: P.placevosges.photo,
    tip: "Victor Hugo's house is on the square (free) and the arcades hide galleries and cafés.",
  },
  {
    id: "latin",
    name: "Latin Quarter",
    category: "neighbourhood",
    arr: "5th",
    lat: 48.8499,
    lng: 2.3469,
    blurb:
      "Student Paris around the Sorbonne — Shakespeare & Company bookshop, tiny bistros, the Panthéon and medieval lanes.",
    photo: P.latin.photo,
  },
  {
    id: "pantheon",
    name: "Panthéon",
    category: "landmark",
    arr: "5th",
    lat: 48.8462,
    lng: 2.3464,
    blurb:
      "Neoclassical mausoleum of France's greats — Voltaire, Curie, Hugo — with a Foucault pendulum and a colonnade rooftop view.",
    photo: P.pantheon.photo,
  },
  {
    id: "seine",
    name: "Seine riverbanks",
    category: "romantic",
    arr: "Central",
    lat: 48.8566,
    lng: 2.3405,
    blurb:
      "The UNESCO-listed quays. Walk the lower banks, sit with a bottle of wine, or take an evening Bateaux cruise.",
    photo: P.seine.photo,
    tip: "The stretch from Pont Neuf to Pont Alexandre III at dusk is pure magic.",
  },

  // ── 10th — our home turf ──
  {
    id: "canalstmartin",
    name: "Canal Saint-Martin",
    category: "neighbourhood",
    arr: "10th",
    lat: 48.8709,
    lng: 2.3658,
    blurb:
      "Iron footbridges, leafy quays and young Parisians picnicking with wine at dusk. Amélie was filmed here. A 10-min stroll from the hotel.",
    photo: P.canalstmartin.photo,
    tip: "Loveliest on a quiet Sunday afternoon — bring a bottle and a blanket.",
  },
  {
    id: "portestdenis",
    name: "Porte Saint-Denis",
    category: "landmark",
    arr: "10th",
    lat: 48.8695,
    lng: 2.3524,
    blurb:
      "A 1672 triumphal arch — a mini Arc de Triomphe — marking the old edge of the city, surrounded by lively café streets.",
    photo: null,
  },
  {
    id: "holybelly",
    name: "Holybelly 5",
    category: "cafe",
    arr: "10th",
    lat: 48.8716,
    lng: 2.3585,
    blurb:
      "The 10th's cult all-day breakfast — fluffy pancakes with bacon & maple, great eggs, proper coffee. Perfect work-day fuel.",
    photo: null,
    tip: "Go early or expect a queue at weekends.",
  },
  {
    id: "dupaindesidees",
    name: "Du Pain et des Idées",
    category: "cafe",
    arr: "10th",
    lat: 48.8698,
    lng: 2.3626,
    blurb:
      "A gorgeous historic bakery near the canal — the pistachio-chocolate escargot and pain des amis are famous. Closed weekends.",
    photo: null,
  },
  {
    id: "tenbelles",
    name: "Ten Belles",
    category: "cafe",
    arr: "10th",
    lat: 48.8706,
    lng: 2.3639,
    blurb:
      "Excellent flat whites by the Canal Saint-Martin — a lovely slow-Sunday-morning start, minutes from the hotel.",
    photo: null,
  },
  {
    id: "chezprune",
    name: "Chez Prune",
    category: "cafe",
    arr: "10th",
    lat: 48.8712,
    lng: 2.3646,
    blurb:
      "The quintessential canal-side café terrace — a salad, a croque, a glass of wine and the whole 10th drifting by.",
    photo: null,
  },
  {
    id: "verrevole",
    name: "Le Verre Volé",
    category: "bar",
    arr: "10th",
    lat: 48.8709,
    lng: 2.3652,
    blurb:
      "★ Cult natural-wine bar-bistro right on the canal — a wall of bottles and a short blackboard of brilliant plates. Cosy date-night pick. Book ahead.",
    photo: null,
  },
  {
    id: "marchestquentin",
    name: "Marché Saint-Quentin",
    category: "food",
    arr: "10th",
    lat: 48.8767,
    lng: 2.3577,
    blurb:
      "A grand covered market near the hotel — oysters, cheese, fresh plates and a quick, tasty work-day lunch.",
    photo: null,
  },
  {
    id: "eels",
    name: "Eels",
    category: "food",
    arr: "10th",
    lat: 48.872,
    lng: 2.3505,
    blurb:
      "★ One Michelin Star in your own arrondissement — chef Adrien Ferrand's precise modern cooking, the smoked-eel dishes his signature.",
    photo: null,
  },
  {
    id: "abri",
    name: "Abri",
    category: "food",
    arr: "10th",
    lat: 48.8768,
    lng: 2.3496,
    blurb:
      "A Bib Gourmand darling — a tiny bistro with a brilliant-value set menu. Book well ahead.",
    photo: null,
  },
  {
    id: "richer",
    name: "Le Richer",
    category: "food",
    arr: "10th",
    lat: 48.873,
    lng: 2.3466,
    blurb:
      "Michelin-selected, no-booking modern bistro — sharp seasonal plates and natural wine, great value near the hotel.",
    photo: null,
  },
  {
    id: "bouillon",
    name: "Bouillon Chartier",
    category: "food",
    arr: "9th",
    lat: 48.8719,
    lng: 2.343,
    blurb:
      "An 1896 belle-époque canteen 8 min from the hotel — French classics at gentle prices, shared tables, no booking. An experience.",
    photo: null,
  },
  {
    id: "grolet",
    name: "Cédric Grolet Opéra",
    category: "cafe",
    arr: "9th",
    lat: 48.8708,
    lng: 2.3319,
    blurb:
      "The world's most famous pastry chef — hyper-real fruit sculptures. Queue early; it's basically next door to you.",
    photo: null,
  },

  // ── 11th — bistros, wine & bars ──
  {
    id: "septime",
    name: "Septime",
    category: "food",
    arr: "11th",
    lat: 48.8531,
    lng: 2.3826,
    blurb:
      "★ One Michelin Star and a World's-50-Best regular — modern, seasonal, relaxed. Books ~3 weeks ahead.",
    photo: null,
  },
  {
    id: "clamato",
    name: "Clamato",
    category: "food",
    arr: "11th",
    lat: 48.853,
    lng: 2.383,
    blurb:
      "Septime's walk-in seafood little sister — oysters, small plates and natural wine. Arrive early and put your name down.",
    photo: null,
  },
  {
    id: "paulbert",
    name: "Le Bistrot Paul Bert",
    category: "food",
    arr: "11th",
    lat: 48.8527,
    lng: 2.3852,
    blurb:
      "The quintessential Paris bistro — steak-frites, blackboard menu, soufflé. Book ahead.",
    photo: null,
  },
  {
    id: "fief",
    name: "FIEF",
    category: "food",
    arr: "11th",
    lat: 48.8646,
    lng: 2.3746,
    blurb:
      "★ One Michelin Star — chef Victor Mercier's playful all-French-produce tasting menu.",
    photo: null,
  },
  {
    id: "septimecave",
    name: "Septime La Cave",
    category: "bar",
    arr: "11th",
    lat: 48.8539,
    lng: 2.381,
    blurb:
      "The dreamy little natural-wine bar from the Septime family — snug, candlelit, charcuterie & a glass of something lovely.",
    photo: null,
  },
  {
    id: "bastille",
    name: "Place de la Bastille",
    category: "landmark",
    arr: "11th",
    lat: 48.8531,
    lng: 2.3692,
    blurb:
      "The revolutionary square where the prison once stood — a lively hub between the Marais, the 11th and the Bassin de l'Arsenal.",
    photo: P.bastille.photo,
  },

  // ── 4th — Le Marais ──
  {
    id: "hoteldeville",
    name: "Hôtel de Ville",
    category: "landmark",
    arr: "4th",
    lat: 48.8565,
    lng: 2.3524,
    blurb:
      "Paris's grand City Hall — a neo-Renaissance showpiece with a big open square, the gateway into the Marais.",
    photo: null,
  },
  {
    id: "ruerosiers",
    name: "Rue des Rosiers",
    category: "food",
    arr: "4th",
    lat: 48.8571,
    lng: 2.3599,
    blurb:
      "The historic Jewish-quarter lane — falafel, delis and the prettiest boutique-lined cobbles in the Marais.",
    photo: null,
  },
  {
    id: "asfallafel",
    name: "L'As du Fallafel",
    category: "food",
    arr: "4th",
    lat: 48.8573,
    lng: 2.3593,
    blurb:
      "The Marais falafel institution on Rue des Rosiers — the takeaway queue moves fast. Perfect shopping-day lunch.",
    photo: null,
  },
  {
    id: "bhv",
    name: "BHV Marais",
    category: "shop",
    arr: "4th",
    lat: 48.8573,
    lng: 2.3527,
    blurb:
      "The grand Marais department store opposite Hôtel de Ville — fashion, homeware, a rooftop view. Coach has a counter here.",
    photo: null,
  },
  {
    id: "vieilledutemple",
    name: "Rue Vieille du Temple",
    category: "shop",
    arr: "4th",
    lat: 48.858,
    lng: 2.3615,
    blurb:
      "The Marais's best browsing street — indie fashion, candles, concept stores and wine bars. Wander with no plan.",
    photo: null,
  },
  {
    id: "carette",
    name: "Carette (Place des Vosges)",
    category: "cafe",
    arr: "4th",
    lat: 48.8552,
    lng: 2.366,
    blurb:
      "Elegant café under the arcades of Place des Vosges — hot chocolate, macarons, a perfect Marais pause.",
    photo: null,
  },
  {
    id: "chezjanou",
    name: "Chez Janou",
    category: "food",
    arr: "3rd",
    lat: 48.8565,
    lng: 2.3665,
    blurb:
      "Bustling Provençal corner bistro near Place des Vosges — famous for the help-yourself chocolate mousse.",
    photo: null,
  },
  {
    id: "polene",
    name: "Polène — flagship",
    category: "shop",
    arr: "2nd",
    lat: 48.8641,
    lng: 2.3487,
    blurb:
      "★ Your target. Polène's sculptural leather bags — try the Numéro Un & Béri at the flagship on the Marais fringe.",
    photo: null,
  },
  {
    id: "merci",
    name: "Merci concept store",
    category: "shop",
    arr: "3rd",
    lat: 48.8615,
    lng: 2.3672,
    blurb:
      "The iconic red-car concept store — fashion, homeware and a lovely café. A must-browse even if you only look.",
    photo: null,
  },
  {
    id: "montorgueil",
    name: "Rue Montorgueil",
    category: "food",
    arr: "2nd",
    lat: 48.8646,
    lng: 2.3475,
    blurb:
      "The loveliest market street in central Paris — oysters, cheese, flowers and Stohrer, the oldest patisserie (1730). Buzzy day and night.",
    photo: null,
  },

  // ── 5th — Latin Quarter ──
  {
    id: "shakespeare",
    name: "Shakespeare & Company",
    category: "shop",
    arr: "5th",
    lat: 48.8526,
    lng: 2.3471,
    blurb:
      "The famous English-language bookshop facing Notre-Dame — creaky floors, a reading room and a literary history. Romantic browsing.",
    photo: null,
  },
  {
    id: "mouffetard",
    name: "Rue Mouffetard",
    category: "food",
    arr: "5th",
    lat: 48.842,
    lng: 2.3496,
    blurb:
      "One of Paris's oldest market streets — a sloping cobbled lane of cheese, wine, crêpes and cheerful bistros.",
    photo: null,
  },
  {
    id: "areneslutece",
    name: "Arènes de Lutèce",
    category: "landmark",
    arr: "5th",
    lat: 48.8452,
    lng: 2.3529,
    blurb:
      "A hidden 1st-century Roman amphitheatre tucked behind the streets — free, peaceful and almost secret.",
    photo: null,
  },

  // ── 6th ──
  {
    id: "cafedeflore",
    name: "Café de Flore",
    category: "cafe",
    arr: "6th",
    lat: 48.8542,
    lng: 2.3327,
    blurb:
      "The literary café of Sartre & de Beauvoir in Saint-Germain — overpriced and you go anyway, for the terrace and the people-watching.",
    photo: null,
  },

  // ── 13th — Little Vietnam ──
  {
    id: "quartierasiatique",
    name: "Quartier Asiatique (Little Vietnam)",
    category: "neighbourhood",
    arr: "13th",
    lat: 48.8226,
    lng: 2.3607,
    blurb:
      "Paris's Chinatown around Av de Choisy & the Olympiades — the best pho in the city and a totally different, local Paris.",
    photo: P.quartierasiatique.photo,
  },
  {
    id: "pho14",
    name: "Pho 14",
    category: "food",
    arr: "13th",
    lat: 48.8258,
    lng: 2.3618,
    blurb:
      "The legend — always a queue out the door for huge, deeply savoury bowls. The benchmark bowl of pho in Paris.",
    photo: null,
  },
  {
    id: "lebambou",
    name: "Le Bambou",
    category: "food",
    arr: "13th",
    lat: 48.8236,
    lng: 2.3627,
    blurb:
      "A Chinatown institution — tiny, packed, brisk, and consistently excellent pho and bún. Expect to share a table.",
    photo: null,
  },
  {
    id: "butteauxcailles",
    name: "Butte-aux-Cailles",
    category: "neighbourhood",
    arr: "13th",
    lat: 48.8277,
    lng: 2.3497,
    blurb:
      "A secret cobbled village on a hill — ivy, street art and rowdy wine bars, with almost no tourists. Pair with the pho quarter.",
    photo: P.butteauxcailles.photo,
  },

  // ── Local gems (other arrondissements) ──
  {
    id: "belleville",
    name: "Belleville & Ménilmontant",
    category: "neighbourhood",
    arr: "20th",
    lat: 48.8722,
    lng: 2.3843,
    blurb:
      "Multicultural and artsy — the best street art in Paris, a second Chinatown, and a hilltop park view rivalling Sacré-Cœur.",
    photo: P.belleville.photo,
  },
  {
    id: "batignolles",
    name: "Les Batignolles",
    category: "neighbourhood",
    arr: "17th",
    lat: 48.8877,
    lng: 2.3199,
    blurb:
      "The 'village' the media set live in — a leafy square, an organic market and a big new park. A small town inside Paris.",
    photo: P.batignolles.photo,
  },
  {
    id: "butteschaumont",
    name: "Parc des Buttes-Chaumont",
    category: "park",
    arr: "19th",
    lat: 48.8809,
    lng: 2.3826,
    blurb:
      "A wild, hilly park with cliffs, a waterfall, a suspended bridge and a temple on a crag. Bring a picnic and a blanket.",
    photo: P.butteschaumont.photo,
  },
];

// Hand-curated highlights + the 20-arrondissement researched set.
export const allSpots: Spot[] = [...spots, ...researchedSpots];

export const spotsWithMaps = allSpots.map((s) => {
  const gallery = galleries[s.id] ?? [];
  return {
    ...s,
    // if we self-hosted a photo gallery, use it (and its first frame as photo)
    gallery,
    photo: gallery[0] ?? s.photo,
    maps: gmaps(`${s.name} Paris`),
  };
});

export type SpotWithMaps = (typeof spotsWithMaps)[number];

export const categoryLabels: Record<Spot["category"], string> = {
  landmark: "Landmarks",
  museum: "Museums",
  romantic: "Romantic",
  park: "Parks",
  view: "Views",
  neighbourhood: "Quarters",
  food: "Food",
  cafe: "Cafés",
  bakery: "Bakeries",
  shop: "Shops",
  bar: "Bars",
};

// Arrondissements present, ordered numerically then "Central".
export const arrondissements = Array.from(
  new Set(allSpots.map((s) => s.arr))
).sort((a, b) => {
  const na = parseInt(a, 10);
  const nb = parseInt(b, 10);
  if (isNaN(na)) return 1;
  if (isNaN(nb)) return -1;
  return na - nb;
});
