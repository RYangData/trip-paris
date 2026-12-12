---
name: Les Toits
idea: Paris seen from a top-floor window. Limestone paper, bordeaux ink, the grey of zinc roofs, and one frosted pane over a photograph of Montmartre rooftops.
fonts:
  display: Bodoni Moda (variable, opsz 6-96, weights 400-900, roman and italic). SIL OFL 1.1, Google Fonts, self-hosted by next/font.
  text: Figtree (variable, weights 300-900). SIL OFL 1.1, Google Fonts, self-hosted by next/font.
  why: Bodoni is the Paris of mastheads and shop fascias; its hairlines suit a few large words. Figtree is a plain, friendly sans that stays readable in long lists of places.
  note: font-synthesis is off. Bodoni Moda is used at 500 and 600 only, and its real italic for one hero line. Figtree is used at 400, 500 and 600 and never in italic (the italic is not loaded, so it is never faked).
colours:
  paper: "#f4f1ec  page background"
  paper-deep: "#ebe6de  image placeholders, the active row in a list"
  card: "#fffdfa  the one card surface"
  line: "#ddd5ca  hairlines and card borders"
  ink: "#2a2528  headings and body (13.4:1 on paper, 14.8:1 on card)"
  ink-soft: "#554c50  secondary text (7.4:1 on paper, 8.2:1 on card)"
  wine: "#6d2236  doing: primary button, active chip, links, active nav (9.6:1 on paper; card text on wine 10.7:1)"
  wine-deep: "#521827  primary button hover"
  roof: "#3a545e  knowing: labels, times, focus ring (7.1:1 on paper, 7.9:1 on card)"
  brass: "#6a4c1c  stars only: favourites, Michelin distinction (7.0:1 on paper)"
type:
  display: Bodoni Moda 500, clamp(2.75rem, 8.5vw, 6.25rem), line-height 0.98, tracking -0.02em
  h1: Bodoni Moda 500, clamp(2rem, 4.4vw, 3.25rem), line-height 1.05, tracking -0.015em
  h2: Bodoni Moda 600, 1.5rem, line-height 1.2
  h3: Figtree 600, 1.0625rem, line-height 1.35
  body: Figtree 400, 1rem, line-height 1.6
  caption: Figtree 500, 0.875rem, line-height 1.45 (also every button, chip and link)
  label: Figtree 600, 0.75rem, uppercase, tracking 0.14em
shape:
  radius: 16px for the card, map frames, menus and the glass pane; 999px for buttons and chips; 8px for photographs inside a card
  card: "#fffdfa, 1px line border, 20px padding, no shadow. Photographs bleed to its top edge."
  glass: paper at 82%, blur 18px, saturate 1.3, 1px inner highlight, two-layer shadow. Menus and the palette use 94%.
motion:
  ease: cubic-bezier(0.22, 1, 0.36, 1)
  ui: 160-200 ms
  reveal: sections and cards rise 22px once as they scroll into view
  reduced: all animation and transitions off, everything visible
---

# Les Toits

The companion guide for Tessie and Richard's Paris trip, 6–9 August 2026. Same places, plans, tickets and lists as before; the blush gradients, drifting petals, emoji icons, pill-and-shadow cards and the Fraunces/Inter pairing (Fraunces now belongs to the hub page) are gone.

## What makes it this app

1. A photograph of zinc rooftops in Montmartre behind the opening, with the trip's title on one frosted pane.
2. Bodoni Moda for a handful of large words and for times and seat numbers; everything else in Figtree.
3. Two colours with jobs: bordeaux for things you press, zinc grey for things you read. Brass appears only on stars.
4. Maps in muted tones so the bordeaux pins lead.

## Rules

- Seven text styles (`.t-display` to `.t-label` in `app/globals.css`). Nothing else, and nothing under 12px.
- One card (`.card`). Lists inside a card are rows divided by hairlines, not smaller cards. Emphasis comes from type and spacing.
- Glass only over the photograph, or as the nav, its menus and the search palette. Text on glass is ink (9.6:1 at worst over the darkest part of the photograph); the only exception is the large italic hero line in wine.
- Navigation: three groups (Plan, Ideas, Logistics) and Search. A top bar with menus from 768px up; a four-tab bar with a sheet per group on a phone.
- Search (⌘K or Ctrl+K) finds sections, places on the map and itinerary days. It is built from the same data files as the page.
- The hero button's hover text ("26 stops, 4 days") is counted from `lib/itinerary.ts`.
- Icons come from `components/Icon.tsx`: one 24-unit grid, 1.6 stroke, round caps. Emoji stay only where they are content (map pin symbols and Richard's own copy in `lib/`).
- Outbound links go through `components/ExtLink.tsx` (`rel="noopener noreferrer"`).

## Hidden for privacy

Personal values (booking reference, ticket numbers, seats, QR codes, ticket PDFs) are not in the source or the build. Text values show as a dotted bar (`components/Hidden.tsx`, `.hidden-value`) with an accessible "hidden for privacy" label; QR codes and documents show a dashed "hidden for privacy" line. Originals are not in this repository.

## Never

- Gradients, glows, drifting petals, a second card style, coloured badges for emphasis.
- Emoji as interface icons.
- Hotlinked photographs for anything new. New images live in `public/img`.
- Invented numbers, places or copy.

## Credits and licences

| What | Source | Licence |
|---|---|---|
| `public/img/rooftops-1920.jpg`, `rooftops-960.jpg` | "Toits de Montmartre" by FreCha, commons.wikimedia.org/wiki/File:Toits_de_Montmartre.jpg (resized) | CC BY-SA 4.0, credited in the page footer |
| Bodoni Moda, Figtree | Google Fonts | SIL OFL 1.1 |
| Map tiles | tile.openstreetmap.org | © OpenStreetMap contributors (ODbL), credited on each map |

Place photographs are loaded from upload.wikimedia.org (`scripts/photos.json`, `scripts/spot-photos.json`); each file page on Wikimedia Commons states its licence. The deployed app also showed venue photographs downloaded from Google Maps listings; their licences were not recorded, so they are not in this repository and the food cards render without a gallery here.
