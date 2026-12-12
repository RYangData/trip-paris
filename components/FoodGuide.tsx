"use client";

import { useMemo, useState } from "react";
import { food, mealLabels, tierLabels } from "@/lib/food";
import {
  michelin,
  distinctionMeta,
  michelinGuideDistrictUrl,
} from "@/lib/michelin";
import type { FoodTier, Meal } from "@/lib/types";
import { Reveal } from "./Reveal";
import { Carousel } from "./Carousel";
import { ExtLink } from "./ExtLink";
import { gallery } from "@/lib/galleries";

const tiers = Object.keys(tierLabels) as FoodTier[];
const meals = Object.keys(mealLabels) as Meal[];

export function FoodGuide() {
  const [mode, setMode] = useState<"explore" | "michelin">("explore");

  return (
    <div>
      {/* mode toggle */}
      <div role="group" aria-label="Guide" className="mb-4 flex gap-2">
        <button
          onClick={() => setMode("explore")}
          aria-pressed={mode === "explore"}
          className="chip"
        >
          Explore
        </button>
        <button
          onClick={() => setMode("michelin")}
          aria-pressed={mode === "michelin"}
          className="chip"
        >
          ★ Michelin
        </button>
      </div>

      {mode === "explore" ? <ExploreGuide /> : <MichelinGuide />}
    </div>
  );
}

function MichelinGuide() {
  return (
    <div>
      <Reveal>
        <div className="mb-8 max-w-2xl">
          <p className="t-body text-ink-soft">
            Michelin Guide restaurants in &amp; around our district — the 10th,
            plus the neighbouring 2nd, 9th &amp; 11th, all a short walk or hop
            from the hotel. Each links straight to its Michelin Guide page.
          </p>
          <ExtLink href={michelinGuideDistrictUrl}>
            Open the Michelin Guide for the 10th
          </ExtLink>
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {michelin.map((m, i) => {
          const d = distinctionMeta[m.distinction];
          const imgs = gallery(m.id);
          return (
            <Reveal key={m.id} delay={i * 0.04}>
              <article className="card flex h-full flex-col">
                {imgs.length > 0 && (
                  <Carousel images={imgs} alt={m.name} className="h-44 w-full" />
                )}
                <div className="card-pad flex flex-1 flex-col">
                  <p className="t-label text-brass">{d.label}</p>
                  <h3 className="t-h3 mt-1.5 text-ink">{m.name}</h3>
                  <p className="t-caption text-ink-soft">{m.cuisine}</p>
                  <p className="t-caption mt-3 flex-1 text-ink-soft">
                    {m.blurb}
                  </p>
                  <p className="t-caption mt-3 text-ink">
                    {m.area} · {m.walk} walk
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-5">
                    <ExtLink href={m.michelinUrl}>Michelin Guide</ExtLink>
                    <ExtLink href={m.maps}>Maps</ExtLink>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <p className="t-caption mt-6 text-ink-soft">
        Distinctions reflect the Michelin Guide; always confirm on the linked
        page as guide selections update through the year.
      </p>
    </div>
  );
}

function ExploreGuide() {
  const [meal, setMeal] = useState<Meal | "all">("all");

  const shown = useMemo(
    () =>
      meal === "all" ? food : food.filter((f) => f.meals.includes(meal)),
    [meal]
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filter by meal"
        className="mb-10 flex flex-wrap gap-2"
      >
        <button
          onClick={() => setMeal("all")}
          aria-pressed={meal === "all"}
          className="chip"
        >
          Everything
        </button>
        {meals.map((m) => (
          <button
            key={m}
            onClick={() => setMeal(m)}
            aria-pressed={meal === m}
            className="chip"
          >
            {mealLabels[m]}
          </button>
        ))}
      </div>

      <div className="space-y-12">
        {tiers.map((tier) => {
          const items = shown.filter((f) => f.tier === tier);
          if (!items.length) return null;
          return (
            <div key={tier}>
              <h3 className="t-h2 mb-5 text-ink">{tierLabels[tier]}</h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((f, i) => {
                  const imgs = gallery(f.id);
                  return (
                    <Reveal key={f.id} delay={i * 0.04}>
                      <article className="card flex h-full flex-col">
                        {imgs.length > 0 && (
                          <Carousel
                            images={imgs}
                            alt={f.name}
                            className="h-44 w-full"
                          />
                        )}
                        <div className="card-pad flex flex-1 flex-col">
                          <p className="t-label text-roof">{f.area}</p>
                          <h4 className="t-h3 mt-1.5 text-ink">{f.name}</h4>
                          <p className="t-caption mt-2 flex-1 text-ink-soft">
                            {f.blurb}
                          </p>
                          <p className="t-caption mt-3 text-ink">{f.price}</p>
                          <div className="mt-2 flex flex-wrap gap-x-5">
                            <ExtLink href={f.maps}>Maps</ExtLink>
                            {f.youtube && (
                              <ExtLink href={f.youtube}>YouTube</ExtLink>
                            )}
                            {f.booking && (
                              <ExtLink href={f.booking}>Book</ExtLink>
                            )}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
