# Paris trip companion

A small web app for a four-day Paris trip for two (6 to 9 August 2026): a map of places worth seeing, a day-by-day plan, a food guide and the practical bits (getting there, money, plugs, packing). It was built for one real trip and is used on a phone while walking around. It is a personal side project, not a product.

The app was built with coding agents working from a written build brief (`BRIEF.md`) and a design spec (`DESIGN.md`), with the owner reviewing every step in a browser.

Live: https://paris-boo.vercel.app (Vercel project `paris-boo`)

## Features

- **Interactive map** of about 150 places across the 20 arrondissements, with Wikimedia Commons photos in the pin pop-ups, a list beside the map that stays in sync with it (click a card to fly to its pin; click a pin to scroll to its card), category filters, favourites and "visited" ticks saved in `localStorage`, and a "show my location" option that plots a live dot without moving the map.
- **Day-by-day itinerary** with a day switcher and a per-day map of the numbered route.
- **Food guide** in tiers (Michelin, bistro, café, patisserie, street food) with a meal filter and Google Maps and YouTube links, plus a pho crawl around the 13th.
- **Neighbourhood guides**, a Marais shopping walk and a few hidden corners.
- **Travel**: Eurostar legs and getting from the station to the hotel. Booking references, ticket numbers, coaches, seats and QR codes are hidden in the source, not just blurred on screen.
- **Essentials**: an FAQ (currency, tipping, metro, plugs, phrases) and a checkable packing list.
- A **Cmd/Ctrl+K command palette** to jump to any section or place.

## Stack

Next.js (App Router), React 19, TypeScript, Tailwind CSS 4, Leaflet with OpenStreetMap tiles, and `motion` for scroll reveals (respects `prefers-reduced-motion`). No backend: the place data lives in `lib/*.ts`, and per-device state is in `localStorage`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

No environment variables or API keys are needed. The scripts in `scripts/*.mjs` were used once to fetch Wikimedia photo URLs and geocode places. The app only imports their JSON output.

## How it works

- **Data as code.** Every place, dish and day is a typed object in `lib/`. The map, the list, the itinerary and the command palette all read the same records, so one edit updates every view.
- **The map is client-only.** Leaflet needs `window`, so it is loaded through a `"use client"` wrapper with `dynamic(..., { ssr: false })`.
- **Hidden means not in the source.** Private values are replaced in the data and rendered with a "hidden for privacy" component (`components/Hidden.tsx`), so nothing private is in the page source or the build.

## Known limits

- The content was written for one trip and one hotel. Times, prices and opening hours were checked in summer 2026 and will go stale.
- The deployed app also showed venue photo galleries downloaded from Google Maps listings. They have no recorded licence, so they are not in this repository, and the food cards here show no gallery.
- There are no automated tests.

## Credits

See `CREDITS.md`. Code is MIT-licensed (`LICENSE`). Photographs keep their own licences.
