import { travelLegs, airportInfo } from "@/lib/misc";
import { Reveal } from "./Reveal";
import { ExtLink } from "./ExtLink";

export function Travel() {
  return (
    <div className="space-y-5">
      {/* Eurostar legs */}
      <div className="grid gap-5 md:grid-cols-2">
        {travelLegs.map((leg, i) => (
          <Reveal key={leg.id} delay={i * 0.06}>
            <article className="card card-pad h-full">
              <p className="t-label text-roof">
                {leg.dir} · {leg.date}
              </p>
              <h3 className="t-h3 mt-1.5 text-ink">{leg.train}</h3>
              <div className="mt-4 flex items-start gap-4">
                <div>
                  <p className="t-h2 text-ink">{leg.depart}</p>
                  <p className="t-caption max-w-[8rem] text-ink-soft">
                    {leg.from}
                  </p>
                </div>
                <span
                  className="mt-4 h-px flex-1 border-t border-dashed border-ink-soft/50"
                  aria-hidden
                />
                <div className="text-right">
                  <p className="t-h2 text-ink">{leg.arrive}</p>
                  <p className="t-caption ml-auto max-w-[8rem] text-ink-soft">
                    {leg.to}
                  </p>
                </div>
              </div>
              <p className="t-caption mt-4 text-ink-soft">{leg.note}</p>
              <ExtLink href={leg.maps}>Station on Google Maps</ExtLink>
            </article>
          </Reveal>
        ))}
      </div>

      {/* airport / station transfers */}
      <div className="grid gap-5 md:grid-cols-3">
        {airportInfo.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.05}>
            <article className="card card-pad flex h-full flex-col">
              <h4 className="t-h3 text-ink">{a.name}</h4>
              <p className="t-caption mt-2 flex-1 text-ink-soft">{a.detail}</p>
              <div className="pt-2">
                <ExtLink href={a.maps}>Open in Google Maps</ExtLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
