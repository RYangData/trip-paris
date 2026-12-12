import { Nav } from "@/components/Nav";
import { CommandPalette } from "@/components/CommandPalette";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { MapExplorer } from "@/components/map/MapExplorer";
import { Itinerary } from "@/components/Itinerary";
import { ShoppingWalk } from "@/components/ShoppingWalk";
import { FoodGuide } from "@/components/FoodGuide";
import { Neighbourhoods } from "@/components/Neighbourhoods";
import { ArrTiers } from "@/components/ArrTiers";
import { PhoQuest } from "@/components/PhoQuest";
import { Travel } from "@/components/Travel";
import { Tickets } from "@/components/Tickets";
import { Essentials } from "@/components/Essentials";

export default function Home() {
  return (
    <>
      <Nav />
      <CommandPalette />
      <main id="main" className="flex-1">
        <Hero />

        {/* ── Plan the trip ── */}
        <BandLabel>Plan the trip</BandLabel>

        <Section
          id="map"
          eyebrow="Must-sees"
          title="The map of our Paris"
          intro="Every spot worth wandering to — click a pin or a card and they move together. Save your favourites with a ★, tick off what you've seen, and drop your live location."
        >
          <MapExplorer />
        </Section>

        <Section
          id="itinerary"
          eyebrow="Four days, just us"
          title="Our day-by-day"
          intro="A loose, romantic plan — Marais on Friday, Versailles on Saturday, a local morning before the train on Sunday. Switch days and the little map follows."
        >
          <Itinerary />
        </Section>

        {/* ── Ideas to slot in ── */}
        <BandLabel>Ideas to slot in</BandLabel>

        <Section
          id="food"
          eyebrow="Where to eat & sip"
          title="Food & café guide"
          intro="From a one-star tasting menu to the world's prettiest pastries and a proper Marais falafel. Filter by what you're in the mood for."
        >
          <FoodGuide />
        </Section>

        <Section
          id="shopping"
          eyebrow="Hotel → Le Marais"
          title="Our shopping walk"
          intro="The prettiest way to stroll from our door in the 10th down to Polène & Coach in the Marais — covered passages, market streets, cafés and photo stops along the way."
        >
          <ShoppingWalk />
        </Section>

        <Section
          id="neighbourhoods"
          eyebrow="Locals only"
          title="Five hidden districts"
          intro="Beyond the postcard core — the arrondissements Parisians actually hang out in. Perfect for our free Sunday morning or a slow evening."
        >
          <Neighbourhoods />
        </Section>

        <Section
          id="stay"
          eyebrow="Where to stay"
          title="Best arrondissements, ranked"
          intro="A traveller's tier-list of the best districts to base yourself in — from the unbeatable 4th down to the highly-recommended classics."
        >
          <ArrTiers />
        </Section>

        <Section
          id="pho"
          eyebrow="Option A · the 13th"
          title="The pho pilgrimage"
          intro="Our detour to Paris's Little Vietnam for the best bowl of pho in the city — plus what else to do in the wonderfully un-touristy 13th."
        >
          <PhoQuest />
        </Section>

        {/* ── Logistics ── */}
        <BandLabel>Logistics &amp; essentials</BandLabel>

        <Section
          id="travel"
          eyebrow="Getting there & back"
          title="Eurostar & transfers"
          intro="Both legs of the journey and how to get around once we land. Times, seats and station links all in one place."
        >
          <Travel />
        </Section>

        <Section
          id="tickets"
          eyebrow="Our QR codes"
          title="Eurostar tickets"
          intro="Tap your name to see just your own tickets — QR codes ready to scan at the gates. Keep them handy on the day."
        >
          <Tickets />
        </Section>

        <Section
          id="essentials"
          eyebrow="Before we go"
          title="Essentials"
          intro="Money, metro, manners, a little French, and a packing list that saves as you tick."
        >
          <Essentials />
        </Section>
      </main>

      <footer className="border-t border-line py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="t-h2 text-ink">Tessie &amp; Richard&apos;s Paris Trip</p>
          <p className="t-caption mt-2 text-ink-soft">6–9 August 2026.</p>
          <p className="t-caption mt-6 max-w-2xl text-ink-soft">
            Rooftop photograph:{" "}
            <a
              className="underline underline-offset-2 hover:text-wine"
              href="https://commons.wikimedia.org/wiki/File:Toits_de_Montmartre.jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Toits de Montmartre
            </a>{" "}
            by FreCha,{" "}
            <a
              className="underline underline-offset-2 hover:text-wine"
              href="https://creativecommons.org/licenses/by-sa/4.0"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY-SA 4.0
            </a>
            , resized. Maps © OpenStreetMap contributors.
          </p>
        </div>
      </footer>
    </>
  );
}

function BandLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 pt-14 sm:px-6">
      <span className="t-label text-wine">{children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
