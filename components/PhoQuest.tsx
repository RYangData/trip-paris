import { phoPlaces, quartierThingsToDo } from "@/lib/pho";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Reveal } from "./Reveal";
import { Carousel } from "./Carousel";
import { ExtLink } from "./ExtLink";
import { gallery } from "@/lib/galleries";

export function PhoQuest() {
  const points: MapPoint[] = phoPlaces.map((p) => ({
    id: p.id,
    lat: p.lat,
    lng: p.lng,
    label: `#${p.rank} ${p.name}`,
    blurb: `${p.address} — ${p.blurb}`,
    maps: p.maps,
    badge: String(p.rank),
  }));

  return (
    <div className="space-y-12">
      <Reveal>
        <p className="t-body max-w-2xl text-ink">
          Paris&apos;s{" "}
          <strong className="font-semibold text-wine">Little Vietnam</strong>{" "}
          is the <strong className="font-semibold">Quartier Asiatique</strong>{" "}
          in the south of the{" "}
          <strong className="font-semibold">13th arrondissement</strong> —
          around Avenue de Choisy, Avenue d&apos;Ivry and the sci-fi Olympiades
          towers. It&apos;s the best pho in the city, and a totally different,
          deeply local Paris. A perfect Sunday adventure before the Eurostar.
        </p>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* map */}
        <Reveal>
          <div className="lg:sticky lg:top-24">
            <RouteMap
              points={points}
              line={false}
              className="h-[380px] lg:h-[520px]"
            />
            <p className="t-caption mt-3 text-ink-soft">
              Top 5 pho spots, numbered by rank. #1–4 cluster in the 13th; #5
              is the Belleville alternative up north.
            </p>
          </div>
        </Reveal>

        {/* top 5 */}
        <ol className="card self-start">
          {phoPlaces.map((p) => {
            const imgs = gallery(p.id);
            return (
              <li key={p.id} className="row flex gap-3 px-4 py-4">
                <span className="num">{p.rank}</span>
                <div className="min-w-0 flex-1">
                  <p className="t-label text-roof">{p.address}</p>
                  <h3 className="t-h3 mt-1 text-ink">{p.name}</h3>
                  <p className="t-caption mt-1 text-ink-soft">{p.blurb}</p>
                  {imgs.length > 0 && (
                    <Carousel
                      images={imgs}
                      alt={p.name}
                      className="mt-3 h-36 w-full rounded-lg"
                    />
                  )}
                  <ExtLink href={p.maps}>Open in Google Maps</ExtLink>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* things to do */}
      <div>
        <h3 className="t-h2 mb-5 text-ink">While you&apos;re in the 13th…</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {quartierThingsToDo.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.04}>
              <article className="card card-pad flex h-full flex-col">
                <h4 className="t-h3 text-ink">{t.title}</h4>
                <p className="t-caption mt-2 flex-1 text-ink-soft">
                  {t.detail}
                </p>
                <div className="pt-2">
                  <ExtLink href={t.maps}>Open in Google Maps</ExtLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
