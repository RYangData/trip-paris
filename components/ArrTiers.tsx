import { arrTiers } from "@/lib/arrTiers";
import { Reveal } from "./Reveal";
import { ExtLink } from "./ExtLink";

export function ArrTiers() {
  return (
    <div className="space-y-12">
      {arrTiers.map((tier) => (
        <div key={tier.tier}>
          <Reveal>
            <div className="mb-5 flex items-baseline gap-3 border-b border-line pb-3">
              <span className="t-h2 text-wine">{tier.tier}</span>
              <h3 className="t-h2 text-ink">{tier.label}</h3>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {tier.picks.map((p, i) => (
              <Reveal key={p.arr} delay={i * 0.05}>
                <article className="card card-pad flex h-full flex-col">
                  <p className="t-label text-roof">{p.arr}</p>
                  <h4 className="t-h3 mt-1.5 text-ink">{p.name}</h4>
                  <p className="t-caption mt-2 text-ink-soft">{p.blurb}</p>
                  <ul className="t-caption mt-4 space-y-2 text-ink">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span
                          className="mt-[0.55em] h-1 w-1 flex-none rounded-full bg-wine"
                          aria-hidden
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  {p.note && (
                    <p className="t-caption mt-4 border-l-2 border-brass pl-3 text-ink">
                      <span className="sr-only">Note: </span>
                      {p.note}
                    </p>
                  )}
                  <div className="mt-auto pt-2">
                    <ExtLink href={p.maps}>Open in Google Maps</ExtLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
