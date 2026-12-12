# Paris Trip Companion — build brief

Build a small, personal **Paris holiday companion web app**, modelled on a prior Croatia trip app. Deploy it to its own **new Vercel project/link** (do NOT touch any existing project).

## Stack (known-good, reuse exactly)
- **Next.js (App Router) + React + TypeScript + Tailwind**, deployed to Vercel via the CLI.
- `package.json` should use `"next": "latest"` (Vercel blocks CVE'd versions).
- Deploy: `npx vercel deploy --prod --yes` (already logged in as `ryangdata`; no token needed). First deploy links a **new** project — name it `paris-boo` or similar, NOT an existing one. Verify the aliased URL is fresh.
- Client-only maps: **Leaflet** + **CARTO Voyager** tiles (free, no key), loaded via a `"use client"` dynamic import with `ssr:false`.
- Motion: **motion** (Framer Motion) for tasteful scroll reveals + transitions; respect `prefers-reduced-motion`.

## Aesthetic
A pretty, romantic Paris theme — think soft Parisian palette (cream, blush/rose, muted blue, gold accent), an elegant serif (Fraunces/Playfair-style) + clean sans, subtle background atmosphere. Keep it bright and charming, not dark. Match implementation quality to the vision.

## Core features (mirror the Croatia app)
1. **Hero** — trip title, dates, a warm personal welcome message.
2. **Interactive map** of must-see Paris spots (Eiffel Tower, Louvre, Notre-Dame, Sacré-Cœur/Montmartre, Musée d'Orsay, Arc de Triomphe, Seine, Latin Quarter, etc.) with:
   - real hand-verified coordinates + Wikimedia Commons photos in pin popups,
   - a scrollable list beside the map synced to the map (click list → flyTo pin + open popup; click pin → scroll list),
   - "Open in Google Maps" links on pins AND cards,
   - category filter + a ⭐ favourites filter (localStorage), visited ✓ toggle,
   - "show my location" checkbox that plots a live dot WITHOUT changing zoom.
3. **Day-by-day itinerary** with a day switcher, per-day map with numbered route + image tooltips.
4. **Food guide** — tiered (Michelin → bistro → café → patisserie/street), filter by meal, with Google Maps + YouTube links.
5. **A "near our accommodation" tab** once an area is chosen.
6. **FAQ** (currency=EUR, tipping, metro/Navigo, plugs, etiquette, useful French phrases) and a **packing list** (checkable, localStorage).
7. **Travel section** — flights/train legs, how to get from airport (CDG/Orly) into the city, Google Maps links on airports/stations.

## Data source for photos/coords
Wikimedia Commons REST summary API (needs a `User-Agent` header; rate-limit ~1–2s between calls). Use real embeddable thumbnail widths (odd widths like 1600/1024 often 404; prefer 1280/960/500).

## Durable storage (if adding any shared logging later)
Use **Vercel Blob** (durable), NOT jsonblob (it silently expires). Create a private blob store via `npx vercel blob create-store <name> --access private --yes`, read with `get(path,{access:'private'})`, write with `put(path, body, {access:'private', allowOverwrite:true, addRandomSuffix:false})`.

## Gotchas learned the hard way
- Always run build/deploy from the project root; a stray `cd` persists and breaks builds ("next: command not found" / "no app directory").
- `ssr:false` dynamic import must live inside a `"use client"` wrapper, not a Server Component.
- Verify deploys: `curl -s -o /dev/null -w "%{http_code}" <alias>` and screenshot in a browser (map/motion render client-side so won't show in curl'd HTML).

## First questions to ask the user
Before building, ask: (1) trip dates & who's going, (2) which arrondissement/area you're staying in (or hotel), (3) any must-do spots or bookings already made, (4) any theme preference (romantic / art-focused / foodie / first-timer highlights).

Then scaffold, build section by section, and deploy to a fresh link.
