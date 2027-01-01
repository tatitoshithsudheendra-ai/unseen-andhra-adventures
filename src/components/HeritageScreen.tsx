import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronDown,
  MapPin,
  Sparkles,
  Landmark,
  Mountain,
  Scroll,
  Star,
  Waves,
  Building2,
} from "lucide-react";
import { useDistricts } from "@/hooks/useDistricts";
import type { District, Place } from "@/data/districts";
import { LazyImage } from "./LazyImage";

const CATEGORY_LABEL: Record<string, string> = {
  temples: "Temples",
  waterfalls: "Waterfalls",
  hills: "Hills",
  culture: "Culture",
  "hidden gems": "Hidden Gems",
};

const CAT_ICONS: Record<string, typeof Landmark> = {
  temples: Landmark,
  waterfalls: Waves,
  hills: Mountain,
  culture: Scroll,
  "hidden gems": Sparkles,
};

const ACCENT_CYCLE: Array<"saffron" | "teal" | "ink"> = ["saffron", "teal", "ink"];

export function HeritageScreen() {
  const { data: districts = [], isLoading } = useDistricts();
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = useMemo(
    () => districts.find((d) => d.id === activeId) ?? null,
    [activeId, districts],
  );

  if (active) {
    const idx = districts.findIndex((d) => d.id === active.id);
    const accent = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
    return <DistrictView district={active} accent={accent} onBack={() => setActiveId(null)} />;
  }

  const totalPlaces = districts.reduce((n, d) => n + d.places.length, 0);

  return (
    <div className="flex flex-col gap-5 pb-6">
      <header className="px-5 pt-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          A Digital Compendium
        </p>
        <h1 className="font-display text-3xl font-semibold leading-tight">
          Andhra Heritage Explorer
        </h1>
        <p className="mt-2 max-w-md text-sm text-foreground/75">
          {isLoading
            ? "Loading the compendium…"
            : `${districts.length} districts · ${totalPlaces} curated places. Tap a tile to open its dashboard of temples, hills, waterfalls and hidden gems.`}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-3 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-3xl bg-muted" />
          ))}
        {districts.map((d, i) => {
          const accent = ACCENT_CYCLE[i % ACCENT_CYCLE.length];
          const cats = uniqueCats(d.places);
          return (
            <button
              key={d.id}
              onClick={() => setActiveId(d.id)}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-5 text-left shadow-soft transition-transform active:scale-[0.99]"
            >
              <span
                className={`absolute inset-y-0 left-0 w-1.5 ${
                  accent === "saffron"
                    ? "bg-gradient-warm"
                    : accent === "teal"
                      ? "bg-[color:var(--teal-deep)]"
                      : "bg-[color:var(--ink)]"
                }`}
              />
              <div className="flex items-start justify-between gap-3 pl-3">
                <div className="flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--saffron-deep)]">
                    {d.places.length} place{d.places.length === 1 ? "" : "s"}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold leading-tight">
                    {d.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">{d.tagline || "Andhra Pradesh"}</p>
                  {d.blurb && (
                    <p className="mt-2 line-clamp-3 text-sm text-foreground/80">{d.blurb}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cats.slice(0, 4).map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-border bg-[color:var(--canvas-warm)] px-2.5 py-0.5 text-[10px] font-medium text-foreground/75"
                      >
                        {CATEGORY_LABEL[c] ?? c}
                      </span>
                    ))}
                    {cats.length === 0 && (
                      <span className="text-[10px] italic text-muted-foreground">
                        More coming soon
                      </span>
                    )}
                  </div>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-warm text-[color:var(--ink)] shadow-warm">
                  <Building2 className="h-5 w-5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function uniqueCats(places: Place[]) {
  return Array.from(new Set(places.map((p) => p.category)));
}

function DistrictView({
  district,
  accent,
  onBack,
}: {
  district: District;
  accent: "saffron" | "teal" | "ink";
  onBack: () => void;
}) {
  const grouped = useMemo(() => {
    const map = new Map<string, Place[]>();
    for (const p of district.places) {
      const arr = map.get(p.category) ?? [];
      arr.push(p);
      map.set(p.category, arr);
    }
    return Array.from(map.entries());
  }, [district]);

  const [tab, setTab] = useState<string | null>(grouped[0]?.[0] ?? null);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const activeItems = grouped.find(([id]) => id === tab)?.[1] ?? [];

  return (
    <div className="flex flex-col gap-5 pb-6">
      <header
        className={`relative overflow-hidden rounded-b-[2rem] px-5 pt-6 pb-6 text-white ${
          accent === "saffron"
            ? "bg-gradient-warm text-[color:var(--ink)]"
            : accent === "teal"
              ? "bg-[color:var(--teal-deep)]"
              : "bg-[color:var(--ink)]"
        }`}
      >
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-[color:var(--ink)] shadow-soft"
        >
          <ChevronLeft className="h-4 w-4" /> Districts
        </button>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] opacity-80">
          {district.places.length} curated place{district.places.length === 1 ? "" : "s"}
        </p>
        <h1 className="font-display text-3xl font-semibold leading-tight">{district.name}</h1>
        {district.tagline && <p className="text-xs opacity-90">{district.tagline}</p>}
        {district.blurb && <p className="mt-3 max-w-md text-sm opacity-95">{district.blurb}</p>}
      </header>

      {grouped.length === 0 ? (
        <p className="px-5 text-sm italic text-muted-foreground">
          We're still curating places for this district. Check back soon.
        </p>
      ) : (
        <>
          <div className="scrollbar-hide flex gap-2 overflow-x-auto px-5">
            {grouped.map(([cat, items]) => {
              const Icon = CAT_ICONS[cat] ?? Landmark;
              const isActive = tab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setTab(cat);
                    setOpenItem(null);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? "border-transparent bg-gradient-warm text-[color:var(--ink)] shadow-warm"
                      : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {CATEGORY_LABEL[cat] ?? cat}
                  <span className="ml-1 rounded-full bg-black/10 px-1.5 text-[10px]">
                    {items.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 px-5">
            {activeItems.map((it) => {
              const open = openItem === it.id;
              return (
                <article
                  key={it.id}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                >
                  <button
                    onClick={() => setOpenItem(open ? null : it.id)}
                    className="flex w-full items-start gap-3 p-3 text-left"
                  >
                    <LazyImage
                      src={it.image}
                      alt={it.name}
                      className="h-16 w-16 shrink-0 overflow-hidden rounded-xl"
                    />
                    <div className="flex-1">
                      <h3 className="font-display text-base font-semibold leading-tight">
                        {it.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                        {it.shortDescription}
                      </p>
                      <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
                        {it.rating != null && (
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 fill-[color:var(--saffron)] text-[color:var(--saffron)]" />
                            {it.rating.toFixed(1)}
                          </span>
                        )}
                        {it.isHidden && (
                          <span className="inline-flex items-center gap-1 text-[color:var(--saffron-deep)]">
                            <Sparkles className="h-3 w-3" /> Hidden gem
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="space-y-3 border-t border-border/70 bg-[color:var(--canvas)]/50 p-4">
                      <p className="text-sm leading-relaxed text-foreground/85">{it.description}</p>
                      {it.tags && it.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {it.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-[color:var(--canvas-warm)] px-2 py-0.5 text-[10px] text-foreground/75"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                      {it.latitude != null && it.longitude != null && (
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${it.latitude},${it.longitude}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground/85"
                        >
                          <MapPin className="h-3.5 w-3.5" /> Open in Maps
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
