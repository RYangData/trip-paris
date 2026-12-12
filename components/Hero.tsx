"use client";

import { motion, useReducedMotion } from "motion/react";
import { itinerary } from "@/lib/itinerary";
import { Icon } from "./Icon";

// Real numbers from the itinerary data, shown on the button's hover.
const days = itinerary.length;
const stops = itinerary.reduce((n, d) => n + d.items.length, 0);

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden px-4 pb-6 pt-40 sm:px-6 sm:pb-12 md:min-h-[calc(100svh-var(--nav-h))] md:items-center md:pt-12"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/rooftops-1920.jpg"
        srcSet="/img/rooftops-960.jpg 960w, /img/rooftops-1920.jpg 1920w"
        sizes="100vw"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />

      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass max-w-3xl rounded-2xl p-6 sm:p-10"
        >
          <p className="t-label text-ink">
            6 — 9 August 2026 · Paris, France
          </p>

          <h1 className="t-display mt-4 text-ink">
            Tessie &amp; Richard&apos;s
            <span className="block italic text-wine">Paris Trip</span>
          </h1>

          <p className="t-body mt-6 max-w-xl text-ink">
            Three nights of cobbled walks, golden-hour bridges, buttery pastries
            and one very grand palace — our little home in the 10th and the whole
            city to explore. August 2026.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#itinerary" className="btn btn-primary cta">
              <span className="cta-labels">
                <span className="cta-do">Our four days</span>
                <span className="cta-win" aria-hidden>
                  {stops} stops, {days} days
                </span>
              </span>
              <Icon name="arrow" className="cta-arrow" />
            </a>
            <a href="#map" className="btn btn-quiet">
              Explore the map
            </a>
          </div>

          <ul className="t-caption mt-8 flex flex-col gap-x-5 gap-y-1 border-t border-ink/15 pt-5 text-ink sm:flex-row sm:flex-wrap">
            <li>l&apos;Echiquier Opéra · 10th arr.</li>
            <li>Versailles · Saturday</li>
            <li>Eurostar in &amp; out</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
