"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { EVT, navGroups, navLinks, send } from "@/lib/nav";
import { Icon } from "./Icon";

const noSubscribe = () => () => {};

export function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const mac = useSyncExternalStore(
    noSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true
  );
  const rootRef = useRef<HTMLDivElement>(null);

  // mark the section in view
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ["top", ...navLinks.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // close an open group on Escape or a click elsewhere
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const activeGroup = navLinks.find((l) => l.id === active)?.group ?? null;
  const openGroup = navGroups.find((g) => g.name === open);

  const groupLinks = (name: string) =>
    navGroups
      .find((g) => g.name === name)!
      .links.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          onClick={() => setOpen(null)}
          aria-current={active === l.id ? "location" : undefined}
          className={`t-caption flex min-h-11 items-center justify-between gap-6 rounded-lg px-3 transition-colors hover:bg-paper-deep ${
            active === l.id ? "text-wine" : "text-ink"
          }`}
        >
          {l.label}
          {active === l.id && (
            <span className="h-1.5 w-1.5 rounded-full bg-wine" aria-hidden />
          )}
        </a>
      ));

  return (
    <div ref={rootRef} className="contents">
      {/* top bar */}
      <header className="glass glass-bar sticky top-0 z-[1100] border-0">
        <nav
          aria-label="Sections"
          className="mx-auto flex h-[var(--nav-h)] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
        >
          <a href="#top" className="t-h2 whitespace-nowrap text-ink">
            Tessie &amp; Richard <span className="text-wine">·</span> Paris
          </a>

          <div className="flex items-center gap-1">
            {/* desktop: three groups, each a menu */}
            <div className="hidden items-center gap-1 md:flex">
              {navGroups.map((g) => (
                <div key={g.name} className="relative">
                  <button
                    onClick={() => setOpen(open === g.name ? null : g.name)}
                    aria-expanded={open === g.name}
                    aria-haspopup="true"
                    className={`t-caption flex min-h-11 items-center gap-1.5 rounded-full px-4 transition-colors hover:bg-paper-deep ${
                      activeGroup === g.name ? "text-wine" : "text-ink"
                    }`}
                  >
                    <Icon name={g.icon} />
                    {g.name}
                    <Icon
                      name="chevron"
                      size={14}
                      className={`transition-transform duration-200 ${
                        open === g.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeGroup === g.name && (
                    <span
                      aria-hidden
                      className="absolute inset-x-4 -bottom-[10px] h-0.5 rounded-full bg-wine"
                    />
                  )}
                  {open === g.name && (
                    <div className="glass glass-strong absolute right-0 top-[calc(100%+12px)] w-56 rounded-2xl p-2">
                      <p className="t-label px-3 pb-1 pt-2 text-ink">
                        {g.name}
                      </p>
                      {groupLinks(g.name)}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => send(EVT.palette)}
              aria-label="Search the guide"
              aria-keyshortcuts="Meta+K Control+K"
              className="t-caption ml-1 hidden min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-ink transition-colors hover:border-wine hover:text-wine md:flex"
            >
              <Icon name="search" />
              Search
              <kbd className="t-caption rounded-md bg-ink/8 px-1.5 font-sans text-ink">
                {mac ? "⌘K" : "Ctrl K"}
              </kbd>
            </button>
          </div>
        </nav>
      </header>

      {/* phone: four-tab bar with a sheet per group */}
      <div className="fixed inset-x-0 bottom-0 z-[1100] md:hidden">
        {openGroup && (
          <div className="glass glass-strong mx-3 mb-2 rounded-2xl p-2">
            <p className="t-label px-3 pb-1 pt-2 text-ink">{openGroup.name}</p>
            {groupLinks(openGroup.name)}
          </div>
        )}
        <nav
          aria-label="Sections"
          className="glass glass-bar grid grid-cols-4 border-0 px-2 pb-[env(safe-area-inset-bottom)]"
        >
          {navGroups.map((g) => {
            const on = open ? open === g.name : activeGroup === g.name;
            return (
              <button
                key={g.name}
                onClick={() => setOpen(open === g.name ? null : g.name)}
                aria-expanded={open === g.name}
                className={`t-caption flex h-[60px] flex-col items-center justify-center gap-0.5 ${
                  on ? "text-wine" : "text-ink"
                }`}
              >
                <Icon name={g.icon} size={22} />
                {g.name}
              </button>
            );
          })}
          <button
            onClick={() => {
              setOpen(null);
              send(EVT.palette);
            }}
            className="t-caption flex h-[60px] flex-col items-center justify-center gap-0.5 text-ink"
          >
            <Icon name="search" size={22} />
            Search
          </button>
        </nav>
      </div>
    </div>
  );
}
