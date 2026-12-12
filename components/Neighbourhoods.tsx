import { neighbourhoods } from "@/lib/neighbourhoods";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Reveal } from "./Reveal";
import { VideoMoment } from "./VideoMoment";
import { ExtLink } from "./ExtLink";

export function Neighbourhoods() {
  const points: MapPoint[] = neighbourhoods.map((n, i) => ({
    id: n.id,
    lat: n.lat,
    lng: n.lng,
    label: n.name,
    blurb: n.why,
    maps: n.maps,
    badge: String(i + 1),
  }));

  return (
    <div className="space-y-8">
      {/* overview map of all five */}
      <Reveal>
        <RouteMap
          points={points}
          line={false}
          className="h-[360px] sm:h-[420px]"
        />
        <p className="t-caption mt-3 text-ink-soft">
          Five districts the guidebooks skip — numbered on the map, detailed
          below.
        </p>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        {neighbourhoods.map((n, i) => (
          <Reveal key={n.id} delay={i * 0.05}>
            <article className="card flex h-full flex-col">
              {n.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={n.photo}
                  alt={n.name}
                  loading="lazy"
                  className="h-48 w-full bg-paper-deep object-cover"
                />
              )}
              <div className="card-pad flex flex-1 flex-col">
                <p className="t-label text-roof">
                  {n.arr} · {n.side}
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <span className="num">{i + 1}</span>
                  <h3 className="t-h2 text-ink">{n.name}</h3>
                </div>
                <p className="t-body mt-3 text-ink-soft">{n.why}</p>
                <ul className="t-caption mt-4 space-y-2 text-ink">
                  {n.doThis.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span
                        className="mt-[0.55em] h-1 w-1 flex-none rounded-full bg-wine"
                        aria-hidden
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2">
                  <ExtLink href={n.maps}>Open in Google Maps</ExtLink>
                </div>

                {n.routeEmbed && (
                  <div className="mt-4">
                    <p className="t-label mb-2 text-roof">
                      A little walking route
                    </p>
                    <div className="frame">
                      <iframe
                        title={`${n.name} walking route`}
                        src={n.routeEmbed}
                        className="block h-64 w-full"
                        loading="lazy"
                      />
                    </div>
                    {n.routeNote && (
                      <p className="t-caption mt-2 text-ink-soft">
                        {n.routeNote}
                      </p>
                    )}
                  </div>
                )}

                {n.id === "canalstmartin" && (
                  <div className="mt-5 space-y-5 border-t border-line pt-5">
                    <p className="t-body text-ink-soft">
                      A lovely local walk runs from the canal down to the{" "}
                      <strong className="font-semibold text-ink">
                        Porte Saint-Denis
                      </strong>{" "}
                      — a 20m triumphal arch from 1672 — threading past
                      bohemian cafés, boutiques and golden-light streets. Best
                      on a crisp, quiet Sunday afternoon: exactly our last
                      morning.
                    </p>

                    {/* Google My Maps — the 10th / Canal walking route */}
                    <div>
                      <p className="t-label mb-2 text-roof">
                        Our walking map of the 10th &amp; Canal Saint-Martin
                      </p>
                      <div className="frame">
                        <iframe
                          title="Canal Saint-Martin & the 10th — walking map"
                          src="https://www.google.com/maps/d/embed?mid=18EuKt6Ivl-0Fq5KPR24hgfNEnQiXaiA&ll=48.87183622235326%2C2.363499714433286&z=15"
                          className="block h-72 w-full"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="t-label mb-2 text-roof">
                        A little film of our neighbourhood — the 10th
                      </p>
                      <VideoMoment />
                    </div>

                    <ExtLink href="https://french-globetrotter.blogspot.com/2024/10/paris-10th-arrondissement-canal-saint.html">
                      Read the full 10th-arrondissement walk (French
                      Globetrotter)
                    </ExtLink>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
