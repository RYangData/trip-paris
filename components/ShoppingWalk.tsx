import { maraisRoute } from "@/lib/marais";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Carousel } from "./Carousel";
import { ExtLink } from "./ExtLink";
import { gallery } from "@/lib/galleries";

const kindLabel: Record<string, string> = {
  poi: "See",
  cafe: "Café",
  shop: "Shop",
  market: "Market",
  food: "Eat",
};

export function ShoppingWalk() {
  const points: MapPoint[] = maraisRoute.map((s, i) => ({
    id: s.id,
    lat: s.lat,
    lng: s.lng,
    label: s.name,
    blurb: s.blurb,
    maps: s.maps,
    badge: String(i + 1),
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_440px]">
      {/* route map */}
      <div>
        <RouteMap points={points} className="h-[420px] lg:h-[600px]" />
        <p className="t-caption mt-3 text-ink-soft">
          A ~25–35 min stroll (with all the browsing, a lovely half-day) from
          our hotel down to Place des Vosges. Stars ★ are your Polène &amp;
          Coach targets.
        </p>
      </div>

      {/* the walk list */}
      <ol className="card thin-scroll max-h-[600px] overflow-y-auto">
        {maraisRoute.map((s, i) => {
          const imgs = gallery(s.id);
          return (
            <li key={s.id} className="row flex gap-3 px-4 py-4">
              <span className="num">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <p className="t-label text-roof">{kindLabel[s.kind]}</p>
                <h3 className="t-h3 mt-1 text-ink">{s.name}</h3>
                <p className="t-caption mt-1 text-ink-soft">{s.blurb}</p>
                {imgs.length > 0 && (
                  <Carousel
                    images={imgs}
                    alt={s.name}
                    className="mt-3 h-32 w-full rounded-lg"
                  />
                )}
                <ExtLink href={s.maps}>Open in Google Maps</ExtLink>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
