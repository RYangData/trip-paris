"use client";

import { useState } from "react";
import { faq, phrases, packing } from "@/lib/misc";
import { useStringSet } from "@/lib/useLocalStorage";
import { Icon } from "./Icon";

export function Essentials() {
  return (
    <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
      <div className="space-y-12">
        <FaqBlock />
        <Phrases />
      </div>
      <PackingList />
    </div>
  );
}

function FaqBlock() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      <h3 className="t-h2 mb-4 text-ink">Good to know</h3>
      <div className="card">
        {faq.map((f, i) => (
          <div key={i} className="row">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              aria-controls={`faq-${i}`}
              className="flex min-h-12 w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors hover:text-wine"
            >
              <span className="t-h3">{f.q}</span>
              <Icon
                name="plus"
                className={`text-wine transition-transform duration-200 ${
                  open === i ? "rotate-45" : ""
                }`}
              />
            </button>
            <div id={`faq-${i}`} hidden={open !== i}>
              <p className="t-caption px-5 pb-5 text-ink-soft">{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Phrases() {
  const [speaking, setSpeaking] = useState<string | null>(null);

  const speak = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = 0.85;
    // prefer an actual French voice if the browser has one
    const frVoice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang && v.lang.toLowerCase().startsWith("fr"));
    if (frVoice) u.voice = frVoice;
    u.onend = () => setSpeaking(null);
    u.onerror = () => setSpeaking(null);
    setSpeaking(text);
    window.speechSynthesis.speak(u);
  };

  return (
    <div>
      <h3 className="t-h2 text-ink">A little French</h3>
      <p className="t-caption mb-4 mt-1 text-ink-soft">
        Tap a phrase to hear how to say it — turn your volume up.
      </p>
      <div className="card grid gap-px bg-line sm:grid-cols-2">
        {phrases.map((p) => {
          const isSpeaking = speaking === p.fr;
          return (
            <button
              key={p.fr}
              onClick={() => speak(p.fr)}
              aria-label={`Play pronunciation of ${p.fr}`}
              className={`flex min-h-16 items-center gap-3 px-5 py-3 text-left transition-colors ${
                isSpeaking ? "bg-paper-deep" : "bg-card hover:bg-paper"
              }`}
            >
              <Icon
                name="sound"
                className={isSpeaking ? "animate-pulse text-wine" : "text-roof"}
              />
              <span className="min-w-0">
                <span lang="fr" className="t-h3 block text-ink">
                  {p.fr}
                </span>
                <span className="t-caption block text-ink-soft">{p.en}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PackingList() {
  const checked = useStringSet("paris:packing");
  const total = packing.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h3 className="t-h2 text-ink">Packing list</h3>
        <span className="t-caption text-ink-soft" aria-live="polite">
          {checked.size}/{total} packed
        </span>
      </div>
      <div className="card card-pad">
        <div className="space-y-6">
          {packing.map((group) => (
            <div key={group.group}>
              <h4 className="t-label mb-1 text-roof">{group.group}</h4>
              <ul>
                {group.items.map((item) => {
                  const id = `${group.group}:${item}`;
                  const on = checked.has(id);
                  return (
                    <li key={id}>
                      <label className="t-caption flex min-h-11 cursor-pointer items-center gap-3">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => checked.toggle(id)}
                          className="h-5 w-5 flex-none accent-wine"
                        />
                        <span
                          className={
                            on ? "text-ink-soft line-through" : "text-ink"
                          }
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="t-caption mt-5 border-t border-line pt-4 text-ink-soft">
          Saved on this device — tick as you pack.
        </p>
      </div>
    </div>
  );
}
