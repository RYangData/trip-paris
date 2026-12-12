"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EVT, navLinks, send } from "@/lib/nav";
import { itinerary } from "@/lib/itinerary";
import { spotsWithMaps, categoryLabels } from "@/lib/spots";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { Icon, type IconName } from "./Icon";

interface Item {
  key: string;
  label: string;
  hint: string;
  icon: IconName;
  run: () => void;
}

const goTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ block: "start" });

const sections: Item[] = navLinks.map((l) => ({
  key: `section:${l.id}`,
  label: l.label,
  hint: l.group,
  icon: "arrow",
  run: () => goTo(l.id),
}));

const actions: Item[] = [
  {
    key: "action:favs",
    label: "Show my favourites on the map",
    hint: "Map",
    icon: "ideas",
    run: () => {
      send(EVT.favs);
      goTo("map");
    },
  },
  ...itinerary.map<Item>((d) => ({
    key: `action:day:${d.id}`,
    label: `Open ${d.date} in the itinerary`,
    hint: d.label,
    icon: "plan",
    run: () => {
      send(EVT.day, d.id);
      goTo("itinerary");
    },
  })),
];

const places: Item[] = spotsWithMaps.map((s) => ({
  key: `place:${s.id}`,
  label: s.name,
  hint: `${categoryLabels[s.category]} · ${s.arr}`,
  icon: "pin",
  run: () => {
    send(EVT.spot, s.id);
    goTo("map");
  },
}));

const all = [...sections, ...actions, ...places];

const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Fuzzy score: a direct substring beats letters-in-order with small gaps
// (so a typo or a dropped letter still finds it); null = no match.
function score(text: string, q: string): number | null {
  const t = fold(text);
  const at = t.indexOf(q);
  if (at >= 0) return 1000 - at;
  let ti = t.indexOf(q[0]);
  if (ti < 0) return null;
  let gaps = 0;
  ti += 1;
  for (const ch of q.slice(1)) {
    const found = t.indexOf(ch, ti);
    if (found < 0) return null;
    gaps += found - ti;
    ti = found + 1;
  }
  return gaps <= 2 ? 500 - gaps : null;
}

function match(items: Item[], q: string, limit: number) {
  return items
    .map((it) => ({ it, s: score(`${it.label} ${it.hint}`, q) }))
    .filter((x): x is { it: Item; s: number } => x.s != null)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.it);
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [recent, setRecent] = useLocalStorage<string[]>("paris:recent", []);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    returnTo.current?.focus?.();
  }, []);

  // ⌘K / Ctrl+K from anywhere, plus the Search buttons
  useEffect(() => {
    const show = () => {
      returnTo.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setIndex(0);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((was) => {
          if (was) return false;
          show();
          return true;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVT.palette, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVT.palette, show);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const groups = useMemo(() => {
    const q = fold(query.trim());
    const out: { name: string; items: Item[] }[] = [];
    if (!q) {
      const rec = recent
        .map((k) => all.find((i) => i.key === k))
        .filter((i): i is Item => !!i);
      if (rec.length) out.push({ name: "Recent", items: rec });
      out.push({ name: "Pages", items: sections });
      out.push({ name: "Actions", items: actions });
    } else {
      const s = match(sections, q, 6);
      const a = match(actions, q, 5);
      const p = match(places, q, 8);
      if (s.length) out.push({ name: "Pages", items: s });
      if (a.length) out.push({ name: "Actions", items: a });
      if (p.length) out.push({ name: "Places", items: p });
    }
    return out;
  }, [query, recent]);

  const flat = groups.flatMap((g) => g.items);

  const run = (it: Item) => {
    setRecent((prev) => [it.key, ...prev.filter((k) => k !== it.key)].slice(0, 4));
    setOpen(false);
    // let the page unlock scrolling before moving
    requestAnimationFrame(() => it.run());
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = flat.length;
      if (!n) return;
      const next = (index + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
      setIndex(next);
      listRef.current
        ?.querySelector(`[data-i="${next}"]`)
        ?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (flat[index]) run(flat[index]);
    } else if (e.key === "Tab") {
      e.preventDefault(); // focus stays in the search field
    }
  };

  if (!open) return null;

  let i = -1;
  return (
    <div
      className="fixed inset-0 z-[1200] flex items-start justify-center bg-ink/35 px-3 pt-[8vh] sm:pt-[14vh]"
      onPointerDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the guide"
        onKeyDown={onKeyDown}
        className="glass glass-strong flex max-h-[min(560px,76vh)] w-full max-w-xl flex-col overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-3 border-b border-ink/12 px-4">
          <Icon name="search" className="text-ink" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={flat[index] ? `palette-${index}` : undefined}
            aria-label="Search pages, actions and places"
            placeholder="Search pages, actions and places"
            autoComplete="off"
            spellCheck={false}
            className="t-body h-14 w-full bg-transparent text-ink outline-none placeholder:text-ink-soft"
          />
          <button
            onClick={close}
            aria-label="Close search"
            className="grid h-11 w-11 flex-none place-items-center rounded-full text-ink hover:text-wine"
          >
            <Icon name="close" />
          </button>
        </div>

        <div
          ref={listRef}
          id="palette-list"
          role="listbox"
          aria-label="Results"
          className="thin-scroll flex-1 overflow-y-auto p-2"
        >
          {flat.length === 0 && (
            <p className="t-caption px-3 py-8 text-center text-ink">
              Nothing matches “{query.trim()}”. Try a place, a section or a day.
            </p>
          )}
          {groups.map((g) => (
            <div key={g.name} role="group" aria-label={g.name}>
              <p className="t-label px-3 pb-1 pt-3 text-ink">{g.name}</p>
              {g.items.map((it) => {
                i += 1;
                const me = i;
                const on = me === index;
                return (
                  <div
                    key={`${g.name}:${it.key}`}
                    id={`palette-${me}`}
                    data-i={me}
                    role="option"
                    aria-selected={on}
                    onPointerMove={() => setIndex(me)}
                    onClick={() => run(it)}
                    className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 ${
                      on ? "bg-wine text-card" : "text-ink"
                    }`}
                  >
                    <Icon name={it.icon} />
                    <span className="t-caption min-w-0 flex-1 truncate">
                      {it.label}
                    </span>
                    <span
                      className={`t-caption hidden flex-none sm:inline ${
                        on ? "text-card" : "text-ink"
                      }`}
                    >
                      {it.hint}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <p className="t-caption flex flex-wrap gap-x-4 border-t border-ink/12 px-4 py-2.5 text-ink">
          <span>↑↓ move</span>
          <span>↵ open</span>
          <span>esc close</span>
          <span className="ml-auto hidden sm:inline">⌘K / Ctrl K anywhere</span>
        </p>
      </div>
    </div>
  );
}
