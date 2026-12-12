"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { travellers } from "@/lib/tickets";
import { Reveal } from "./Reveal";
import { Hidden } from "./Hidden";

export function Tickets() {
  const [who, setWho] = useState(travellers[0].id);
  const person = travellers.find((t) => t.id === who)!;

  return (
    <div>
      {/* person switcher — each taps their own name */}
      <div role="group" aria-label="Whose tickets" className="mb-6 flex gap-2">
        {travellers.map((t) => (
          <button
            key={t.id}
            onClick={() => setWho(t.id)}
            aria-pressed={who === t.id}
            className="chip"
          >
            {t.name}&apos;s tickets
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={person.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          {person.tickets.length === 0 ? (
            <div className="card card-pad max-w-md">
              <h3 className="t-h3 text-ink">
                {person.name}&apos;s tickets aren&apos;t added yet
              </h3>
              <p className="t-caption mt-2 text-ink-soft">
                Send me {person.name}&apos;s Eurostar PDF and I&apos;ll pop the
                QR codes right here, just like Richard&apos;s.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {person.tickets.map((t, i) => (
                <Reveal key={t.leg} delay={i * 0.08}>
                  <article className="card card-pad">
                    <p className="t-label text-roof">
                      {t.leg} · {t.date}
                    </p>
                    <h3 className="t-h3 mt-1.5 text-ink">Eurostar {t.train}</h3>

                    <div className="mt-4 flex items-start gap-4">
                      <div>
                        <p className="t-h2 text-ink">{t.depart}</p>
                        <p className="t-caption max-w-[8rem] text-ink-soft">
                          {t.from}
                        </p>
                      </div>
                      <span
                        className="mt-4 h-px flex-1 border-t border-dashed border-ink-soft/50"
                        aria-hidden
                      />
                      <div className="text-right">
                        <p className="t-h2 text-ink">{t.arrive}</p>
                        <p className="t-caption ml-auto max-w-[8rem] text-ink-soft">
                          {t.to}
                        </p>
                      </div>
                    </div>

                    {/* QR */}
                    <div className="mt-5 flex flex-col items-center border-y border-line py-5">
                      {t.qr ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={t.qr}
                          alt={`${person.name} ${t.leg} QR code, blurred for privacy`}
                          className="h-44 w-44 bg-white object-contain"
                        />
                      ) : (
                        <div className="t-caption grid h-44 w-44 place-items-center text-ink-soft">
                          QR hidden for privacy
                        </div>
                      )}
                      <p className="t-caption mt-3 text-center text-ink-soft">
                        QR code blurred for privacy · gates close 30 min
                        before departure
                      </p>
                    </div>

                    {/* details */}
                    <dl className="mt-4 grid grid-cols-3 divide-x divide-line text-center">
                      <div>
                        <dt className="t-label text-roof">Coach</dt>
                        <dd className="t-h2 mt-1 text-ink">
                          <Hidden what="Coach number" className="w-[2.2em]" />
                        </dd>
                      </div>
                      <div>
                        <dt className="t-label text-roof">Seat</dt>
                        <dd className="t-h2 mt-1 text-ink">
                          <Hidden what="Seat number" className="w-[2.2em]" />
                        </dd>
                      </div>
                      <Detail label="Train" value={t.train} />
                    </dl>
                    <div className="t-caption mt-4 flex flex-wrap items-center justify-between gap-x-4 text-ink-soft">
                      <span>
                        PNR <Hidden what="Booking reference" />
                      </span>
                      <span>
                        Ticket <Hidden what="Ticket number" />
                      </span>
                    </div>

                    <p className="t-caption mt-4 rounded-full border border-dashed border-line px-4 py-2.5 text-center text-ink-soft">
                      PDF ticket hidden for privacy
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <p className="t-caption mt-6 text-ink-soft">
        Booking references, ticket numbers, coaches, seats and QR codes are hidden on
        this public copy. A ticket may only be used by the person named on it.
      </p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="t-label text-roof">{label}</dt>
      <dd className="t-h2 mt-1 text-ink">{value}</dd>
    </div>
  );
}
